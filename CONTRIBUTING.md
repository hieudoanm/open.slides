# Contributing to Open Slides

Thanks for contributing to Open Slides — a local-first library of complete
presentation template systems.

## Repository layout

- `packages/landing` — Next.js static-export application deployed to GitHub
  Pages.
- `packages/landing/src/data` — canonical presentation template catalog.
- `packages/landing/src/components` — template gallery, detail modal, and
  slide preview renderer.
- `packages/landing/src/lib` — copy personalization and browser-local
  PowerPoint generation.
- `docs/` — normative product and engineering specification.
- `assets/` — canonical branding SVGs; `assets/svg-to-png.sh` and
  `assets/sync-assets.sh` regenerate PNG/ICO files and sync them into
  `packages/landing/public/`.
- `.github/` — community files, issue/PR templates, and CI/Pages automation.

## Ground rules

- Keep the product static and local-first; do not add accounts, uploads,
  analytics, telemetry, or server-side rendering of user content.
- Keep PowerPoint generation browser-local and lazy-load `pptxgenjs` only when
  export is requested.
- Add or change slide types in both the HTML preview and PowerPoint renderer.
- Preserve editable `.pptx` output; do not flatten generated slides into
  images.
- Keep favorites and theme preference in browser-local storage.
- Treat privacy, export integrity, and accessibility regressions as release
  blockers.
- Update the relevant numbered document in `docs/` when product behavior,
  architecture, schema, deployment, or operations changes.

## Development

```bash
pnpm install
pnpm dev
pnpm typecheck
pnpm lint
pnpm test
pnpm build
```

After a production build, validate the static export with:

```bash
pnpm --filter @open-slides/landing e2e:screenshots
```

Regenerate branding with:

```bash
./assets/svg-to-png.sh
./assets/sync-assets.sh
```

Git hooks (Husky + lint-staged + commitlint) enforce Conventional Commits and
Prettier formatting on commit — install them once with `pnpm install` at the
repository root.

## Tests

`pnpm test` runs Vitest with enforced v8 coverage thresholds of at least 80%
for statements, branches, functions, and lines. Template and export changes
should exercise the complete catalog rather than only isolated fixtures.

## License

By contributing you agree your contributions are licensed under the project's
[MIT license](LICENSE).
