# 08 — Tech Stack

| Layer             | Technology                                           |
| ----------------- | ---------------------------------------------------- |
| Landing framework | Next.js 16 App Router, static export                 |
| UI runtime        | React 19                                             |
| Styling           | Tailwind CSS v4, daisyUI 5                           |
| Icons             | `react-icons/pi` (Phosphor)                          |
| Landing language  | TypeScript                                           |
| PowerPoint export | `pptxgenjs`, dynamically imported in the browser     |
| Unit testing      | Vitest, jsdom, React client/server rendering tests   |
| Coverage          | `@vitest/coverage-v8`                                |
| Browser smoke     | Playwright static-export screenshot script           |
| Workspace         | pnpm 12, Node 26, Turborepo                          |
| Formatting/hooks  | Prettier, lint-staged, Husky, commitlint             |
| CI/deployment     | GitHub Actions, GitHub Pages                         |
| Branding assets   | SVG sources, `rsvg-convert`, ImageMagick integration |

## Dependency policy

- Keep the application local-first and static; do not add a backend, database,
  authentication system, or server state library for the current feature set.
- Do not add analytics, telemetry, tracking pixels, remote recommendation
  services, or upload APIs.
- Do not add a presentation-generation server; browser-local generation is a
  product requirement.
- Pin dependency versions through `pnpm-lock.yaml` and prefer mature releases
  when adding dependencies.
- Template data is authored source data, not generated user content.
- Visual assets must be traceable to canonical SVG files in `assets/`.

## Runtime policy

Development uses no base path. Production uses `/open.slides` for `basePath`
and `assetPrefix`. Static export mode must remain enabled in
`packages/landing/next.config.ts`.
