# 04 — Architecture

## System shape

```text
packages/landing/src/data/
        │ typed canonical template catalog
        ▼
OpenSlidesApp ─► search/filter/sort/favorites/deep links
        │
        ├─► SlidePreview ─► scaled HTML/CSS preview
        │
        └─► TemplateDetail
              │ local customization state
              ├─► personalizeTemplate ─► copy replacement
              ├─► resolveTheme ─► accent/font overrides
              └─► downloadTemplate
                    │ lazy dynamic import
                    ▼
              pptxgenjs in the browser
                    │
                    ▼
              editable .pptx download
```

## Package boundaries

| Package            | Responsibility                                                                           |
| ------------------ | ---------------------------------------------------------------------------------------- |
| `packages/landing` | Static site, template catalog, browser preview, personalization, export, tests, metadata |
| `assets`           | Canonical branding sources and generated public media                                    |
| `.github`          | CI/deployment automation and community/project metadata                                  |

There is no data-ingestion service, server package, database package, or
runtime API package. `packages/landing` is deliberately self-contained.

## Rendering architecture

Next.js App Router prerenders the static shell. Interactive islands are React
client components, but all data is bundled at build time. The same typed
`SlideSpec` model powers both the HTML preview and the PowerPoint renderer.

The HTML renderer uses ordinary React markup plus custom CSS. Slide internals
scale with container-query units (`cqw`), preserving a 16:9 presentation
proportional system at card, thumbnail, and full-preview sizes.

The catalog is split by responsibility: `templates.ts` owns the legacy visual
identities consolidated into Spectrum Core, `specialized-templates.ts` owns the
original specialist metadata and copy seeds, and `adaptive-templates.ts` owns
the additional specialist blueprints plus the deterministic 32×32 generation
program. Generation assigns every slide one unique `layoutId` in the 0–1,023
combinatorial layout space. `lib/layout.ts` is the shared decoder used by both
renderers.

The PowerPoint renderer translates the same slide specifications into absolute
13.333×7.5 inch PowerPoint coordinates. It creates editable text boxes and
shape primitives rather than embedding rasterized previews.

## State architecture

- Search, category, sort, favorites-only mode, selected template, active
  slide, and customization values are React state.
- Favorites persist in `localStorage` under `open-slides-favorites`.
- Theme preference persists in `localStorage` under `open-slides-theme`.
- Share state is represented in the URL as `?template=<id>`.
- No server session or remote synchronization exists.

## Export architecture

`downloadTemplate` dynamically imports `pptxgenjs`, personalizes the selected
template, resolves visual overrides, creates presentation metadata, renders
all slides, adds notes, and writes a compressed `.pptx` through the browser's
download mechanism.

The Google Slides action intentionally reuses the same local `.pptx` export
and separately opens Google Slides. Import remains a user-controlled step.
