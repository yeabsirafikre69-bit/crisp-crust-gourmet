import mongoose from 'mongoose';
import { MENU_ITEMS } from '../src/data/menuData';

let isConnected = false;
export const memoryStore = {
  menuItems: [...MENU_ITEMS],
  orders: [] as any[],
  users: [
    {
      id: 'u-101',
      name: 'Alex Johnson',
      email: 'alex.j@example.com',
      password: 'password123',
      phone: '(555) 987-6543',
      savedAddresses: ['742 Evergreen Terrace, Apt 4B, Downtown', '120 Market St, Work HQ'],
      loyaltyPoints: 340,
    },
  ],
};

export async function connectDB() {
  const uri = (process.env.MONGODB_URI || '').trim();

  // If no valid MongoDB URI is provided, use resilient in-memory mode directly without throwing connection errors
  if (!uri || uri.startsWith('MY_') || (!uri.startsWith('mongodb://') && !uri.startsWith('mongodb+srv://'))) {
    console.log('ℹ️ Running in resilient in-memory data mode (no external MONGODB_URI configured).');
    isConnected = false;
    return;
  }

  try {
    mongoose.set('strictQuery', false);
    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 3000, // Quick timeout if database server is unreachable
    });
    isConnected = true;
    console.log('✅ Connected to MongoDB database successfully.');

    // Seed menu items if collection is empty
    const { MenuItem } = await import('./models/MenuItem');
    const count = await MenuItem.countDocuments();
    if (count === 0) {
      await MenuItem.insertMany(MENU_ITEMS);
      console.log(`🌱 Seeded ${MENU_ITEMS.length} menu items into MongoDB.`);
    }
  } catch (error: any) {
    console.log(`ℹ️ MongoDB connection unavailable (${error.message || 'offline'}). Running in resilient in-memory mode.`);
    isConnected = false;
  }
}

export function isDbConnected() {
  return isConnected && mongoose.connection.readyState === 1;
}
