# Test report

## Executed checks

- `npm run verify` — passed; required files and workspace manifests are present.
- `npm run check:env` — passed; local configuration shape is valid. It reports that `MONGODB_URI` is unset, so contact persistence is unavailable until configured.
- `npm run lint` — passed.
- `npm test` — passed: 17 client tests and 6 API tests.
- `npm run build` — passed for the production client build.
- `npm run test:e2e -- --reporter=line` — Chrome browser checks cover a directly loaded/refreshed service route, mobile navigation, contact API unavailable feedback, About interactions and all twelve routes across eleven viewport widths (320–1920px). The responsive audit captures desktop/mobile screenshots and checks horizontal overflow, local image failures and page errors. About checks exercise official content, magnetic keep-out collision, wheel/drag input, scan lens reset, reduced motion and mobile overflow.
- `npm audit` — passed with 0 reported vulnerabilities.

The E2E run uses the installed Google Chrome channel configured in Playwright. The first run exposed an ambiguous heading selector in the test; the selector was narrowed to the exact H1 and all browser checks then passed.

## Coverage

- Vitest + React Testing Library: routes, header/mobile navigation, dropdown behavior, contact validation and API success/error feedback.
- Node test runner + Supertest: health and security headers, JSON 404, contact validation, unavailable database, CORS rejection and oversized-body handling.
- Playwright: service route direct-load/refresh, mobile menu navigation, honest contact API failure feedback, About page interactions and responsive route audit (132 route/viewport combinations).

These checks do not replace deployed-environment verification, accessibility auditing, load testing or security review.
