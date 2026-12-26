# Open Slides

Ready-to-use presentation template systems for PowerPoint and Google Slides.

Open Slides is a monorepo containing the Next.js landing/template application in `packages/landing`, canonical brand media in `assets/`, normative product documentation in `docs/`, and community plus GitHub Pages deployment automation in `.github/`.

## Features

- 64 complete template systems with 2,048 editable slides total: 32 wide 16:9 presentation systems and 32 vertical 9:16 social systems
- Every template contains 32 slides; within each format, all 1,024 slides have unique parameterized layout identities
- Vertical systems are designed for Instagram, TikTok, Shorts, and other mobile-first social posts
- Spectrum Core: one universal narrative system with 16 switchable visual identities
- Wide specialist systems for sales, customer success, research, crisis response, hiring, onboarding, partnerships, product definition, design, engineering, security, finance, strategy, market entry, content, community, pricing, data quality, AI adoption, sustainability, and mobile launches
- Vertical specialist systems for hooks, launches, creator education, product teasers, founder notes, data stories, events, testimonials, behind-the-scenes stories, tutorials, offers, Q&A, wellness, finance, recruiting, research, design, travel, food, nonprofit appeals, podcasts, newsletters, webinars, and campaigns
- Live slide-by-slide previews with keyboard navigation
- Real `.pptx` generation in the browser using pptxgenjs
- Google Slides import guidance
- Accent, typography, brand, title, audience, and closing-ask customization
- Search, format filters, category filters, sorting, favorites, and shareable template links
- Speaker notes included in generated decks
- No account, server, or content upload required

## Screenshots

![Contact sheet of the 64 wide and vertical template systems](packages/landing/screenshots/templates-contact-sheet.png)

| Spectrum Core | Editorial impact report | Metrics operating review |
| --- | --- | --- |
| ![Spectrum Core cover](packages/landing/screenshots/templates/01-spectrum-core-cover.png) | ![Editorial impact report cover](packages/landing/screenshots/templates/02-editorial-impact-report-cover.png) | ![Metrics operating review cover](packages/landing/screenshots/templates/03-metrics-operating-review-cover.png) |
| **Product story** | **Investor snapshot** | **Hook studio (vertical)** |
| ![Product story cover](packages/landing/screenshots/templates/05-product-story-cover.png) | ![Investor snapshot cover](packages/landing/screenshots/templates/06-investor-snapshot-cover.png) | ![Hook studio vertical cover](packages/landing/screenshots/templates/33-hook-studio-cover.png) |

## Documentation

The numbered product and engineering specification lives in [`docs/`](docs/README.md). It covers requirements, architecture, the template data model, module contracts, UI/UX, testing, implementation, deployment, and operations. Contribution and community files live in [`CONTRIBUTING.md`](CONTRIBUTING.md) and [`.github/`](.github/).

## Repository structure

- `packages/landing/` — static Next.js template application
- `packages/landing/src/data/` — canonical themes, specialist metadata, and the wide/vertical adaptive 1,024-layout catalog generators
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
