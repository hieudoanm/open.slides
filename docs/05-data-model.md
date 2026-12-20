# 05 — Data Model

Open Slides owns no server database. Its canonical data is the typed template
catalog committed under `packages/landing/src/data/`.

## Core catalog types

### `SlideTemplate`

| Field           | Purpose                                                              |
| --------------- | -------------------------------------------------------------------- |
| `id`            | Stable URL/export identifier used in `?template=<id>` and filenames  |
| `format`        | `wide` for 16:9 presentations or `vertical` for 9:16 social slides   |
| `name`          | Human-readable template system name                                  |
| `tagline`       | Short card-level positioning copy                                    |
| `description`   | Longer modal and export metadata description                         |
| `category`      | Controlled catalog category                                          |
| `useCases`      | Searchable practical applications                                    |
| `tone`          | Searchable tonal descriptor                                          |
| `difficulty`    | `Starter`, `Polished`, or `Advanced`                                 |
| `popularity`    | Deterministic popularity sort weight                                 |
| `featured`      | Optional hero-selection marker                                       |
| `theme`         | Default visual system used by HTML preview and PowerPoint export     |
| `themeVariants` | Optional switchable visual identities; Spectrum Core defines sixteen |
| `content`       | Replaceable narrative entities and reusable copy                     |
| `slides`        | Ordered `SlideSpec` sequence                                         |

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

### `ThemeVariant`

A `ThemeVariant` has a stable `id`, human-readable `name`, short `description`,
and complete `Theme`. Variants are visual identities only: selecting one must
not change slide order, copy, layout types, or export structure. Spectrum Core
currently exposes the sixteen legacy identities as variants.

### `SlideSpec`

Every slide has a controlled `type` and `title`. Optional structured content
includes:

- `layoutId`, the required geometric identity for generated catalog slides;
- `eyebrow`, `subtitle`, `quote`, `quoteBy`, `notes`, `visualLabel`, and
  legacy layout-specific variants such as `posterVariant`;
- `bullets` for concise narrative points;
- `stats` with value, label, and optional detail;
- `steps` with title and detail;
- `columns` for comparison, matrix, team, lanes, gallery, and radial cards.

Supported core types are `cover`, `agenda`, `problem`, `solution`, `split`,
`stats`, `process`, `timeline`, `comparison`, `quote`, `team`, `matrix`, and
`closing`. Structural and decision-system types are `poster`, `section`,
`editorial`, `spotlight`, `dashboard`, `funnel`, `lanes`, `kanban`,
`storyboard`, `gallery`, `radial`, `memo`, `schedule`, `checklist`,
`framework`, `risk`, `resources`, `scorecard`, and `decision`.

The generated catalog standard is stricter than reuse tolerance: each of the
64 templates contains exactly 32 slides and uses every one of the 32 semantic
types exactly once. Within the wide catalog and within the vertical catalog,
`layoutId` is unique across all 1,024 slides in that format. The two format
catalogs each span the complete ten-bit identity space independently. The
identity decodes as eight arrangement families × four alignments × four density
scales × four geometric emphasis treatments × two sequence orientations. A deterministic
invertible bit-mixing permutation distributes those combinations across
template and slide positions while preserving the complete 0–1,023 identity
space. HTML and PowerPoint must interpret the same decoder so a layout keeps
its arrangement family and dimensional treatment across both renderers, then
apply the correct wide or portrait canvas geometry.

Legacy poster covers additionally support seven structural variants: `card`,
`centered`, `cinematic`, `split`, `banner`, `mosaic`, and `stacked`. Those
variants remain compatibility behavior for non-generated slide specifications;
the adaptive catalog primarily expresses composition through `layoutId`.

### `DeckContent`

`DeckContent` contains reusable narrative entities: company, product,
audience, optional domain, problem, solution, differentiator, proof,
opportunity, and call to action. These values are embedded in the authored slide copy and become the
stable replacement keys for customization.

## Customization model

`TemplateCustomization` supports optional `themeId`, `accent`, `font`,
`displayFont`, `company`, `product`, `audience`, and `callToAction` values.

Personalization is deterministic:

1. Blank overrides are ignored.
2. Original catalog values are replaced throughout all textual slide fields.
3. Nested stats, steps, columns, notes, quotes, bullets, and visual labels are
   traversed.
4. Slide order, slide count, and slide types are preserved.
5. The effective theme first selects the requested `themeId` variant when the
   template defines variants, then applies accent and typography overrides.

## PowerPoint file model

Generated wide presentations use 13.333×7.5 inch geometry. Generated vertical
presentations use a custom 7.5×13.333 inch portrait geometry. Each slide includes:

- a background color;
- a motif built from editable shapes;
- type-specific editable text boxes and panels;
- footer brand text and slide number;
- speaker notes when present in the source specification;
- presentation metadata for author, company, subject, title, and fonts.

The generated file is a user download artifact. It is never stored by the
application.
