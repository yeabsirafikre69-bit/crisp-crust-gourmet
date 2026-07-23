import React, { createContext, useContext, useState, useEffect } from 'react';
import { FoodItem, CartItem, Order, UserProfile, CategoryType, SelectedCustomization, OrderType } from '../types';
import { MENU_ITEMS, SEED_ORDERS, COUPONS } from '../data/menuData';

export type ViewMode = 'home' | 'menu' | 'cart' | 'checkout' | 'tracking' | 'admin' | 'auth' | 'profile';

export interface Toast {
  id: string;
  title: string;
  message: string;
  type: 'success' | 'info' | 'warning' | 'error';
}

interface AppContextType {
  currentView: ViewMode;
  setCurrentView: (view: ViewMode) => void;
  
  activeCategory: CategoryType;
  setActiveCategory: (cat: CategoryType) => void;
  
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  
  orderType: OrderType;
  setOrderType: (type: OrderType) => void;
  
  deliveryAddress: string;
  setDeliveryAddress: (addr: string) => void;

  // Customizer Modal
  customizingItem: FoodItem | null;
  setCustomizingItem: (item: FoodItem | null) => void;

  // Cart
  cart: CartItem[];
  addToCart: (item: FoodItem, quantity: number, selectedCustomizations: SelectedCustomization[], instructions?: string) => void;
  removeFromCart: (cartId: string) => void;
  updateCartQuantity: (cartId: string, delta: number) => void;
  clearCart: () => void;
  cartSubtotal: number;
  cartCount: number;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;

  // Promo Code
  appliedCoupon: string | null;
  applyCoupon: (code: string) => { success: boolean; message: string };
  removeCoupon: () => void;
  discountAmount: number;

  // Orders & Live Tracking
  orders: Order[];
  activeTrackingOrderId: string | null;
  setActiveTrackingOrderId: (id: string | null) => void;
  placeOrder: (orderData: Partial<Order>) => Order;
  updateOrderStatus: (orderId: string, status: Order['status'], note?: string) => void;

  // User Auth & Favorites
  user: UserProfile | null;
  setUser: React.Dispatch<React.SetStateAction<UserProfile | null>>;
  toggleFavorite: (itemId: string) => void;
  isFavorite: (itemId: string) => boolean;

  // Toasts
  toasts: Toast[];
  addToast: (title: string, message: string, type?: Toast['type']) => void;
  removeToast: (id: string) => void;

