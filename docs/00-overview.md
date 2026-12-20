# 00 — Overview

Product vision and scope for Open Slides.

- **What it is:** a static library of ready-to-use presentation template
  systems for PowerPoint and Google Slides. Templates are previewed in the
  browser, customized locally, and exported as editable `.pptx` files.
- **Why it exists:** most presentation templates provide attractive empty
  slides but leave the user to invent the narrative. Open Slides pairs visual
  systems with complete presentation copy, speaker notes, section ordering,
  and practical calls to action.
- **Primary users:**
  - founders and operators preparing pitches, reviews, proposals, and updates;
  - product, marketing, education, finance, nonprofit, and event teams that
    need a strong starting structure quickly;
  - users who want PowerPoint compatibility without installing generation
    software or uploading confidential content.
- **Surfaces:**
  - `packages/landing` — static Next.js application deployed to GitHub Pages;
  - `packages/landing/src/data/` — canonical core themes and specialized
    template catalog modules;
  - `packages/landing/src/lib/pptx.ts` — browser-local PowerPoint renderer;
  - `assets/` — canonical brand media and synchronization scripts;
  - `docs/` — normative product and engineering specification.
- **Scope boundary:** static template browsing and local export. No accounts,
  cloud collaboration, upload storage, AI copywriting, live Google Slides API
  integration, template marketplace, or server-side rendering service.

## Current catalog shape

The catalog contains 32 template systems and 1,024 slides. Every template has
32 slides, a complete visual theme, reusable content placeholders, speaker
notes, and a narrative arc covering opening, context, recommendation, proof,
execution, ownership, audience voice, and next step.

`Spectrum Core` is the consolidated universal narrative system. It preserves
the original color-variant decks as sixteen switchable visual identities rather
than pretending those recolors are separate templates. The other 31 systems
are semantically distinct specialist decks spanning operating reviews,
workshops, product, investors, training, events, campaigns, portfolios,
nonprofit missions, sales pursuits, customer success, research, crisis
response, hiring, onboarding, partnerships, product requirements, design,
engineering, security, budget scenarios, board strategy, market entry,
editorial operations, community activation, pricing, data quality, AI
adoption, sustainability, and mobile app launches.

Slides are rendered through an adaptive layout engine. Each slide carries a
unique `layoutId` from 0 through 1,023. The identity decodes into one of eight
arrangement families plus independent alignment, density, geometric emphasis,
and sequence-orientation dimensions, producing 1,024 distinct geometric layouts.
Each template also uses all 32 controlled semantic slide types exactly once,
so slide type communicates narrative purpose while `layoutId` controls visual
composition.

## Product principles

1. **Narrative completeness** — a template must be usable as a presentation
   structure before visual customization begins.
2. **Local-first privacy** — customization and export happen on the user's
   device.
3. **PowerPoint fidelity** — generated files contain editable PowerPoint
   objects and speaker notes, not screenshots.
4. **Google Slides compatibility** — the UI explains the import flow while
   avoiding false claims of direct Google API integration.
5. **Static reliability** — the deployed site must work without a backend or
   upstream network service.
6. **Responsive access** — browsing, previewing, customization, and export
   controls must remain usable on mobile and desktop.
