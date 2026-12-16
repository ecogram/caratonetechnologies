import { getDbStatus } from '../config/db.js';

export function getHealthStatus(_req, res) {
  res.json({
    success: true,
    service: 'Caratone Technologies API',
    database: getDbStatus() ? 'connected' : 'disconnected',
    timestamp: new Date().toISOString(),
  });
}
