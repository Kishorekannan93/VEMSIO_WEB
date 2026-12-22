# Architecture

The repository is an npm workspace with a React/Vite client and an Express API.

## Frontend

- `client/src/pages/`: one page JSX file and one matching page CSS file per route. Each page keeps its page-specific sections, state, interactions and animations in its JSX file.
- `client/src/components/`: only shared application components such as the header, footer, CTA, visual frame, SEO and intro loader.
- `client/src/routes/`: lazy route definitions and route tests.
- `client/src/data/`: shared service content.
- `client/src/services/`: shared API client logic.
- `client/src/config/`: client-safe Vite configuration.
- `client/src/styles/`: global design tokens, reset and shared layout styles.

## Backend

`server/src/` contains the Express application, environment validation, database connection, contact controller/service/model, request validation, middleware and API routes. The API stores contact inquiries when MongoDB is configured; it does not send email.

## Project support

The root scripts support setup, environment checks, builds, tests, linting and verification. `docs/` contains the project reference and audit notes. Generated `node_modules`, `client/dist` and browser test output are intentionally excluded from the clean source package and can be recreated.
