# Installation

## Prerequisites

- Node.js 22.13 or later and npm 10 or later. The project pins Vite 8 and Vitest 5; see `.nvmrc`.
- MongoDB is optional for viewing the site and API health. It is needed to save contact enquiries.

## First run

On Windows, double-click `start-vemsio.bat`; it runs `npm install` if dependencies are missing, validates local env file keys, starts both development processes and opens the website. Or from PowerShell:

```powershell
npm install
npm run check:env
npm run dev
```

Client: `http://localhost:5173`. API health: `http://localhost:5000/api/health`.

## Useful commands

```sh
npm run dev:client
npm run dev:server
npm run build
npm test
npm run test:e2e
npm run lint
npm run verify
```

The Playwright browser checks use the installed Google Chrome channel. Install Google Chrome to run `npm run test:e2e`; the E2E config starts both workspaces through `npm run dev`.