  // Admin Mode indicator
  isAdmin: boolean;
  setIsAdmin: (admin: boolean) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const LOCAL_STORAGE_CART_KEY = 'crisp_crust_cart_v1';
const LOCAL_STORAGE_ORDERS_KEY = 'crisp_crust_orders_v1';
const LOCAL_STORAGE_USER_KEY = 'crisp_crust_user_v1';

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentView, setCurrentView] = useState<ViewMode>('home');
  const [activeCategory, setActiveCategory] = useState<CategoryType>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [orderType, setOrderType] = useState<OrderType>('delivery');
  const [deliveryAddress, setDeliveryAddress] = useState('Bole Road, Near Friendship Mall, Addis Ababa');
  const [customizingItem, setCustomizingItem] = useState<FoodItem | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>('CRISP15');
  const [isAdmin, setIsAdmin] = useState(false);
  const [toasts, setToasts] = useState<Toast[]>([]);

  // Cart state initialization
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_CART_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Orders state initialization
  const [orders, setOrders] = useState<Order[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_ORDERS_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
      return SEED_ORDERS;
    } catch {
      return SEED_ORDERS;
    }
  });

  const [activeTrackingOrderId, setActiveTrackingOrderId] = useState<string | null>('CC-98421');

  // User initialization
  const [user, setUser] = useState<UserProfile | null>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_USER_KEY);
      if (saved) return JSON.parse(saved);
      return {
        id: 'u-101',
        name: 'Alex Johnson',
        email: 'alex.j@example.com',
        phone: '+251945789423',
        savedAddresses: ['Bole Atlas, House #402, Addis Ababa', 'Kazanchis, Near UN Building, Addis Ababa'],
        loyaltyPoints: 340,
        favoriteItemIds: ['burger-1', 'pizza-1'],
        orders: []
      };
    } catch {
      return null;
    }
  });

  // Save cart changes
  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_CART_KEY, JSON.stringify(cart));
  }, [cart]);

  // Save orders changes
  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_ORDERS_KEY, JSON.stringify(orders));
  }, [orders]);

  // Save user changes
  useEffect(() => {
    if (user) {
      localStorage.setItem(LOCAL_STORAGE_USER_KEY, JSON.stringify(user));
    }
  }, [user]);

  // Toast Helper
  const addToast = (title: string, message: string, type: Toast['type'] = 'info') => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, title, message, type }]);
    setTimeout(() => {
      removeToast(id);
    }, 4000);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Cart operations
  const addToCart = (
    item: FoodItem,
    quantity: number,
    selectedCustomizations: SelectedCustomization[],
    instructions?: string
  ) => {
    const extraTotal = selectedCustomizations.reduce((sum, c) => sum + c.extraCost, 0);
    const unitPrice = item.price + extraTotal;
    const totalPrice = Number((unitPrice * quantity).toFixed(2));

    const cartId = `${item.id}-${Date.now()}-${Math.floor(Math.random() * 1000)}`;

    const newCartItem: CartItem = {
      cartId,
      foodItem: item,
      quantity,
      selectedCustomizations,
      specialInstructions: instructions,
      unitPrice,
      totalPrice
    };

    setCart((prev) => [...prev, newCartItem]);
    addToast('Added to Order!', `${quantity}x ${item.name} added to your cart.`, 'success');
  };

  const removeFromCart = (cartId: string) => {
    setCart((prev) => prev.filter((i) => i.cartId !== cartId));
  };

  const updateCartQuantity = (cartId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.cartId === cartId) {
            const newQty = item.quantity + delta;
            if (newQty <= 0) return null;
            return {
              ...item,
              quantity: newQty,
              totalPrice: Number((item.unitPrice * newQty).toFixed(2))
            };
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const cartSubtotal = Number(cart.reduce((sum, item) => sum + item.totalPrice, 0).toFixed(2));
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  // Promo Coupon Calculation
  let discountAmount = 0;
  if (appliedCoupon && cartSubtotal > 0) {
    const coupon = COUPONS.find((c) => c.code === appliedCoupon);
    if (coupon && cartSubtotal >= coupon.minSpend) {
      if (coupon.discountPercentage) {
        discountAmount = Number(((cartSubtotal * coupon.discountPercentage) / 100).toFixed(2));
      } else if (coupon.fixedDiscount) {
        discountAmount = Math.min(coupon.fixedDiscount, cartSubtotal);
      }
    }
  }

  const applyCoupon = (code: string) => {
    const cleanCode = code.trim().toUpperCase();
    const found = COUPONS.find((c) => c.code === cleanCode);
    if (!found) {
      return { success: false, message: 'Invalid coupon code. Try CRISP15 or FREESHIP' };
    }
    if (cartSubtotal < found.minSpend) {
      return { success: false, message: `Minimum spend for ${cleanCode} is ${found.minSpend} ETB` };
    }
    setAppliedCoupon(cleanCode);
    addToast('Coupon Applied!', `${found.description} successfully added.`, 'success');
    return { success: true, message: 'Coupon applied successfully!' };
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
  };

  // Place Order
  const placeOrder = (orderData: Partial<Order>): Order => {
    const orderId = `CC-${Math.floor(10000 + Math.random() * 90000)}`;
    const now = new Date();
    const estimatedMinutes = orderType === 'delivery' ? 25 : 15;

    const sub = cartSubtotal;
    const disc = discountAmount;
    const delFee = orderType === 'delivery' && appliedCoupon !== 'FREESHIP' ? 150 : 0;
    const tipVal = orderData.tip || 0;
    const taxVal = Number(((sub - disc) * 0.15).toFixed(2));
    const totalVal = Number((sub - disc + delFee + tipVal + taxVal).toFixed(2));

    const newOrder: Order = {
      id: orderId,
      customerName: orderData.customerName || user?.name || 'Valued Guest',
      email: orderData.email || user?.email || 'guest@example.com',
      phone: orderData.phone || user?.phone || '+251945789423',
      deliveryAddress: orderType === 'delivery' ? (orderData.deliveryAddress || deliveryAddress) : 'Pickup at Crisp & Crust Addis Store (Bole Road, Near Friendship Mall)',
      orderType,
      items: [...cart],
      subtotal: sub,
      discount: disc,
      deliveryFee: delFee,
      tip: tipVal,
      tax: taxVal,
      total: totalVal,
      status: 'received',
      createdAt: now.toISOString(),
      estimatedDeliveryTime: `${estimatedMinutes} mins`,
      paymentMethod: orderData.paymentMethod || 'card',
      paymentStatus: 'paid',
      driver: orderType === 'delivery' ? {
        name: 'Jordan Vance',
        phone: '+251945789423',
        vehicle: 'Silver E-Bike (Crisp Hot Box #14)',
        photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
        rating: 4.9
      } : undefined,
      statusHistory: [
        {
          status: 'received',
          timestamp: now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          note: 'Order confirmed and sent to kitchen display'
        }
      ]
    };

    setOrders((prev) => [newOrder, ...prev]);
    setActiveTrackingOrderId(orderId);
    clearCart();

    // Send order to backend API
    fetch('/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        customer: {
          name: newOrder.customerName,
          email: newOrder.email,
          phone: newOrder.phone,
          userId: user?.id,
        },
        items: cart.map(i => ({
          menuItemId: i.foodItem.id,
          name: i.foodItem.name,
          price: i.unitPrice,
          quantity: i.quantity,
          selectedCustomizations: i.selectedCustomizations.map(sc => ({
            groupName: sc.groupTitle,
            optionName: sc.selectedOptionNames.join(', '),
            extraPrice: sc.extraCost
          }))
        })),
        deliveryAddress: newOrder.deliveryAddress,
        orderType: newOrder.orderType,
        paymentMethod: newOrder.paymentMethod,
        promoCode: appliedCoupon,
      })
    }).then(res => res.json())
      .then(data => {
        if (data.success && data.data?.orderId) {
          console.log('Order synced with MongoDB/Backend Server:', data.data.orderId);
        }
      })
      .catch(err => console.warn('Backend sync note:', err));

    // Reward loyalty points
    if (user) {
      const earned = Math.floor(totalVal * 10);
      setUser((prev) => prev ? {
        ...prev,
        loyaltyPoints: prev.loyaltyPoints + earned,
        orders: [newOrder, ...prev.orders]
      } : null);
      addToast('Order Confirmed!', `You earned +${earned} Crisp Loyalty Points!`, 'success');
    } else {
      addToast('Order Placed!', `Your order ${orderId} is being prepared!`, 'success');
    }

    return newOrder;
  };

  // Kitchen / Admin status updater
  const updateOrderStatus = (orderId: string, status: Order['status'], note?: string) => {
    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setOrders((prev) =>
      prev.map((o) => {
        if (o.id === orderId) {
          const statusNotes: Record<Order['status'], string> = {
            received: 'Order confirmed in system',
            preparing: 'Chef is hand-crusting dough & grilling smash patties',
            in_oven: 'Baking hot in 800°F wood-fired pizza oven',
            out_for_delivery: 'En route with temperature insulated hot pouch',
            delivered: 'Delivered hot & fresh to customer',
            cancelled: 'Order cancelled'
          };

          return {
            ...o,
            status,
            statusHistory: [
              ...o.statusHistory,
              {
                status,
                timestamp,
                note: note || statusNotes[status]
              }
            ]
          };
        }
        return o;
      })
    );

    // Sync status update to backend API
    fetch(`/api/orders/${orderId}/status`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status })
    }).catch(err => console.warn('Status patch note:', err));

    addToast('Status Updated', `Order ${orderId} moved to ${status.replace('_', ' ').toUpperCase()}`, 'info');
  };

  // Favorite toggle
  const toggleFavorite = (itemId: string) => {
    if (!user) {
      setCurrentView('auth');
      addToast('Login Required', 'Please log in to save favorite gourmet items.', 'info');
      return;
    }

    setUser((prev) => {
      if (!prev) return null;
      const exists = prev.favoriteItemIds.includes(itemId);
      const nextFavorites = exists
        ? prev.favoriteItemIds.filter((id) => id !== itemId)
        : [...prev.favoriteItemIds, itemId];

      addToast(
        exists ? 'Removed from Favorites' : 'Saved to Favorites!',
        exists ? 'Item removed.' : 'You can find it in your profile saved items.',
        'success'
      );

      return {
        ...prev,
        favoriteItemIds: nextFavorites
      };
    });
  };

  const isFavorite = (itemId: string) => {
    return user ? user.favoriteItemIds.includes(itemId) : false;
  };

  return (
    <AppContext.Provider
      value={{
        currentView,
        setCurrentView,
        activeCategory,
        setActiveCategory,
        searchQuery,
        setSearchQuery,
        orderType,
        setOrderType,
        deliveryAddress,
        setDeliveryAddress,
        customizingItem,
        setCustomizingItem,
        cart,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        cartSubtotal,
        cartCount,
        isCartOpen,
        setIsCartOpen,
        appliedCoupon,
        applyCoupon,
        removeCoupon,
        discountAmount,
        orders,
        activeTrackingOrderId,
        setActiveTrackingOrderId,
        placeOrder,
        updateOrderStatus,
        user,
        setUser,
        toggleFavorite,
        isFavorite,
        toasts,
        addToast,
        removeToast,
        isAdmin,
        setIsAdmin
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within an AppProvider');
  return context;
};
