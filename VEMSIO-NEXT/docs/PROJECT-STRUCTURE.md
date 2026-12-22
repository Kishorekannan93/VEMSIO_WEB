# Project structure

```text
VEMSIO-NEXT/
  client/
    public/images/       optimized website images and hero video
    src/
      components/        shared global components only
      config/            client-safe configuration
      data/              shared service content
      pages/             one JSX + one CSS file per page
      routes/            route definitions and route tests
      services/          API client
      styles/            global tokens and shared styles
      test/              frontend test setup and tests
  server/
    src/                 Express API implementation
    tests/               API tests
  scripts/               setup and verification scripts
  tests/e2e/             browser end-to-end tests
  docs/                  project documentation
```

Each page is maintained in its own main JSX file and matching CSS file. Section-specific components are internal functions in that page file. Only components used across the application remain in `client/src/components/`.

`node_modules/`, `client/dist/` and `test-results/` are generated artifacts and are not part of the clean source package. Copy `.env.example` files to local `.env` files and fill in local values before starting the application.
