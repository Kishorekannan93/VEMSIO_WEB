# Testing

## Unit and API tests

- `npm test` runs Vitest + React Testing Library in the client workspace, followed by Node's test runner + Supertest in the server workspace.
- Client coverage includes route rendering, shared navigation, contact validation, and API success/error feedback.
- Server coverage includes health, security headers, 404, validation, unavailable-database behavior, CORS rejection and oversized JSON.

## Browser checks

`npm run test:e2e` runs Playwright checks for a directly loaded/refreshed service URL, mobile navigation and contact API failure feedback. Playwright is configured for the installed Google Chrome channel. The browser suite passed with 3 tests.

## Recorded verification

`npm run verify`, `npm run check:env`, `npm run lint`, `npm test`, `npm run build`, `npm run test:e2e -- --workers=1 --reporter=line`, and `npm audit` passed. The audit reported 0 vulnerabilities. `check:env` notes that `MONGODB_URI` is unset; the UI and API start, but contact enquiries cannot be persisted until a database is configured.
