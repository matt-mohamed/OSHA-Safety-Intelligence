import { Router } from 'express';
import { db } from '../db/knex.js';

const router = Router();

// GET /api/health
// 200 { status: "ok", db: "ok" }              server is up and Postgres answered
// 503 { status: "error", db: "unreachable" }  server is up but Postgres did not
router.get('/', async (req, res) => {
  try {
    await db.raw('select 1');
    res.json({ status: 'ok', db: 'ok' });
  } catch (err) {
    req.log?.warn({ err }, 'Health check: database unreachable');
    res.status(503).json({ status: 'error', db: 'unreachable' });
  }
});

export default router;
