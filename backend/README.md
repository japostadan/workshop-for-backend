# Backend

Node.js/Express API for the quote generator. Serves a random quote and accepts new ones. Listens on port 3001 by default.

## Setup

```bash
npm install
cp ../.env.example ../.env   # env is read from the repo-root .env
npm start                    # http://localhost:3001
```

`DATABASE_URL` is optional locally: without it the API uses an in-memory store seeded with a couple of quotes; with it, quotes are read from and written to PostgreSQL.

## Environment variables

Read from the repo-root `.env` (`npm start` runs with `--env-file=../.env`).

| Variable | Required | Description |
|---|---|---|
| `DATABASE_URL` | For persistence | PostgreSQL connection string. Unset = ephemeral in-memory store. |
| `TEST_DATABASE_URL` | For PG tests | Separate test database; PG tests are skipped when unset. |
| `CORS_ORIGIN` | No | Allowed frontend origin. Unset = allow all origins. |
| `PORT` | No | Port to listen on (default `3001`). |

## Commands

| Command | Description |
|---|---|
| `npm start` | Start the server (`start.js`) |
| `npm test` | Run tests with Vitest (PG tests skipped without `TEST_DATABASE_URL`) |

## Structure

- `server.js` — `createApp(store, corsOrigin)`, the Express app factory
- `create-configured-app.js` — assembles a ready app from the environment (pick store → initialize → `createApp`)
- `start.js` — local CLI entry (`npm start`); seeds the in-memory fallback and listens
- `api/index.js` — Vercel serverless entry; exports the app
- `db/quote-store-factory.js` — selects the PostgreSQL store when `DATABASE_URL` is set, otherwise in-memory
- `db/quote-store-pg.js` / `db/quote-store.js` — the two store implementations
- `db/schema.sql` / `db/seed.sql` — canonical schema and seed data
- `routes/quotes.js`, `quote.js` — routes and validation

## API

```
GET  /quotes   Returns a random quote: { quote, author }  (404 if none exist)
POST /quotes   Adds a quote: { quote, author } → 201 { success: true }
               Validation error → 400 { error: string }
```

## Deploying to Vercel

1. Create a Vercel project from this repo with **Root Directory = `backend`** (framework preset: Other). It uses `vercel.json` to run `api/index.js` as a serverless function.
2. **Provision Postgres** via the project's **Storage → Marketplace → Neon** (Vercel retired its first-party Postgres). Connect it to the project so it injects env vars. Ensure a `DATABASE_URL` holds the **pooled** connection string — the host contains `-pooler`; the unpooled host will exhaust connections under serverless. Add `DATABASE_URL` manually if the integration names it differently.
3. **Initialize the database:** in the Neon SQL editor run `db/schema.sql`, then `db/seed.sql`. (The app also self-creates the table on cold start via `initialize()`, but running the schema explicitly is deterministic.)
4. Set **`CORS_ORIGIN`** to the exact deployed frontend origin (no trailing slash).
5. **Redeploy** after any environment-variable change — they only take effect on a new deployment.

Verify: `GET https://<backend-url>/quotes` returns quote JSON, and — the point of `DATABASE_URL` — data now survives redeploys and cold starts.
