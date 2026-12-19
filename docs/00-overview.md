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
  - `packages/landing/src/data/templates.ts` — canonical template catalog;
  - `packages/landing/src/lib/pptx.ts` — browser-local PowerPoint renderer;
  - `assets/` — canonical brand media and synchronization scripts;
  - `docs/` — normative product and engineering specification.
- **Scope boundary:** static template browsing and local export. No accounts,
  cloud collaboration, upload storage, AI copywriting, live Google Slides API
  integration, template marketplace, or server-side rendering service.

## Current catalog shape

The catalog contains 16 template systems and 176 slides. Every template has 11
slides, a complete visual theme, reusable content placeholders, speaker notes,
and a narrative arc covering opening, context, recommendation, proof,
execution, ownership, customer voice, and next step.

Template categories currently include pitch, business, keynote, product,
marketing, update, education, proposal, roadmap, portfolio, reporting, webinar,
creative, event, finance, and nonprofit use cases.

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
