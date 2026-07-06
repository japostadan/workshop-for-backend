# Frontend

Vite + React app for the quote generator.

## Setup

```bash
npm install
cp .env.example .env   # then set VITE_BACKEND_URL
npm run dev            # http://localhost:5173
```

## Environment variables

| Variable | Description |
|---|---|
| `VITE_BACKEND_URL` | Backend API URL. Used at build time and in development. |

## Commands

| Command | Description |
|---|---|
| `npm run dev` | Start dev server with HMR |
| `npm run build` | Build static files to `dist/` |
| `npm test` | Run component tests with Vitest |
| `npm run lint` | Run ESLint |

## Deploying to Vercel

1. Create a Vercel project from this repo with **Root Directory = `frontend`** (Vite is auto-detected). It uses `vercel.json` to serve the SPA.
2. Set **`VITE_BACKEND_URL`** to the deployed backend root URL (e.g. `https://your-backend.vercel.app`) — **no trailing slash and no `/quotes`**; the app appends the path itself.
3. `VITE_BACKEND_URL` is baked in at **build time**, so after changing it you must **redeploy** for the new value to take effect.

Deploy the backend first so its URL exists before you set `VITE_BACKEND_URL`.
