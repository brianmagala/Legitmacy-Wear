import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

import productsRouter from './routes/products.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Middleware
const corsOriginsRaw = process.env.CORS_ORIGIN || process.env.FRONTEND_URL || '';
const corsOrigins = corsOriginsRaw
  .split(',')
  .map((o) => o.trim())
  .filter(Boolean);

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow non-browser clients (no Origin header)
      if (!origin) return callback(null, true);

      // If no origins configured, default allow in development
      if (corsOrigins.length === 0) {
        return callback(null, process.env.NODE_ENV !== 'production');
      }

      return callback(null, corsOrigins.includes(origin));
    },
    credentials: true
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.get('/api/health', (req, res) => {
  res.json({ status: 'Server is running', timestamp: new Date() });
});

app.use('/api/products', productsRouter);

// Serve frontend build in production
const clientDistPath = path.resolve(__dirname, '..', 'frontend', 'dist');
const clientIndexPath = path.join(clientDistPath, 'index.html');
const shouldServeClient =
  process.env.SERVE_CLIENT === 'true' ||
  (process.env.NODE_ENV === 'production' && fs.existsSync(clientIndexPath));

if (shouldServeClient) {
  app.use(express.static(clientDistPath));

  // SPA fallback (must be after API routes)
  app.get('*', (req, res) => {
    res.sendFile(clientIndexPath);
  });
}

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📝 Health check: http://localhost:${PORT}/api/health`);
});
