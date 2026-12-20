# 01 — Requirements

## Functional requirements

- **FR-1** Render a library of 64 complete template systems: 32 wide 16:9
  presentation systems and 32 vertical 9:16 social systems.
- **FR-2** Provide exactly 32 editable slides per template, for 2,048 catalog
  slides total.
- **FR-3** Render scaled slide previews for the complete controlled slide-type
  set: cover, agenda, problem, solution, split, stats, process, timeline,
  comparison, quote, team, matrix, closing, poster, section, editorial,
  spotlight, dashboard, funnel, lanes, kanban, storyboard, gallery, radial,
  memo, schedule, checklist, framework, risk, resources, scorecard, and
  decision. Every template must use each semantic type exactly once.
- **FR-3a** Assign every slide in each format catalog a unique `layoutId`
  from 0 through 1,023. The wide and vertical catalogs each span the complete
  identity space independently. The adaptive HTML and PowerPoint renderers must
  decode that identity into arrangement, alignment, density, geometric emphasis,
  and sequence-orientation dimensions rather than recoloring one shared composition.
- **FR-3b** Render wide templates on a 16:9 canvas and vertical social
  templates on a 9:16 portrait canvas. Vertical composition must remain
  mobile-legible and must not simply rotate or crop the wide layout.
- **FR-4** Support search across template names, taglines, descriptions,
  categories, tone, use cases, and visual-identity variant names.
- **FR-5** Support format filtering (all, wide 16:9, vertical 9:16), category
  filtering, popularity/name/slide-count sorting, and an empty-result reset path.
- **FR-6** Allow users to save favorite templates in browser `localStorage`
  and filter to favorites.
- **FR-7** Open a detail modal showing the active slide, all thumbnails,
  slide-type inventory for all 32 slides, navigation controls, and template metadata.
- **FR-8** Support previous/next buttons, thumbnail selection, slide-type
  selection, Escape close, and ArrowLeft/ArrowRight slide navigation.
- **FR-9** Generate shareable `?template=<id>` links and restore the linked
  template when the application loads.
- **FR-10** Allow visual-identity, accent-color, and font-personality
  customization before export. Spectrum Core must expose all sixteen theme
  variants through the detail-modal theme switcher.
- **FR-11** Allow company/brand, presentation title/product, audience, and
  closing-ask copy overrides before export.
- **FR-12** Reflect customization immediately in the preview.
- **FR-13** Generate a valid editable `.pptx` locally in the browser with
  slide objects, visual motifs, footers, and speaker notes. Wide exports use
  13.333×7.5 inch geometry; vertical exports use 7.5×13.333 inch portrait
  geometry suitable for mobile-social source material.
- **FR-14** Lazy-load `pptxgenjs` only when export is requested.
- **FR-15** Provide a Google Slides path that downloads the `.pptx`, opens
  Google Slides in another tab, and explains the import steps.
- **FR-16** Provide static metadata routes and files: sitemap, robots,
  humans, llms, favicon, logo, and Open Graph artwork.
- **FR-17** CI must typecheck, lint, run coverage-enforced tests, build the
  static export, and deploy the Pages artifact on `master`.

## Non-functional requirements

- **NFR-1** The production site must be a static export; no runtime server,
  API route, database, account system, or serverless function is permitted.
- **NFR-2** User-entered customization copy must not leave the browser.
- **NFR-3** The first render must not depend on `pptxgenjs`; export code is
  dynamically imported.
- **NFR-4** The UI must remain responsive at mobile widths without horizontal
  page overflow.
- **NFR-5** Interactive controls must have accessible names or visible labels.
- **NFR-6** Slide text must use contrast-aware colors, including text drawn on
  accent shapes.
- **NFR-7** Coverage must remain at or above 80% for statements, branches,
  functions, and lines.
- **NFR-8** Dependencies must be lockfile-controlled; do not weaken supply
  chain or release-age controls to resolve build failures.
- **NFR-9** Visual assets must be generated from canonical SVG sources rather
  than edited as binary files.
- **NFR-10** Production asset paths must remain compatible with the
  `/open.slides` GitHub Pages base path.
