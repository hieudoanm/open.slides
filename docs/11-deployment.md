# 11 — Deployment

## Environments

- **Local development:** `pnpm dev` or
  `pnpm --filter @open-slides/landing dev`; no production base path.
- **Production static export:** `pnpm build`; `basePath` and `assetPrefix` are
  `/open.slides`.
- **Hosted site:** <https://hieudoanm.github.io/open.slides/>

## CI pipeline

`.github/workflows/ci.yaml` runs on pushes and pull requests to `master` and
can be dispatched manually.

The landing build job:

1. checks out the repository;
2. installs pnpm 12.30.1;
3. installs Node using `.nvmrc`;
4. installs dependencies with `pnpm install --frozen-lockfile`;
5. runs typecheck;
6. runs lint;
7. runs coverage-enforced unit tests;
8. builds the static export;
9. uploads `packages/landing/out` as a GitHub Pages artifact on `master`.

The deploy job runs only for pushes to `master` and uses
`actions/deploy-pages`. The workflow has read-only content permissions by
default; only deployment receives `pages: write` and `id-token: write`.

## GitHub Pages configuration

The repository Pages source is GitHub Actions. Deployment is atomic through
`actions/deploy-pages`; no generated files are committed to a `gh-pages`
branch.

## Static validation deployment gate

Before pushing deployment-affecting changes, run:

```bash
pnpm typecheck
pnpm lint
pnpm test
pnpm build
pnpm --filter @open-slides/landing e2e:screenshots
```

The screenshot script verifies that the production base path and static export
can be served together.

## Branding deployment

After editing canonical SVG files:

```bash
./assets/svg-to-png.sh
./assets/sync-assets.sh
```

Commit canonical SVGs, generated PNGs, and synchronized public assets together.
Do not edit generated PNG/ICO files directly.

## Rollback

- **Site rollback:** revert the offending commit and push; Pages redeploys the
  previous static export.
- **Template rollback:** restore the prior `src/data/` catalog modules and
  rerun tests/build.
- **Asset rollback:** restore prior canonical SVGs and rerun synchronization.
- **CI rollback:** because deployment is static and atomic, no database or
  server migration rollback exists.

## Release posture

There are currently no versioned binary releases. The public deliverables are
the source repository, reproducible static site, template catalog, and rolling
GitHub Pages deployment.
