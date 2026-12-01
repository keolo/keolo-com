---
id: "tasks:2026-11-30-change-from-the-mocha-to-macchiato-color-scheme"
title: "Tasks: Migrate Site Color Scheme from Catppuccin Mocha to Catppuccin Macchiato"
status: "draft"
tier: "micro"
created: "2026-11-30"
owner: "keolo"
parent: "none"
related:
  - "spec:2026-11-30-change-from-the-mocha-to-macchiato-color-scheme"
---

# Execution Tasks: Migrate Site Color Scheme from Catppuccin Mocha to Catppuccin Macchiato

## Task T1: Migrate Core Theme Tokens (`--color-ctp-*`), Shiki, SEO Meta & Brand SVG to Macchiato
- status: PENDING
- blocked_by: []
- blocks: [T2, T3, T4]
- **Spec Scenarios**: Scenario 1, Scenario 3, Scenario 4
- **Description**:
  Refactor `src/styles/global.css` to replace all 26 `--color-mocha-*` `@theme` custom properties with flavor-agnostic `--color-ctp-*` tokens set to official Catppuccin Macchiato hex values (`--color-ctp-crust: #181926`, `--color-ctp-mantle: #1e2030`, `--color-ctp-base: #24273a`, `--color-ctp-surface0: #363a4f`, `--color-ctp-text: #cad3f5`, and all 14 Macchiato accents). Update `--tw-prose-invert-*`, `html`, `hr`, `::selection`, `::highlight(keolo-hl-*)`, and `.mermaid-diagram` Pele CSS variables (`--pele-*` and timeline overrides) to reference `--color-ctp-*`. Update `astro.config.mjs` to set `markdown.shikiConfig.theme = 'catppuccin-macchiato'`, update `src/components/SEOHead.astro` to emit `<meta name="theme-color" content="#24273a" />`, and update `public/k-mark.svg` fill from `#cdd6f4` to `#cad3f5`.
### Acceptance Criteria
  - [x] `src/styles/global.css` defines all 26 official Catppuccin Macchiato colors under `--color-ctp-*` with zero `--color-mocha-*` references remaining.
  - [x] `.mermaid-diagram` and `::highlight(keolo-hl-*)` rules in `src/styles/global.css` reference `--color-ctp-*` tokens.
  - [x] `astro.config.mjs` configures Shiki with `theme: 'catppuccin-macchiato'`.
  - [x] `src/components/SEOHead.astro` emits `<meta name="theme-color" content="#24273a" />`.
  - [x] `public/k-mark.svg` uses `fill="#cad3f5"`.

```yaml
status: COMPLETED
```
## Task T2: Migrate Layouts, Pages, UI Components, Hero ASCII Canvas & Text Highlighter to `--color-ctp-*` & Macchiato
- status: PENDING
- blocked_by: [T1]
- blocks: [T4]
- **Spec Scenarios**: Scenario 1, Scenario 2, Scenario 4
- **Description**:
  Replace all `*-mocha-*` Tailwind utility classes with `*-ctp-*` across `src/layouts/BaseLayout.astro`, `src/layouts/PostLayout.astro`, `src/layouts/ProjectLayout.astro`, `src/pages/index.astro`, `src/pages/about.astro`, `src/pages/posts/index.astro`, `src/pages/projects/index.astro`, `src/components/Header.astro`, `src/components/Footer.astro`, `src/components/SeriesNav.astro`, `src/components/Carousel.astro`, `src/components/TestimonialCarousel.astro`, `src/components/DecipherText.astro`, and `src/components/TextHighlighter.astro`. Update `src/components/HeroAsciiBackground.astro` to use Macchiato `Mantle` (`#1e2030`) for `CONFIG.bgColor`, Macchiato `Surface 0` (`[54, 58, 79]`) for `BG_TEXT_BASE`, Macchiato `Rosewater` (`[244, 219, 214]`) for `WHITE_HIGHLIGHT`, and the 11 Catppuccin Macchiato RGB accent tuples for `PALETTE`. Update `DEFAULT_HIGHLIGHT_COLORS` in `src/lib/text-highlighter.ts` to Macchiato pastel hex values (`#eed49f`, `#a6da95`, `#7dc4e4`, `#f5bde6`, `#c6a0f6`).
