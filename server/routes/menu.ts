import { Router, Request, Response } from 'express';
import { MenuItem } from '../models/MenuItem';
import { isDbConnected, memoryStore } from '../db';

const router = Router();

// GET /api/menu - Fetch all menu items with category filtering
router.get('/', async (req: Request, res: Response) => {
  try {
    const { category } = req.query;

    if (isDbConnected()) {
      const query = category ? { category: String(category) } : {};
      const items = await MenuItem.find(query).sort({ rating: -1 });
      return res.json({ success: true, count: items.length, data: items });
    }

    // Fallback in-memory
    let items = memoryStore.menuItems;
    if (category) {
      items = items.filter((item) => item.category === category);
    }
    return res.json({ success: true, count: items.length, data: items });
  } catch (error: any) {
    console.error('Error fetching menu items:', error);
    return res.status(500).json({ success: false, message: 'Server error fetching menu' });
  }
});

// POST /api/menu - Add a new menu item
router.post('/', async (req: Request, res: Response) => {
  try {
    const itemData = req.body;
    if (!itemData.name || !itemData.price || !itemData.category) {
      return res.status(400).json({ success: false, message: 'Name, price, and category are required' });
    }

    const newItem = {
      id: itemData.id || `item-${Date.now()}`,
      ...itemData,
    };

    if (isDbConnected()) {
      const created = await MenuItem.create(newItem);
      return res.status(201).json({ success: true, data: created });
    }

    memoryStore.menuItems.push(newItem);
    return res.status(201).json({ success: true, data: newItem });
  } catch (error: any) {
    console.error('Error creating menu item:', error);
    return res.status(500).json({ success: false, message: error.message });
  }
});

export default router;
