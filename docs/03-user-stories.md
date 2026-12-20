# 03 — User Stories

- **As a founder**, I want a complete pitch narrative rather than a blank
  canvas. _Acceptance:_ the pitch template includes opening, agenda, problem,
  solution, proof, process, comparison, roadmap, team, customer voice, and a
  decisive closing ask.
- **As a time-constrained operator**, I want to evaluate a template quickly.
  _Acceptance:_ the detail modal exposes the full-size slide, every thumbnail,
  slide count, category, difficulty, and keyboard navigation before download.
- **As a presenter**, I want speaker guidance. _Acceptance:_ every catalog
  slide includes speaker notes and exported PowerPoint files contain notes for
  every generated slide.
- **As a brand owner**, I want the template to use our identity.
  _Acceptance:_ changing accent color, font personality, company, title,
  audience, or closing ask immediately updates the preview and is reflected in
  the generated export.
- **As a privacy-conscious user**, I want confidential copy to remain local.
  _Acceptance:_ no network request is required for customization or `.pptx`
  generation and no user content is sent to a server.
- **As a Google Slides user**, I want a realistic import path. _Acceptance:_
  the UI downloads a `.pptx`, opens Google Slides, and displays the three
  import steps without claiming automatic upload.
- **As a returning user**, I want quick access to preferred templates.
  _Acceptance:_ favorites persist in `localStorage` and the favorites filter
  isolates saved templates.
- **As a sharer**, I want to send a direct template link. _Acceptance:_ the
  share action copies a `?template=<id>` URL and loading that URL opens the
  template modal.
- **As a mobile user**, I want the library and controls to remain usable.
  _Acceptance:_ content fits the viewport without horizontal overflow and
  primary actions wrap rather than clipping.
- **As a social creator or marketer**, I want vertical source slides for
  Instagram/TikTok-style posts. _Acceptance:_ the library exposes a vertical
  9:16 filter, vertical templates use portrait previews, and export produces a
  portrait `.pptx` with 32 slides and speaker notes.
- **As a maintainer**, I want confidence that all slide types export.
  _Acceptance:_ unit tests execute the PowerPoint renderer for the complete
  catalog and coverage stays above the enforced threshold.
