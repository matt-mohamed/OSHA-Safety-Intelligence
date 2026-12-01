# OSHA-Safety-Intelligence
OSHA Safety Intelligence: a company safety profile tool for safety directors and GCs. Pulls inspections, violations, penalties, and contest status from the DOL API, groups records filed under different names, and explains cited standards in plain language.

## Getting started

**Requirements:** Node.js 20.6+ and Docker Desktop (or a local PostgreSQL 16).

```bash
npm install                                   # installs client + server (npm workspaces)
cp server/.env.example server/.env            # Windows: copy server\.env.example server\.env
npm run db:up                                 # starts Postgres in Docker
npm run migrate                               # sets up the database
npm run dev                                   # client on :5173, API on :4000
```

Check it works: open http://localhost:4000/api/health, or http://localhost:5173/api/health through the client's proxy. You should see:

```json
{ "status": "ok", "db": "ok" }
```

Run the tests with `npm test`.

The Docker database listens on port **54320** (not the usual 5432), so it won't clash with a Postgres already installed on your machine.

Using a local Postgres instead of Docker? Create `osha_dev` and `osha_test` databases and update the two URLs in `server/.env`.

See [server/README.md](server/README.md) for the backend layout.
