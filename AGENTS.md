# AGENTS.md — Open Slides

Open Slides is a pnpm/turbo monorepo. The main product is `packages/landing`, a Next.js static-export site for browsing, customizing, and exporting presentation templates.

## Structure

- `packages/landing/` — Next.js 16 static export → GitHub Pages (`basePath: "/open.slides"` in production)
- `packages/landing/src/app/` — App Router routes and global Tailwind/daisyUI styles
- `packages/landing/src/components/` — interactive template gallery, detail modal, and slide preview renderer
- `packages/landing/src/data/` — presentation template catalog
- `packages/landing/src/lib/` — PowerPoint generation and copy personalization
- `packages/landing/screenshots/` — captured template screenshots/artifacts
- `assets/` — canonical branding SVGs, generated PNGs, and synchronization scripts
- `docs/` — normative product and engineering specification
- `.github/` — community files, issue/PR templates, and CI/Pages automation
- `.github/workflows/ci.yaml` — CI and GitHub Pages deployment

## Commands

```bash
pnpm install
pnpm dev          # turbo dev servers
pnpm typecheck    # turbo typecheck
pnpm lint         # turbo lint
pnpm test         # turbo tests with enforced v8 coverage
pnpm build        # turbo production builds

pnpm --filter @open-slides/landing dev
pnpm --filter @open-slides/landing build
pnpm --filter @open-slides/landing e2e:screenshots

./assets/svg-to-png.sh
./assets/sync-assets.sh
```

## Conventions

- Use Next.js static export only; no server features, API routes, or runtime server data fetching.
- Use Tailwind CSS and daisyUI for application UI. The slide-preview canvas may keep custom CSS because it uses container-query units and exact 16:9 slide geometry.
- Keep PowerPoint generation client-side and lazy-load `pptxgenjs` only when exporting.
- Do not upload user content to a server; favorites remain in localStorage and generated decks stay local.
- Conventional Commits (commitlint); git hooks via husky + lint-staged.
- Unit tests use Vitest with v8 coverage thresholds of at least 80% for statements, branches, functions, and lines.
- `.github/workflows/ci.yaml` typechecks, lints, tests, builds, and deploys the static landing artifact to GitHub Pages.
- Brand SVGs in `assets/branding/svg/` are canonical; generated PNG/ICO output must be regenerated rather than edited directly.
- `docs/` is normative. Update the relevant numbered document whenever product behavior, architecture, data contracts, testing policy, deployment, or operations changes.
- Community/project files live in `.github/`; contribution guidance lives in `CONTRIBUTING.md`.

## Validation

`pnpm typecheck && pnpm lint && pnpm test && pnpm build` from the repository root. The landing build must produce `packages/landing/out/`; `pnpm --filter @open-slides/landing e2e:screenshots` must capture the production export after a build.
