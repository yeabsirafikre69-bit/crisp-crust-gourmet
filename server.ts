import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { connectDB } from './server/db';
import menuRoutes from './server/routes/menu';
import orderRoutes from './server/routes/orders';
import authRoutes from './server/routes/auth';

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Initialize Database Connection (MongoDB / Mongoose with fallback)
  connectDB().catch((err) => {
    console.warn('Database initialization deferred:', err?.message || err);
  });

  // Middleware
  app.use(cors());
  app.use(express.json());
  app.use(express.static(path.join(process.cwd(), 'public')));

  // API Routes
  app.use('/api/menu', menuRoutes);
  app.use('/api/orders', orderRoutes);
  app.use('/api/auth', authRoutes);

  // Health check endpoint
  app.get('/api/health', (req, res) => {
    res.json({
      status: 'ok',
      service: 'CRISP & CRUST Online Food Ordering API',
      timestamp: new Date().toISOString(),
    });
  });

  // Vite middleware for development vs static build serving for production
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`🚀 CRISP & CRUST Express server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
