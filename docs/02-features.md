# 02 — Features

| Feature                   | Component                                                                                                        | Description                                                                                                                    |
| ------------------------- | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| Template library          | `components/OpenSlidesApp.tsx`                                                                                   | Complete catalog grid, format/category filters, search, sorting, and favorites                                                 |
| Hero preview              | `components/OpenSlidesApp.tsx`                                                                                   | Featured cover preview and catalog-level value proposition                                                                     |
| Template detail modal     | `components/TemplateDetail.tsx`                                                                                  | Full-size preview, thumbnails, export, sharing, and customization controls                                                     |
| Slide renderer            | `components/SlidePreview.tsx`, `lib/layout.ts`                                                                   | Container-query scaled HTML rendering of semantic slide types, visual motifs, wide 16:9 and vertical 9:16 adaptive layouts     |
| Template catalog          | `data/templates.ts`, `data/specialized-templates.ts`, `data/adaptive-templates.ts`, `data/vertical-templates.ts` | Canonical themes, wide and vertical specialist narrative metadata, deterministic 32×32 slide generation, categories, and fonts |
| Copy personalization      | `lib/customize.ts`                                                                                               | Placeholder replacement across titles, bullets, stats, steps, columns, notes                                                   |
| PowerPoint generation     | `lib/pptx.ts`                                                                                                    | Editable wide and portrait `.pptx` shapes, text, footers, notes, motifs, and metadata                                          |
| Visual identity controls  | `components/TemplateDetail.tsx`                                                                                  | Spectrum Core theme-variant switching plus accent and typography overrides                                                     |
| Application theme         | `components/molecules/ThemeToggle.tsx`                                                                           | Light/dark daisyUI theme selection persisted locally                                                                           |
| Metadata and discovery    | `layout.tsx`, `sitemap.ts`, `public/`                                                                            | Open Graph, JSON-LD, favicon, robots, humans, llms, and sitemap output                                                         |
| Branding pipeline         | `assets/`                                                                                                        | Canonical SVG sources, generated PNG/ICO outputs, and public synchronization                                                   |
| Static screenshot capture | `e2e/screenshots.mjs`                                                                                            | Production-base-path Playwright smoke screenshot                                                                               |
| Unit/coverage gate        | `vitest.config.mts`, `src/**/*.test.*`                                                                           | Coverage-enforced component, interaction, route, and PowerPoint tests                                                          |
| Continuous deployment     | `.github/workflows/ci.yaml`                                                                                      | Typecheck, lint, test, build, artifact upload, and GitHub Pages deployment                                                     |

## Feature boundaries

- Google Slides support is an import workflow, not direct Google API
  integration.
- Generated decks are editable starting points, not pixel-perfect clones of
  every HTML preview detail.
- Favorites and theme choices are browser-local conveniences, not synchronized
  user accounts.
- Template customization is deterministic placeholder replacement, not AI
  rewriting or content generation.
- Template screenshots are static artifacts for documentation and inspection;
  interactive slide previews remain the primary browsing interface.
- Vertical templates are editable 9:16 source systems for social publishing;
  the product does not post directly to Instagram, TikTok, or another social network.