### Acceptance Criteria
  - [x] Zero `mocha` class names, CSS variables, or Mocha hex/RGB literals remain in `src/layouts/`, `src/pages/`, `src/components/`, or `src/lib/text-highlighter.ts`.
  - [x] `HeroAsciiBackground.astro` renders all 6 animation modes and `prefers-reduced-motion: reduce` using Macchiato Mantle, Surface 0, Rosewater, and pastel accent RGB values.
  - [x] `src/lib/text-highlighter.ts` defines all 5 `DEFAULT_HIGHLIGHT_COLORS` swatches with exact Catppuccin Macchiato hex codes.

```yaml
status: COMPLETED
```
## Task T3: Update Inline Pele Diagram Styles in Content & Banner Generation Script to Macchiato
- status: PENDING
- blocked_by: [T1]
- blocks: [T4]
- **Spec Scenarios**: Scenario 3, Scenario 5
- **Description**:
  Replace all hardcoded Catppuccin Mocha hex literals in Mermaid `style` directives with their Catppuccin Macchiato equivalents across the 8 content files (`src/content/pages/about.mdx`, `src/content/posts/ai-harness-vs-guardrails.md`, `src/content/posts/planned-vs-unplanned-work-in-agentic-development.md`, `src/content/posts/spec-driven-development.md`, `src/content/projects/evolve.md`, `src/content/projects/global-peace-yes.md`, `src/content/projects/joyo.md`, `src/content/projects/riiu.md`). Update `scripts/generate-banners.mjs` to use the Catppuccin Macchiato spectral RGB palette, `Mantle` (`#1e2030`) background, `Text` (`#cad3f5`), `Yellow` (`#eed49f`), and `Green` (`#a6da95`). Leave existing cover images under `public/images/covers/` untouched.
### Acceptance Criteria
  - [x] All 8 content files use Catppuccin Macchiato hex values in every Mermaid `style` directive with zero Mocha hex literals remaining in `src/content/`.
  - [x] `scripts/generate-banners.mjs` uses Catppuccin Macchiato RGB/hex values and updated comments.
  - [x] Existing cover images in `public/images/covers/` remain unmodified.

```yaml
status: COMPLETED
```
## Task T4: Update Automated Tests & Verify Full Build and Mocha Removal
- status: PENDING
- blocked_by: [T1, T2, T3]
- blocks: []
- **Spec Scenarios**: Scenario 1, Scenario 3, Scenario 5
- **Description**:
  Update `src/lib/__tests__/pele-diagrams.test.ts` to assert `--pele-bg: var(--color-ctp-mantle)` and update `src/lib/__tests__/site-build.test.ts` to assert `*-ctp-*` utility classes (`text-ctp-blue`, `text-ctp-teal`, `text-ctp-mauve`, `text-ctp-peach`, `border-ctp-surface0`, `text-ctp-overlay1`), `--color-ctp-surface0` HR styling, and Macchiato `<meta name="theme-color" content="#24273a" />`. Run `pnpm build` and `pnpm test`, and verify via grep that zero `mocha` references or Mocha-only hex values remain in `src/`, `astro.config.mjs`, `public/k-mark.svg`, and `scripts/generate-banners.mjs`.
### Acceptance Criteria
  - [x] `src/lib/__tests__/pele-diagrams.test.ts` and `src/lib/__tests__/site-build.test.ts` assert `--color-ctp-*` / `*-ctp-*` tokens and Macchiato theme metadata.
  - [x] `pnpm build` succeeds cleanly with zero errors.
  - [x] `pnpm test` passes 100% of unit and production-dist verification tests.
  - [x] Grep audit confirms zero leftover `mocha` tokens/classes or Mocha hex codes in `src/`, `astro.config.mjs`, `public/k-mark.svg`, and `scripts/generate-banners.mjs`.

```yaml
status: COMPLETED
```
