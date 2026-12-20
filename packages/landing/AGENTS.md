# AGENTS.md — packages/landing

Next.js 16 App Router static export + Tailwind CSS v4 + daisyUI 5. The site is
deployed to GitHub Pages at `https://hieudoanm.github.io/open.slides/` with
production `basePath`/`assetPrefix` set to `/open.slides`.

## Commands

```bash
pnpm install
pnpm run dev        # development server
pnpm run build      # static export → out/
pnpm run lint
pnpm run typecheck
pnpm run test       # vitest unit tests with enforced v8 coverage
pnpm run e2e:screenshots  # static-export smoke screenshot; run build first
```

## Structure

- `src/app/` — metadata, static routes, global styles, and sitemap.
- `src/components/OpenSlidesApp.tsx` — interactive gallery, filtering,
  favorites, and template-modal integration.
- `src/components/TemplateDetail.tsx` — slide navigation, visual/copy
  customization, sharing, and export actions.
- `src/components/SlidePreview.tsx` — container-query slide renderer.
- `src/data/templates.ts` — Spectrum Core and sixteen consolidated visual
  identities.
- `src/data/specialized-templates.ts` — original specialist metadata and copy
  seeds.
- `src/data/adaptive-templates.ts` — additional wide specialist blueprints and
  the deterministic wide 32×32 adaptive catalog generator.
- `src/data/vertical-templates.ts` — vertical social blueprints and the
  deterministic vertical 32×32 adaptive catalog generator.
- `src/lib/layout.ts` — shared arrangement/alignment/density/emphasis/sequence
  decoder for the 1,024 unique layout identities.
- `src/lib/pptx.ts` — client-side pptxgenjs deck generation.
- `src/lib/customize.ts` — copy personalization primitives.
- `e2e/screenshots.mjs` — production static-export screenshot smoke test.
- `screenshots/templates/` — canonical cover artwork for all 64 wide and vertical templates.

## Conventions

- Keep `output: 'export'`; no server features, API routes, or client network
  fetching.
- PowerPoint generation must stay browser-local and lazy-load `pptxgenjs`.
- Favorites and theme state stay in localStorage; never upload user content.
- Use Tailwind/daisyUI for application chrome. The custom slide-preview CSS is
  intentional because exact 16:9 and 9:16 typography scales with container-query units.
- Keep template narratives complete: opening, context, recommendation, proof,
  roadmap, ownership, audience voice, and next step.
- Preserve the catalog invariants: 64 templates (32 wide and 32 vertical),
  exactly 32 slides per template, every semantic slide type once per template,
  and 1,024 unique `layoutId` values independently within each format catalog.
- Do not add recolored copies as separate templates. Use Spectrum Core theme
  variants for pure visual identities and create specialist templates only when
  their narrative purpose is genuinely different.

## Validation

`pnpm run typecheck` + `pnpm run lint` + `pnpm run test` + `pnpm run build`.
Coverage must remain at or above 80% for statements, branches, functions, and
lines. The production build must produce `/` and `/sitemap.xml` in `out/`.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
