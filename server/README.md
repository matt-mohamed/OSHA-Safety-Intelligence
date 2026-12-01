# Server

Express 5 API (ES modules) with PostgreSQL via Knex.

## Layout

```
src/
  index.js          starts the HTTP server
  app.js            builds the Express app (tests import this)
  config/env.js     loads server/.env and validates it at startup
  db/
    knex.js         shared database connection: import { db }
    migrations/     schema changes (npm run migrate:make -- <name>)
    seeds/          lookup data (violation codes, standards, ...)
    stubs/          template used for new migrations
  routes/           HTTP layer only: read the request, call a service, send the response
  services/         business logic and database queries
  middleware/       notFound, errorHandler (auth, validation come later)
  schemas/          zod request schemas
  integrations/     wrappers for outside services (DOL API, email, OCR, ...)
  jobs/             scripts that run outside the API (nightly OSHA sync, ...)
  lib/              small shared helpers (logger, HttpError)
tests/              vitest + supertest
```

Requests flow **routes -> services -> db**. Only services query the database.

## Scripts (run from `server/`, or from the repo root with `-w server`)

| Script | What it does |
|---|---|
| `npm run dev` | start the API with auto-restart on file changes |
| `npm start` | start the API |
| `npm run migrate` | apply all pending migrations |
| `npm run migrate:rollback` | undo the last batch of migrations |
| `npm run migrate:make -- <name>` | create a new migration file |
| `npm run seed` | run seed files |
| `npm test` | run tests against the test database |

## Errors

Throw `new HttpError(status, message, details?)` from `src/lib/httpError.js` anywhere in a route or service.
Every error reaches the client as:

```json
{ "error": { "message": "...", "details": "..." } }
```
