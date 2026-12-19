# 05 — Data Model

Open Slides owns no server database. Its canonical data is the typed template
catalog committed at `packages/landing/src/data/templates.ts`.

## Core catalog types

### `SlideTemplate`

| Field         | Purpose                                                             |
| ------------- | ------------------------------------------------------------------- |
| `id`          | Stable URL/export identifier used in `?template=<id>` and filenames |
| `name`        | Human-readable template system name                                 |
| `tagline`     | Short card-level positioning copy                                   |
| `description` | Longer modal and export metadata description                        |
| `category`    | Controlled catalog category                                         |
| `useCases`    | Searchable practical applications                                   |
| `tone`        | Searchable tonal descriptor                                         |
| `difficulty`  | `Starter`, `Polished`, or `Advanced`                                |
| `popularity`  | Deterministic popularity sort weight                                |
| `featured`    | Optional hero-selection marker                                      |
| `theme`       | Visual system used by HTML preview and PowerPoint export            |
| `content`     | Replaceable narrative entities and reusable copy                    |
| `slides`      | Ordered `SlideSpec` sequence                                        |

### `Theme`

| Field         | Purpose                                        |
| ------------- | ---------------------------------------------- |
| `background`  | Slide canvas color                             |
| `surface`     | Primary card/panel color                       |
| `surfaceAlt`  | Secondary panel/line color                     |
| `ink`         | Primary text color                             |
| `muted`       | Secondary text color                           |
| `accent`      | Main brand/action color                        |
| `accent2`     | Supporting accent color                        |
| `font`        | Body font stack                                |
| `displayFont` | Heading font stack                             |
| `motif`       | Controlled decorative system                   |
| `dark`        | Whether the slide system is fundamentally dark |

Supported motifs are `orbs`, `grid`, `waves`, `mono`, `editorial`, `neon`,
`paper`, and `blueprint`. PowerPoint export must implement each motif using
editable shapes.

### `SlideSpec`

Every slide has a controlled `type` and `title`. Optional structured content
includes:

- `eyebrow`, `subtitle`, `quote`, `quoteBy`, `notes`, and `visualLabel`;
- `bullets` for concise narrative points;
- `stats` with value, label, and optional detail;
- `steps` with title and detail;
- `columns` for comparison, matrix, and team cards.

Supported types are `cover`, `agenda`, `problem`, `solution`, `split`,
`stats`, `process`, `timeline`, `comparison`, `quote`, `team`, `matrix`, and
`closing`.

### `DeckContent`

`DeckContent` contains reusable narrative entities: company, product,
audience, problem, solution, differentiator, proof, opportunity, and call to
action. These values are embedded in the authored slide copy and become the
stable replacement keys for customization.

## Customization model

`TemplateCustomization` supports optional `accent`, `font`, `displayFont`,
`company`, `product`, `audience`, and `callToAction` values.

Personalization is deterministic:

1. Blank overrides are ignored.
2. Original catalog values are replaced throughout all textual slide fields.
3. Nested stats, steps, columns, notes, quotes, bullets, and visual labels are
   traversed.
4. Slide order, slide count, and slide types are preserved.
5. The effective theme independently applies accent and typography overrides.

## PowerPoint file model

Generated presentations use wide 13.333×7.5 inch geometry. Each slide includes:

- a background color;
- a motif built from editable shapes;
- type-specific editable text boxes and panels;
- footer brand text and slide number;
- speaker notes when present in the source specification;
- presentation metadata for author, company, subject, title, and fonts.

The generated file is a user download artifact. It is never stored by the
application.
