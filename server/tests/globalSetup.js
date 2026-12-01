// Runs once before all tests: brings the test database up to the latest migration.
export default async function setup() {
  process.env.NODE_ENV = 'test';
  const { db } = await import('../src/db/knex.js');
  try {
    await db.migrate.latest();
  } finally {
    await db.destroy();
  }
}
