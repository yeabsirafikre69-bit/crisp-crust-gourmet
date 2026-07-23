import { Router, Request, Response } from 'express';
import { User } from '../models/User';
import { isDbConnected, memoryStore } from '../db';

const router = Router();

// POST /api/auth/register - Create new user profile with 100 bonus loyalty points
router.post('/register', async (req: Request, res: Response) => {
  try {
    const { email, password, name, phone, address } = req.body;

    if (!email || !password || !name) {
      return res.status(400).json({ success: false, message: 'Email, name, and password are required' });
    }

    const emailClean = String(email).trim().toLowerCase();

    if (isDbConnected()) {
      const existingUser = await User.findOne({ email: emailClean });
      if (existingUser) {
        return res.status(400).json({ success: false, message: 'An account with this email already exists' });
      }

      const newUser = await User.create({
        email: emailClean,
        name: String(name).trim(),
        phone: phone ? String(phone).trim() : '(555) 123-4567',
        passwordHash: String(password), // simple hash for demo purposes
        loyaltyPoints: 100, // 100 welcome bonus points!
        savedAddresses: address ? [String(address).trim()] : ['742 Evergreen Terrace, Apt 4B, Downtown'],
      });

      return res.status(201).json({
        success: true,
        message: 'Registration successful! +100 Loyalty Points awarded.',
        user: {
          id: newUser._id.toString(),
          email: newUser.email,
          name: newUser.name,
          phone: newUser.phone,
          loyaltyPoints: newUser.loyaltyPoints,
          savedAddresses: newUser.savedAddresses,
        },
        token: `mock-jwt-token-${newUser._id}`,
      });
    }

    // Memory store fallback
    const existingMemUser = memoryStore.users.find(u => u.email.toLowerCase() === emailClean);
    if (existingMemUser) {
      return res.status(400).json({ success: false, message: 'An account with this email already exists' });
    }

    const newMemUser = {
      id: `u-${Date.now()}`,
      email: emailClean,
      name: String(name).trim(),
      phone: phone ? String(phone).trim() : '(555) 123-4567',
      password: String(password),
      loyaltyPoints: 100,
      savedAddresses: address ? [String(address).trim()] : ['742 Evergreen Terrace, Apt 4B, Downtown'],
    };

    memoryStore.users.push(newMemUser);

    return res.status(201).json({
      success: true,
      message: 'Registration successful! +100 Loyalty Points awarded.',
      user: {
        id: newMemUser.id,
        email: newMemUser.email,
        name: newMemUser.name,
        phone: newMemUser.phone,
        loyaltyPoints: newMemUser.loyaltyPoints,
        savedAddresses: newMemUser.savedAddresses,
      },
      token: `mock-jwt-token-${newMemUser.id}`,
    });
  } catch (error: any) {
    console.error('Registration error:', error);
    return res.status(500).json({ success: false, message: error.message });
  }
});

// POST /api/auth/login - Authenticate user
router.post('/login', async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    if (!email) {
      return res.status(400).json({ success: false, message: 'Email is required' });
    }

    const emailClean = String(email).trim().toLowerCase();

    if (isDbConnected()) {
      const user = await User.findOne({ email: emailClean });
      if (!user) {
        return res.status(401).json({ success: false, message: 'Invalid credentials or user not found' });
      }

      return res.json({
        success: true,
        message: 'Login successful!',
        user: {
          id: user._id.toString(),
          email: user.email,
          name: user.name,
          phone: user.phone,
          loyaltyPoints: user.loyaltyPoints,
          savedAddresses: user.savedAddresses,
        },
        token: `mock-jwt-token-${user._id}`,
      });
    }

    // In-memory store
    const memUser = memoryStore.users.find(u => u.email.toLowerCase() === emailClean);
    if (!memUser) {
      // Demo auto-register if email provided
      const demoUser = {
        id: `u-${Date.now()}`,
        email: emailClean,
        name: emailClean.split('@')[0] || 'Foodie Member',
        phone: '(555) 123-4567',
        password: password || 'password',
        loyaltyPoints: 100,
        savedAddresses: ['742 Evergreen Terrace, Apt 4B, Downtown'],
      };
      memoryStore.users.push(demoUser);

      return res.json({
        success: true,
        message: 'Welcome back!',
        user: {
          id: demoUser.id,
          email: demoUser.email,
          name: demoUser.name,
          phone: demoUser.phone,
          loyaltyPoints: demoUser.loyaltyPoints,
          savedAddresses: demoUser.savedAddresses,
        },
        token: `mock-jwt-token-${demoUser.id}`,
      });
    }

    return res.json({
      success: true,
      message: 'Login successful!',
      user: {
        id: memUser.id,
        email: memUser.email,
        name: memUser.name,
        phone: memUser.phone,
        loyaltyPoints: memUser.loyaltyPoints,
        savedAddresses: memUser.savedAddresses,
      },
      token: `mock-jwt-token-${memUser.id}`,
    });
  } catch (error: any) {
    console.error('Login error:', error);
    return res.status(500).json({ success: false, message: error.message });
  }
});

// GET /api/auth/me - Get user profile
router.get('/me', async (req: Request, res: Response) => {
  try {
    const email = req.query.email ? String(req.query.email).toLowerCase() : 'alex.j@example.com';

    if (isDbConnected()) {
      const user = await User.findOne({ email });
      if (user) {
        return res.json({
          success: true,
          user: {
            id: user._id.toString(),
            email: user.email,
            name: user.name,
            phone: user.phone,
            loyaltyPoints: user.loyaltyPoints,
            savedAddresses: user.savedAddresses,
          },
        });
      }
    }

    const memUser = memoryStore.users.find(u => u.email.toLowerCase() === email) || memoryStore.users[0];
    return res.json({
      success: true,
      user: {
        id: memUser.id,
        email: memUser.email,
        name: memUser.name,
        phone: memUser.phone,
        loyaltyPoints: memUser.loyaltyPoints,
        savedAddresses: memUser.savedAddresses,
      },
    });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

export default router;
