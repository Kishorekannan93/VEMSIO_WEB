# Environment setup

The source package includes `.env.example` templates, not machine-specific `.env` files or credentials. The Windows starter creates local `.env` files from these templates on first run; otherwise copy each example manually. Never copy server secrets into a `VITE_*` value: Vite exposes client variables in browser code.

## Client

`client/.env`:

```ini
VITE_API_BASE_URL=http://localhost:5000/api
VITE_APP_NAME=VEMSIO
VITE_APP_ENV=development
```

For production builds, set `VITE_API_BASE_URL` to the HTTPS API origin/path. Values are baked into the compiled client.

## Server

`server/.env` accepts `NODE_ENV`, `PORT`, `CLIENT_ORIGIN`, `MONGODB_URI`, `JWT_SECRET`, and `LOG_LEVEL`. Environment values are validated with Zod at startup. `JWT_SECRET` is not used; this project has no authentication feature.

The local default has an empty `MONGODB_URI` so client and API can run without a database. In that state, `GET /api/health` reports `database: not_configured` and `POST /api/contact` returns 503 rather than pretending to save a message.

To enable inquiry persistence, start a local MongoDB service or provision a MongoDB deployment, then set `MONGODB_URI` in `server/.env`, for example:

```ini
MONGODB_URI=mongodb://127.0.0.1:27017/vemsio_next
```

For a hosted database, use its TLS connection string, restrict network access, use a least-privilege database user, and keep credentials in the hosting provider's secret manager. Do not commit real connection strings. Restart the API after changing server environment values. Check `npm run check:env` to verify required local keys without printing their values.
