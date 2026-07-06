# Quote Generator

A quote generator with a Node.js/Express backend and a React/Vite frontend. Visitors can read random quotes and submit new ones.

## Project structure

```
backend/   Node.js/Express API (port 3001)
frontend/  Vite + React app
```

## Running locally

See `DEV.md` for full prerequisites (Docker for Postgres) and step-by-step setup.

**Quick start** (`DATABASE_URL` is optional locally — without it the backend uses an in-memory store):

```bash
# Backend
cd backend && npm install && npm start

# Frontend (separate terminal)
cd frontend && npm install && npm run dev
```

Copy `.env.example` to `.env` and fill in your values before starting the backend.

## Environment variables

### Backend (`.env` at repo root)

| Variable | Required | Description |
|---|---|---|
| `DATABASE_URL` | For persistence | PostgreSQL connection string. Unset = ephemeral in-memory store. |
| `TEST_DATABASE_URL` | For PG tests | Separate test database |
| `CORS_ORIGIN` | No | Allowed frontend origin in production. Unset = allow all origins. |

### Frontend (`frontend/.env`)

| Variable | Required | Description |
|---|---|---|
| `VITE_BACKEND_URL` | Yes | Backend URL, injected at build time |

## Running tests

```bash
# Backend (no database needed — PG tests are skipped automatically)
cd backend && npm test

# Frontend
cd frontend && npm test
```

## Deployment

The backend and frontend deploy as **separate services**. Two platforms are used for learning:

- **Coolify** — uses `frontend/nixpacks.toml` for the frontend build
- **Vercel** — two projects from this repo, one per directory (root directory `backend/` and `frontend/`), using `backend/vercel.json` and `frontend/vercel.json`

**Persistence:** the backend uses PostgreSQL only when `DATABASE_URL` is set; otherwise it falls back to an in-memory store whose data is lost on every redeploy and serverless cold start. On Vercel, provision Postgres via **Storage → Marketplace → Neon** (Vercel retired its first-party Postgres) and set `DATABASE_URL` to the **pooled** connection string (host contains `-pooler`).

Set `CORS_ORIGIN` on the backend to the exact deployed frontend origin (no trailing slash).

Per-service steps: see [`backend/README.md`](backend/README.md) and [`frontend/README.md`](frontend/README.md).

## API

```
GET  /quotes          Returns a random quote: { quote, author }
POST /quotes          Adds a quote: { quote, author } → 201 { success: true }
                      Validation error → 400 { error: string }
```
