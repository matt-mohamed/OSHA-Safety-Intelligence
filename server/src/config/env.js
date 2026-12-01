// Loads server/.env and checks every required variable once, at startup.
// If something is missing the process stops with a clear message instead of failing later.
import 'dotenv/config';
import { z } from 'zod';

const schema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().int().positive().default(4000),
  LOG_LEVEL: z.enum(['fatal', 'error', 'warn', 'info', 'debug', 'trace', 'silent']).default('info'),
  DATABASE_URL: z.string().min(1),
  TEST_DATABASE_URL: z.string().min(1).optional(),
});

const parsed = schema.safeParse(process.env);

if (!parsed.success) {
  console.error('Invalid environment configuration (copy server/.env.example to server/.env):');
  for (const issue of parsed.error.issues) {
    console.error(`  - ${issue.path.join('.')}: ${issue.message}`);
  }
  process.exit(1);
}

const vars = parsed.data;

if (vars.NODE_ENV === 'test' && !vars.TEST_DATABASE_URL) {
  console.error('TEST_DATABASE_URL must be set to run tests (see server/.env.example).');
  process.exit(1);
}

export const env = {
  ...vars,
  // Tests never touch the development database.
  databaseUrl: vars.NODE_ENV === 'test' ? vars.TEST_DATABASE_URL : vars.DATABASE_URL,
};
