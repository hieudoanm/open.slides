# 09 — Testing Strategy

## Unit and component tests

Vitest tests live beside the landing source under `src/**/*.test.ts(x)` and
run in jsdom where browser behaviour is required.

Coverage expectations include:

- template count, ID uniqueness, per-template slide count, total slide count,
  semantic-type coverage, unique layout identities, titles, notes, and theme validity;
- copy replacement across top-level and nested slide content;
- visual theme resolution, Spectrum Core variant selection, and typography
  precedence;
- PowerPoint rendering for the complete catalog;
- sparse optional slide content and default motif handling;
- route, metadata, layout, sitemap, error, loading, and not-found rendering;
- every slide type, motif, compact mode, and thumbnail rendering path;
- search empty states and reset behaviour;
- format and category filtering, sorting, favorites, and persistence;
- deep-link restoration and malformed local-storage tolerance;
- modal opening, closing, backdrop behaviour, keyboard navigation, thumbnails,
  and slide inventory controls;
- visual and copy customization;
- PowerPoint and Google Slides export actions;
- share-link clipboard success and prompt fallback;
- light/dark theme toggling and storage failure fallback.

## Coverage gate

Vitest uses v8 coverage with enforced minimum thresholds of 80% for statements,
branches, functions, and lines. The normal `pnpm test` command runs coverage so
CI cannot regress below the threshold silently.

The current suite intentionally tests the real catalog rather than only small
fixtures. This catches broken template data, missing slide types, incorrect
format metadata, and export rendering regressions across all 2,048 slides.

Run with:

```bash
pnpm test
```

## Static validation

```bash
pnpm typecheck
pnpm lint
pnpm build
```

The production build must emit static entries for `/`, `/_not-found`, and
`/sitemap.xml` under `packages/landing/out/` with production asset paths.

## Browser smoke testing

After `pnpm build`, run:

```bash
pnpm --filter @open-slides/landing e2e:screenshots
```

The script serves `out/` with the production `/open.slides` base path, loads
the site in headless Chromium, applies the light theme, and writes
`packages/landing/screenshots/00-home.png`.

Manual browser verification should additionally cover:

- card and featured-preview modal opening;
- search, format/category filtering, sorting, favorites, and empty reset;
- slide navigation and keyboard shortcuts;
- accent/font/copy customization;
- PowerPoint download integrity, page dimensions, and slide/note counts for
  both wide and vertical formats;
- Google Slides guidance;
- mobile layout without horizontal overflow;
- browser console errors.

## Acceptance gate

A change is ready when formatting, typecheck, lint, coverage-enforced tests,
static build, and the static screenshot smoke test pass. Template or export
changes additionally require inspecting a generated `.pptx` or the mocked
PowerPoint call structure for regressions.
