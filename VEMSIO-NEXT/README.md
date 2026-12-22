# VEMSIO NEXT

Modular React/Vite website and Express API for VEMSIO Mapping Solutions.

## One-click local start (Windows)

Install Node.js 22.13+ with npm 10+ once. Double-click [`start-vemsio.bat`](start-vemsio.bat). It installs dependencies if needed, checks local environment files, starts the client and API together, and opens the site at `http://127.0.0.1:5173`.

Terminal equivalent:

```sh
npm install
npm run check:env
npm run dev
```

The client runs at `http://localhost:5173`; the API runs at `http://localhost:5000`. Press Ctrl+C in the development terminal to stop both. The site runs without MongoDB; contact submission is stored only when a database is configured and reachable. Without it, the API returns 503 and the form shows the VEMSIO email fallback.

## Common commands

```sh
npm run build       # production client build
npm test            # frontend unit + backend API tests
npm run test:e2e    # Playwright checks (requires Google Chrome)
npm run lint        # ESLint
npm run verify      # required-project-file check
npm run check:env   # validate local config without printing values
```

Playwright is configured to use the installed Google Chrome channel for browser tests.

## Project notes

The website uses the optimized media in `client/public/images/`. Unused original PNG working copies and generated build/test output are not included in the source package. Photogrammetry and LiDAR hero scenes are clearly labelled illustrative, and the TLS / MLS image is identified in the asset inventory. The public gallery's fifteen labels and order remain; its original fifteen image files were not supplied. See [asset inventory](docs/ASSET_INVENTORY.md), [source audit](docs/SOURCE_AUDIT.md), and [design system](docs/DESIGN_SYSTEM.md).

## Environment and deployment

Copy values from the `.env.example` files into the corresponding local `.env` files and configure private production variables in the deployment environment. See [installation](docs/INSTALLATION.md), [environment setup](docs/ENVIRONMENT-SETUP.md), [API documentation](docs/API-DOCUMENTATION.md), [testing](docs/TESTING.md), and [deployment guide](docs/DEPLOYMENT_GUIDE.md).

No production deployment has been performed. The site domain, current content claims, source assets and a production MongoDB connection should be verified by VEMSIO before release.

## Page code structure

Each route has one main JSX file and one matching CSS file under `client/src/pages/`. Page sections, state and interactions are kept in that page's JSX file. `client/src/components/` contains only components shared by multiple parts of the site. Global styles and shared content remain in their dedicated folders.
