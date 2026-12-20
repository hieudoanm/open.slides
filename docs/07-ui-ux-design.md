# 07 — UI/UX Design

## Visual system

- Application themes are `open-slides-light` and `open-slides-dark`.
- Interface chrome uses Tailwind CSS utilities and daisyUI components.
- Typography is Inter through `next/font`.
- Iconography uses `react-icons/pi`.
- Template artwork uses each template's own theme rather than the application
  theme; the UI is a neutral browsing frame around diverse deck systems.
- Buttons use pill radii and strong visual hierarchy. Primary actions are
  browse, preview, customize, and download.
- The slide preview uses custom CSS because exact presentation typography and
  geometry scale with container-query units. Wide artwork uses a 16:9 canvas;
  vertical social artwork uses a centered 9:16 portrait canvas.

## Route structure

The application currently exposes one primary route:

- `/` — hero, value props, complete template library, workflow explanation,
  FAQ, and footer.

Metadata/support outputs include sitemap, robots, humans, llms, icons, and
Open Graph artwork.

## Home page hierarchy

1. Navigation with product mark, section links, theme toggle, and browse CTA.
2. Hero with outcome-oriented headline, concise local-export explanation,
   primary actions, catalog statistics, and featured slide preview.
3. Capability strip explaining `.pptx` export, Google Slides compatibility,
   speaker notes, editable objects, and no-upload operation.
4. Template library search, sort, favorites, format, and category controls,
   then cards.
5. Three-step workflow.
6. FAQ and footer.

## Template cards

Cards show a live cover preview, category, slide count, format badge, name,
tagline, preview action, and favorite toggle. Vertical covers are scaled as
centered portrait artwork inside a consistent card media frame so the catalog
grid remains scannable. Hover treatment may elevate the card but must not be
required to access the primary action.

## Template detail modal

The modal is the central workspace:

- header metadata, share, favorite, and close controls;
- export actions and Google Slides instructions;
- visual identity/theme-variant, accent, and typography controls;
- optional copy overrides;
- slide-type inventory;
- full-size active slide;
- previous/next controls;
- thumbnail grid.

The modal must remain scrollable on small screens. Keyboard support includes
Escape, ArrowLeft, and ArrowRight.

## Interaction feedback

- Search with no matches shows an explicit empty state and reset action.
- Favorite state is immediate and visible through warning/active styling.
- Copying a share link changes the label to copied feedback.
- PowerPoint buttons show generation state while asynchronous export is active.
- Google Slides instructions appear only after the Google export flow is used.
- Accent selection uses visible ring state; selected slide thumbnails use a
  primary border.

## Accessibility requirements

- Icon-only buttons require accessible names.
- The modal uses `role="dialog"`, `aria-modal`, and a labelled title.
- Thumbnail buttons expose slide number and title.
- Theme toggle exposes a persistent accessible label.
- Accent text color is selected using relative luminance rather than assuming
  white is always readable.
- Keyboard navigation must not trap focus inside hidden controls or require
  pointer-only operation.
