# Source cleanup report

## Applied

- Confirmed all 12 routed pages have one main JSX file and one matching page CSS file.
- Kept page-specific sections, state and interactions inside their page JSX files.
- Kept only shared application components in `client/src/components/`.
- Removed generated `node_modules/`, `client/dist/` and `test-results/` from the source package; they are reproducible.
- Removed unused original PNG working copies under `client/src/assets/source/`; optimized served images remain in `client/public/images/`.
- Removed local `.env` files so private connection values are not distributed. `.env.example` files remain.
- Updated the Windows starter to create local environment files from the examples when absent.
- Updated project verification so a clean checkout can be checked before local `.env` files are created.
- Removed duplicate/obsolete short docs: `API_DOCUMENTATION.md`, `DEPLOYMENT.md`, and `ROUTES.md`. Their canonical detailed references remain.
- Updated architecture, project structure, asset and environment documentation.

## Preserved

- All 12 page entry points and route paths.
- Shared Header, Footer, CTA, Visual, SEO and IntroLoader components.
- Three.js, GSAP, ScrollTrigger, page interactions and existing page-specific CSS/JSX.
- API, backend, database models, validation, middleware and tests.
- Served images, logo and homepage video.
- Package manifests and lockfile.

## Checks

- `node scripts/verify-project.js`: passed.
- Relative import scan: no missing local imports found.
- Page pair scan: all 12 pages have their matching JSX and CSS files.
- Production build: not re-run in this environment. Dependency installation (`npm ci`) timed out, and the archived `node_modules` was platform-incompatible. Run `npm ci` and `npm run build` on the target Windows machine before deployment.
