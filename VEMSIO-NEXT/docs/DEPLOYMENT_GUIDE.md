# Deployment guide

## Runtime and install

Use Node.js 22.13+ and npm 10+. Install from the project root using `npm ci` to install the exact dependency tree recorded in the root `package-lock.json`.

## Local development

`npm run dev` starts the client and API together. The Vite client binds to `127.0.0.1:5173`; Express uses `PORT` (local default 5000). Run `npm run dev:client` or `npm run dev:server` to launch either workspace independently.

## Production client

Run `npm run build`. Deploy `client/dist` to a static hosting service configured to rewrite application paths to `index.html`. Set `VITE_API_BASE_URL` to the public API base URL before the production build, and set `VITE_APP_ENV=production`. The Express service does not serve the static client.

## Production API

Run `npm run server` (or `npm run start --workspace server`). Set `NODE_ENV=production`, platform `PORT`, `CLIENT_ORIGIN` to the exact public client origin(s), and `MONGODB_URI` to a protected database connection string. Contact submissions require MongoDB. Use TLS at the ingress and keep the database private. `JWT_SECRET` is currently unused because the application has no JWT feature; do not create authentication solely to consume it.

`GET /api/health` reports process status and database connectivity. Host probes should distinguish `database: not_configured` from `database: connected`; public liveness checks should not reveal credentials or connection details.

## Domain, HTTPS and SEO

The canonical host and sitemap currently reference `https://www.vemsio.com/`, matching the supplied public website. Confirm the canonical host and page content with the owner before deployment. Verify sitemap/robots contents, SPA route fallbacks, metadata and TLS after deploy.

## Operational security and rollback

Contact API requests are limited to five per IP per 15 minutes in the in-memory limiter. This is suitable for a single-process baseline; use a shared store and configure exact trusted proxy behavior for a horizontally scaled deployment. Establish a data retention policy for stored contact details and a database backup/access policy before production. Preserve the previous static build and API revision to support rollback.

No hosting provider, deployment credentials, production database, email delivery service or domain access was supplied. Deployment and live delivery have not been performed or verified.
