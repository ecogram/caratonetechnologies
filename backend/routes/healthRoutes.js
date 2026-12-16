import express from 'express';
import { getDbStatus } from '../config/db.js';

const router = express.Router();

router.get('/', (_req, res) => {
  res.json({
    success: true,
    service: 'Caratone Technologies API',
    database: getDbStatus() ? 'connected' : 'disconnected',
    timestamp: new Date().toISOString(),
  });
});

export default router;
