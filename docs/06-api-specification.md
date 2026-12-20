# 06 — API Specification

Open Slides owns no server API. Its contracts are internal TypeScript module
interfaces, browser storage keys, shareable URLs, static files, and external
application compatibility expectations.

## Internal module contracts

### `data/templates.ts`

Exports:

- `wideTemplates: SlideTemplate[]` — ordered wide 16:9 catalog;
- `verticalTemplates: SlideTemplate[]` — ordered vertical 9:16 social catalog;
- `templates: SlideTemplate[]` — combined ordered canonical catalog;
- `categories` — controlled filter categories;
- `accentSwatches` — permitted quick accent choices;
- `fontChoices` — labeled font-personality options.

Catalog invariants are tested: 64 unique template IDs split into 32 wide and
32 vertical systems, exactly 32 slides per template, 2,048 total slides,
complete coverage of all 32 semantic slide types in every template, unique
`layoutId` values spanning 0–1,023 independently within each format catalog,
non-empty slide titles, speaker notes, correct format markers, and valid accent colors.

### `lib/customize.ts`

Exports:

- `hasContentCustomization(customization)` — determines whether at least one
  nonblank copy override exists;
- `personalizeTemplate(template, customization)` — returns either the original
  object when no replacement is needed or a structurally equivalent template
  with copy replaced.

The function must not mutate the source template.

### `lib/layout.ts`

Exports the controlled adaptive-arrangement names and
`decodeAdaptiveLayout(layoutId)`. The decoder normalizes identities into the
0–1,023 range and returns arrangement, alignment, density, geometric emphasis,
and sequence-orientation dimensions. HTML and PowerPoint renderers must use this
shared decoder rather than independently reinterpreting layout IDs.

### `lib/pptx.ts`

Exports:

- `resolveTheme(template, customization)` — selects a matching `themeVariants`
  entry when `themeId` is supplied, then merges accent and typography overrides
  with the source theme;
- `downloadTemplate(template, customization)` — lazy-loads `pptxgenjs`,
  selects wide 16:9 or custom vertical 9:16 page geometry from
  `template.format`, renders every slide, and writes
  `<template-id>-open-slides.pptx`.

PowerPoint colors passed to `pptxgenjs` must be uppercase hexadecimal strings
without the leading `#`.

### `lib/paths.ts`

Exports `BASE`, the raw asset prefix needed for production GitHub Pages paths.
It is `/open.slides` in production and an empty string in development.

## Browser storage contracts

| Key                     | Values                                 | Scope                  |
| ----------------------- | -------------------------------------- | ---------------------- |
| `open-slides-favorites` | JSON array of template IDs             | Browser `localStorage` |
| `open-slides-theme`     | `open-slides-light`/`open-slides-dark` | Browser `localStorage` |

Malformed favorite data must fail closed to an empty set. Theme persistence
failure must not prevent in-session theme switching.

## URL contract

Template share links use:

```text
/?template=<template-id>
```

Opening a URL with a valid ID must select that template after hydration.
Closing the modal removes the query while preserving the path/hash.

## Static file contracts

The production export must include:

- `/` and `/sitemap.xml` application routes;
- `favicon.svg` and multi-size `favicon.ico`;
- `logo.svg` and `logo.png`;
- `og.svg` and `og.png`;
- `robots.txt`, `humans.txt`, and `llms.txt`.

Production references must account for the `/open.slides` base path where they
are not automatically rewritten by Next.js.

## External compatibility contract

The generated `.pptx` must open in PowerPoint-compatible applications,
including Microsoft PowerPoint, Keynote, LibreOffice, and Google Slides import.
Compatibility means editable text/shape content and speaker notes; it does not
guarantee pixel-identical rendering with the HTML preview.
