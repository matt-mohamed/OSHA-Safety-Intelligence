// Simulates Postgres being down by replacing the db module for this file only.
import request from 'supertest';
import { describe, expect, it, vi } from 'vitest';

vi.mock('../src/db/knex.js', () => ({
  db: {
    raw: () => Promise.reject(new Error('connection refused')),
    destroy: async () => {},
  },
}));

const { createApp } = await import('../src/app.js');
const app = createApp();

describe('GET /api/health with the database down', () => {
  it('reports 503 and db unreachable', async () => {
    const res = await request(app).get('/api/health');
    expect(res.status).toBe(503);
    expect(res.body).toEqual({ status: 'error', db: 'unreachable' });
  });
});
