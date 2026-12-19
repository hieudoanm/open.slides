# 12 — Operations

## Routine operations

### Run the application locally

```bash
pnpm install
pnpm --filter @open-slides/landing dev
```

### Validate the repository

```bash
pnpm typecheck
pnpm lint
pnpm test
pnpm build
```

### Capture the static smoke screenshot

```bash
pnpm --filter @open-slides/landing e2e:screenshots
```

### Regenerate branding

```bash
./assets/svg-to-png.sh
./assets/sync-assets.sh
```

`rsvg-convert` is required. ImageMagick `magick` is required for multi-size
`favicon.ico` generation.

## Failure handling

| Symptom                              | Operational response                                                                  |
| ------------------------------------ | ------------------------------------------------------------------------------------- |
| Coverage drops below 80%             | Add behavior-focused tests; do not lower thresholds without product approval.         |
| `.pptx` generation fails             | Reproduce in browser, inspect dynamic import/console, then validate renderer inputs.  |
| Exported colors look wrong           | Confirm colors are uppercase hex without `#` before passing them to pptxgenjs.        |
| Production assets 404                | Check `/open.slides` base path, `assetPrefix`, and files present in `out/`.           |
| Deep link does not open a template   | Verify the template ID is stable and the post-hydration query restoration runs.       |
| Favorites disappear                  | Inspect malformed `localStorage` data; malformed data intentionally resets empty.     |
| Mobile layout clips                  | Verify controls wrap and the document has no horizontal overflow at 390px width.      |
| Pages deployment 404                 | Confirm repository Pages is enabled with build type `workflow`.                       |
| Brand synchronization missing output | Install `rsvg-convert`/`magick`, rerun both asset scripts, and inspect script output. |
| Screenshot smoke test fails          | Rebuild first; confirm `out/` exists and Playwright Chromium is available.            |

## Data governance

- `templates.ts` is authored canonical source data. Review template copy and
  ordering carefully; there is no upstream regeneration source.
- Generated `.pptx` files are local user artifacts and must not be committed.
- Browser favorites and theme values are user-local state and must not be
  uploaded or synchronized.
- Screenshots are review artifacts. Do not treat them as the primary runtime
  rendering path.
- Never commit credentials; the product requires none.

## Privacy and security

- The public site has no account, form submission, analytics, telemetry, or
  server-side user data path.
- Template customization happens in browser memory.
- Favorites and theme preference remain in browser `localStorage`.
- PowerPoint generation happens locally through `pptxgenjs`.
- Dependencies are lockfile-controlled. Do not weaken security, release-age,
  or package-install controls to resolve CI failures.

## Legal and attribution posture

Open Slides is an independent open-source template project. PowerPoint,
Google Slides, Keynote, LibreOffice, and related product names belong to their
respective owners. Compatibility language must remain descriptive and must not
imply endorsement or affiliation.

## Maintenance cadence

- Re-run the full validation gate after dependency updates.
- Keep `docs/` synchronized when catalog schema, routes, slide types, export
  behavior, coverage policy, branding, or deployment behavior changes.
- Review generated Open Graph and template screenshots after visual changes.
- Treat privacy, export integrity, and accessibility regressions as release
  blockers.
