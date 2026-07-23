import { Router, Request, Response } from 'express';
import { Order } from '../models/Order';
import { User } from '../models/User';
import { isDbConnected, memoryStore } from '../db';

const router = Router();

// POST /api/orders - Place a new order and calculate total prices
router.post('/', async (req: Request, res: Response) => {
  try {
    const {
      customer,
      items,
      deliveryAddress,
      orderType = 'delivery',
      paymentMethod = 'card',
      promoCode,
    } = req.body;

    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ success: false, message: 'Order items are required' });
    }

    if (!customer || !customer.name || !customer.email || !customer.phone) {
      return res.status(400).json({ success: false, message: 'Customer name, email, and phone are required' });
    }

    // Calculate prices server-side
    let subtotal = 0;
    const processedItems = items.map((item: any) => {
      let itemPrice = Number(item.price || item.foodItem?.price || 0);
      
      // Calculate customizations price
      if (item.selectedCustomizations && Array.isArray(item.selectedCustomizations)) {
        item.selectedCustomizations.forEach((c: any) => {
          if (c.extraPrice) itemPrice += Number(c.extraPrice);
        });
      }

      const qty = Number(item.quantity || 1);
      subtotal += itemPrice * qty;

      return {
        menuItemId: item.menuItemId || item.foodItem?.id || `item-${Date.now()}`,
        name: item.name || item.foodItem?.name || 'Gourmet Item',
        price: itemPrice,
        quantity: qty,
        selectedCustomizations: item.selectedCustomizations || [],
      };
    });

    const tip = Number(req.body.tip || 0);
    const tax = Math.round((subtotal - (req.body.discount || 0)) * 0.15 * 100) / 100;
    const isFreeShip = promoCode && String(promoCode).toUpperCase().trim() === 'FREESHIP';
    const deliveryFee = (orderType === 'pickup' || isFreeShip) ? 0 : 150;
    
    let discount = 0;
    if (promoCode) {
      const codeUpper = String(promoCode).toUpperCase().trim();
      if (codeUpper === 'CRISP15') discount = Math.round(subtotal * 0.15 * 100) / 100;
      else if (codeUpper === 'WELCOME10' || codeUpper === 'FEAST100') discount = 100;
    }

    const total = Math.max(0, Math.round((subtotal - discount + deliveryFee + tip + tax) * 100) / 100);
    const orderId = req.body.orderId || `CC-${Math.floor(10000 + Math.random() * 90000)}`;
    const pointsEarned = Math.floor(total * 10);

    const orderData = {
      orderId,
      customer: {
        name: customer.name,
        email: customer.email,
        phone: customer.phone,
        userId: customer.userId || undefined,
      },
      items: processedItems,
      deliveryAddress: deliveryAddress || 'Bole Road, Addis Ababa (Store Pickup)',
      orderType: (orderType === 'pickup' ? 'pickup' : 'delivery') as 'pickup' | 'delivery',
      status: 'received' as const,
      subtotal,
      tax,
      deliveryFee,
      discount,
      tip,
      total,
      paymentMethod: paymentMethod || 'telebirr',
      estimatedDeliveryMinutes: orderType === 'delivery' ? 25 : 15,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    if (isDbConnected()) {
      const createdOrder = await Order.create(orderData);

      // Award loyalty points if user exists
      if (customer.email) {
        await User.findOneAndUpdate(
          { email: customer.email.toLowerCase() },
          { $inc: { loyaltyPoints: pointsEarned } }
        );
      }

      return res.status(201).json({
        success: true,
        message: 'Order placed successfully!',
        pointsEarned,
        data: createdOrder,
      });
    }

    // In-memory store fallback
    memoryStore.orders.unshift(orderData);

    const userInMem = memoryStore.users.find(u => u.email.toLowerCase() === customer.email.toLowerCase());
    if (userInMem) {
      userInMem.loyaltyPoints = (userInMem.loyaltyPoints || 0) + pointsEarned;
    }

    return res.status(201).json({
      success: true,
      message: 'Order placed successfully!',
      pointsEarned,
      data: orderData,
    });
  } catch (error: any) {
    console.error('Error placing order:', error);
    return res.status(500).json({ success: false, message: error.message });
  }
});

// GET /api/orders - Fetch all orders (for admin or user history)
router.get('/', async (req: Request, res: Response) => {
  try {
    const { email } = req.query;

    if (isDbConnected()) {
      const query = email ? { 'customer.email': String(email).toLowerCase() } : {};
      const orders = await Order.find(query).sort({ createdAt: -1 });
      return res.json({ success: true, count: orders.length, data: orders });
    }

    let orders = memoryStore.orders;
    if (email) {
      orders = orders.filter(o => o.customer.email.toLowerCase() === String(email).toLowerCase());
    }
    return res.json({ success: true, count: orders.length, data: orders });
  } catch (error: any) {
    console.error('Error fetching orders:', error);
    return res.status(500).json({ success: false, message: error.message });
  }
});

// GET /api/orders/:id - Track order status and details
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    if (isDbConnected()) {
      let order = await Order.findOne({ orderId: id });
      if (!order && id.match(/^[0-9a-fA-F]{24}$/)) {
        order = await Order.findById(id);
      }

      if (!order) {
        return res.status(404).json({ success: false, message: 'Order not found' });
      }

      return res.json({ success: true, data: order });
    }

    const order = memoryStore.orders.find(o => o.orderId === id || o.id === id);
    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }

    return res.json({ success: true, data: order });
  } catch (error: any) {
    console.error('Error fetching order status:', error);
    return res.status(500).json({ success: false, message: error.message });
  }
});

// PATCH /api/orders/:id/status - Update status of an order
router.patch('/:id/status', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const validStatuses = ['pending', 'received', 'preparing', 'in_oven', 'in_kitchen', 'out_for_delivery', 'delivered', 'cancelled'];
    if (!status || !validStatuses.includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid status provided' });
    }

    if (isDbConnected()) {
      let updated = await Order.findOneAndUpdate(
        { orderId: id },
        { status, updatedAt: new Date() },
        { new: true }
      );

      if (!updated && id.match(/^[0-9a-fA-F]{24}$/)) {
        updated = await Order.findByIdAndUpdate(id, { status, updatedAt: new Date() }, { new: true });
      }

      if (!updated) {
        return res.status(404).json({ success: false, message: 'Order not found' });
      }

      return res.json({ success: true, message: `Status updated to ${status}`, data: updated });
    }

    const order = memoryStore.orders.find(o => o.orderId === id || o.id === id);
    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }

    order.status = status;
    order.updatedAt = new Date();
    return res.json({ success: true, message: `Status updated to ${status}`, data: order });
  } catch (error: any) {
    console.error('Error updating order status:', error);
    return res.status(500).json({ success: false, message: error.message });
  }
});

export default router;
