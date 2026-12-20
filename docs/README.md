# Open Slides — Product Specification

Product strategy · Functional requirements · Architecture · Template model ·
Delivery and operations

> This directory is the normative product and engineering specification for
> Open Slides. The root [`README.md`](../README.md) is the quick-start entry
> point; when implementation detail conflicts, the numbered documents here
> govern.

## Normative documents

| #   | Document                                                 | Governs                                                            |
| --- | -------------------------------------------------------- | ------------------------------------------------------------------ |
| 00  | [`00-overview.md`](00-overview.md)                       | Product vision, users, scope, and principles                       |
| 01  | [`01-requirements.md`](01-requirements.md)               | Functional and non-functional requirements                         |
| 02  | [`02-features.md`](02-features.md)                       | User-visible behaviour and feature ownership                       |
| 03  | [`03-user-stories.md`](03-user-stories.md)               | User goals and acceptance scenarios                                |
| 04  | [`04-architecture.md`](04-architecture.md)               | Package boundaries, rendering flow, and export architecture        |
| 05  | [`05-data-model.md`](05-data-model.md)                   | Template, theme, slide, customization, and export data contracts   |
| 06  | [`06-api-specification.md`](06-api-specification.md)     | Internal module contracts and external application compatibility   |
| 07  | [`07-ui-ux-design.md`](07-ui-ux-design.md)               | Routes, interaction patterns, accessibility, and visual system     |
| 08  | [`08-tech-stack.md`](08-tech-stack.md)                   | Allowed technologies and dependency policy                         |
| 09  | [`09-testing-strategy.md`](09-testing-strategy.md)       | Test layers, coverage policy, smoke tests, and acceptance criteria |
| 10  | [`10-implementation-plan.md`](10-implementation-plan.md) | Delivered phases and controlled future work                        |
| 11  | [`11-deployment.md`](11-deployment.md)                   | CI, GitHub Pages, asset refresh, and rollback                      |
| 12  | [`12-operations.md`](12-operations.md)                   | Operating procedures, failure handling, privacy, and upkeep        |

## Product vision

Open Slides turns the blank presentation problem into a library of complete,
opinionated wide deck and vertical social-slide systems. A visitor can preview
the full narrative, adapt the copy and visual identity, and export an editable
PowerPoint file without an account, upload, server, or external generation service.

The product is deliberately local-first: templates are committed source data,
customization happens in memory in the browser, favorites remain in
`localStorage`, and `pptxgenjs` generates the `.pptx` artifact on the user's
device.

## Product principles

1. **Complete systems before blank slides** — every template includes a
   coherent narrative arc rather than isolated decorative layouts.
2. **Local generation by default** — user copy never leaves the browser for
   rendering or export.
3. **Editable output** — generated decks use PowerPoint text boxes, shapes,
   speaker notes, and theme colors rather than flattened slide images.
4. **Preview before commitment** — users can inspect every slide and thumbnail
   before downloading.
5. **Static operation** — the public site is a static export with no runtime
   backend or API dependency.
6. **Practical reuse** — copy, structure, speaker notes, and export affordances
   optimize for real work rather than demo-only visual polish.
