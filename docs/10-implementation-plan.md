# 10 — Implementation Plan

This document records delivered implementation phases and tightly controlled
future work. It is not a commitment to expand the product beyond its static,
local-first scope.

## Delivered phases

### Phase 1 — Template product prototype

- Vite/React application shell.
- 16 template systems and 176 authored slides.
- Browser slide previews and detail modal.
- Copy and visual customization.
- Browser-local `.pptx` generation.
- Google Slides import guidance.
- Initial template screenshot artifacts.

### Phase 2 — Monorepo and static Next.js migration

- pnpm/Turborepo workspace aligned with neighboring repositories.
- `packages/landing` Next.js 16 static-export application.
- Tailwind CSS v4 and daisyUI 5 application chrome.
- Container-query slide-preview system.
- Production `/open.slides` base path.
- Responsive fixes and static export verification.

### Phase 3 — Quality and repository hardening

- Vitest v8 coverage enforcement above 80%.
- Catalog, customization, PowerPoint, route, rendering, and interaction tests.
- GitHub Actions CI and Pages deployment workflow.
- Static-export Playwright screenshot smoke script.
- Canonical branding pipeline in `assets/`.
- Open Graph, favicon, robots, humans, llms, and JSON-LD metadata.
- Prettier formatting and repository guidance updates.

### Phase 4 — Documentation and project governance

- Numbered product/engineering specification in `docs/`.
- GitHub issue and pull-request templates.
- Code ownership, contributors, funding, and code-of-conduct files.

### Phase 5 — Catalog consolidation and structural differentiation

- Consolidated the sixteen recolored narrative decks into Spectrum Core.
- Added a sixteen-identity theme switcher backed by `themeVariants` and
  `themeId` customization.
- Added ten structurally distinct specialist template systems.
- Added fourteen specialist slide types with matching HTML and PowerPoint
  renderers, then expanded into a 32-system, 1,024-slide adaptive wide catalog.

### Phase 6 — Vertical social catalog

- Added a required `wide`/`vertical` format dimension to template metadata.
- Added 32 vertical 9:16 social template systems, each with 32 slides and a
  complete 1,024-layout identity space independent of the wide catalog.
- Added portrait HTML composition overrides for all adaptive arrangement
  families and a vertical format filter in the catalog UI.
- Added custom portrait `.pptx` page geometry and portrait-specific adaptive
  PowerPoint rendering.

## Controlled future work

Future work may be accepted only when it preserves the static/local-first
architecture and includes tests plus documentation updates.

### Appropriate candidates

- Additional complete template systems with strong narrative differentiation.
- Additional arrangement dimensions or semantic types only when both HTML and
  PowerPoint renderers implement them and the per-format 1,024-layout invariant is revised deliberately.
- Improved PowerPoint fidelity and additional visual motifs.
- Template-specific image placeholder guidance.
- Accessibility refinements and keyboard/focus improvements.
- More comprehensive browser smoke coverage.
- Print/export verification automation.
- Static template screenshot regeneration automation.

### Out-of-scope candidates

- User accounts, cloud synchronization, or collaboration.
- Server-side rendering of user-provided presentation content.
- AI copy generation or remote inference.
- Direct Google Slides API writes.
- Analytics, advertising, tracking, or remote personalization.
- Paid marketplace, checkout, or licensing infrastructure.

## Change control

Any change to routes, catalog schema, slide types, export behavior, coverage
policy, branding pipeline, or deployment behavior must update the relevant
numbered document in `docs/` in the same change.
