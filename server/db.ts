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
  const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/crisp_crust';
  
  try {
    mongoose.set('strictQuery', false);
    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 3000, // Quick timeout if local mongodb server is not running
    });
    isConnected = true;
    console.log('✅ Connected to MongoDB at:', uri);

    // Seed menu items if collection is empty
    const { MenuItem } = await import('./models/MenuItem');
    const count = await MenuItem.countDocuments();
    if (count === 0) {
      await MenuItem.insertMany(MENU_ITEMS);
      console.log(`🌱 Seeded ${MENU_ITEMS.length} menu items into MongoDB.`);
    }
  } catch (error: any) {
    console.warn('⚠️ MongoDB connection failed or offline:', error.message);
    console.warn('ℹ️ Running in resilient fallback mode (in-memory data store).');
    isConnected = false;
  }
}

export function isDbConnected() {
  return isConnected && mongoose.connection.readyState === 1;
}
