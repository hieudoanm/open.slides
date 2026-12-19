# Open Slides

Ready-to-use presentation template systems for PowerPoint and Google Slides.

Open Slides is a monorepo containing the Next.js landing/template application in `packages/landing`, canonical brand media in `assets/`, normative product documentation in `docs/`, and community plus GitHub Pages deployment automation in `.github/`.

## Features

- 11 complete presentation template systems with 121 editable slides total
- Spectrum Core: one universal narrative system with 16 switchable visual identities
- 10 structurally distinct specialist decks for reports, reviews, workshops, product, investors, training, events, campaigns, portfolios, and nonprofits
- Live slide-by-slide previews with keyboard navigation
- Real `.pptx` generation in the browser using pptxgenjs
- Google Slides import guidance
- Accent, typography, brand, title, audience, and closing-ask customization
- Search, category filters, sorting, favorites, and shareable template links
- Speaker notes included in generated decks
- No account, server, or content upload required

## Documentation

The numbered product and engineering specification lives in [`docs/`](docs/README.md). It covers requirements, architecture, the template data model, module contracts, UI/UX, testing, implementation, deployment, and operations. Contribution and community files live in [`CONTRIBUTING.md`](CONTRIBUTING.md) and [`.github/`](.github/).

## Repository structure

- `packages/landing/` — static Next.js template application
- `packages/landing/src/data/` — canonical core themes and specialist template catalog
- `packages/landing/src/lib/` — personalization and browser-local `.pptx` export
- `assets/` — canonical branding sources and synchronization scripts
- `docs/` — normative product and engineering documentation
- `.github/` — community files, issue/PR templates, and CI/Pages workflows

## Run locally

```bash
pnpm install
pnpm --filter @open-slides/landing dev
```

## Validate and build

```bash
pnpm typecheck
pnpm lint
pnpm test          # unit tests with enforced 80%+ v8 coverage
pnpm build
```

The static production output is written to `packages/landing/out/`.

After a production build, capture a static-export smoke screenshot with:

```bash
pnpm --filter @open-slides/landing e2e:screenshots
```

Regenerate brand assets with:

```bash
./assets/svg-to-png.sh
./assets/sync-assets.sh
```

CI typechecks, lints, runs coverage-enforced tests, builds, and deploys the static export to GitHub Pages.
