// Knex CLI config (npm run migrate, migrate:make, seed).
// The database is chosen by NODE_ENV: "test" uses TEST_DATABASE_URL, anything else uses DATABASE_URL.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { env } from './src/config/env.js';

const here = path.dirname(fileURLToPath(import.meta.url));

export default {
  client: 'pg',
  connection: env.databaseUrl,
  pool: { min: 0, max: 10 },
  acquireConnectionTimeout: 10000,
  migrations: {
    directory: path.join(here, 'src/db/migrations'),
    stub: path.join(here, 'src/db/stubs/migration.stub'),
    tableName: 'knex_migrations',
  },
  seeds: {
    directory: path.join(here, 'src/db/seeds'),
  },
};
