# AGENTS.md — assets

Rules for working in `assets/`.

## Structure

- `branding/svg/*.svg` — canonical logo/favicon/square/Open Graph sources.
- `branding/png/` — generated output; never edit PNGs directly.
- `svg-to-png.sh`, `sync-assets.sh` — regeneration scripts.

## Commands

```bash
./assets/svg-to-png.sh   # regenerate PNGs (requires rsvg-convert)
./assets/sync-assets.sh  # sync branding into packages/landing/public/
```

## Conventions

- SVGs are the sources of truth. After editing an SVG, run `svg-to-png.sh`;
  run `sync-assets.sh` whenever the landing page consumes the asset.
- Keep the presentation-screen glyph and purple/teal Open Slides palette
  consistent with the application theme.
- `og.svg` is 1200×630; `logo.svg` is 420×420; `square.svg` is 1024×1024.

## Validation

Regenerated PNGs are committed alongside the SVG change, and landing assets
are synchronized after `sync-assets.sh`.
