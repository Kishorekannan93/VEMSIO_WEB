# Security review

## Implemented controls

- Server env is loaded by dotenv and validated with Zod before startup. Invalid `NODE_ENV`, port, origin type or log level stops startup. Values and credentials are not printed by `check-env`.
- Helmet is enabled; `X-Powered-By` is disabled.
- CORS is restricted to the comma-separated `CLIENT_ORIGIN` allowlist (requests without an Origin are allowed for local/server-to-server use).
- JSON bodies are limited to 20 KB. Zod validates and bounds contact fields, rejects extra keys, and trims strings. Mongoose schema repeats field constraints.
- Public contact route has an in-memory per-IP limit of five submissions per 15 minutes. Production errors return generic messages without stacks. Morgan logs request metadata, not request bodies.
- Client renders no user-controlled HTML. No `eval`, `Function`, hidden analytics, credentials or tracking were introduced. Vite variables are public by design; no secrets are in client `.env`.
- Contact data is saved only when MongoDB is connected. Email is not automatically sent and no success is reported until persistence returns an identifier.

## Production follow-up

- Define inquiry retention/deletion policy before storing real personal data; the schema currently has no expiry because no retention duration was provided.
- Configure shared rate-limit storage and exact trusted proxy count when horizontally scaled behind a proxy. The default in-memory store is per process.
- Review logging/data access controls and use TLS, least-privilege MongoDB credentials, backups, network restrictions and secret management at deployment.
- JWT is present only as an unused example variable; there is no authentication feature.
- `npm audit` completed with 0 reported vulnerabilities for the installed dependency tree. The original source snapshot was not supplied, so it could not be scanned. This is a code review, not a penetration test or security certification.
