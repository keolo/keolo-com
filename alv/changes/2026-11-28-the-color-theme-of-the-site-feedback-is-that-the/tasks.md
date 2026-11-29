---
id: "tasks:2026-11-28-the-color-theme-of-the-site-feedback-is-that-the"
title: "Tasks: Catppuccin Mocha Color Theme, Visual Assets & Design System"
status: "draft"
tier: "standard"
created: "2026-11-28"
owner: "keolo"
parent: "none"
related:
  - "proposal:2026-11-28-the-color-theme-of-the-site-feedback-is-that-the"
  - "spec:2026-11-28-the-color-theme-of-the-site-feedback-is-that-the"
  - "design:2026-11-28-the-color-theme-of-the-site-feedback-is-that-the"
---

# Execution Tasks: Catppuccin Mocha Color Theme, Visual Assets & Design System

## Task T1: Define Catppuccin Mocha Tokens, Prose Styling & Shiki Theme
- status: PENDING
- blocked_by: []
- blocks: [T2, T3, T4, T5, T7]
- **Spec Scenarios**: Scenario 1, Scenario 5
- **Description**:
  Update `src/styles/global.css` to replace the `--color-graphite-*` scale with the official Catppuccin Mocha `@theme` palette (`crust`, `mantle`, `base`, `surface0–2`, `overlay0–2`, `subtext0–1`, `text`, and all 14 accents), define the distinctive Google Fonts typography stack (`--font-display: 'Fraunces'`, `--font-sans: 'Atkinson Hyperlegible Next'`, `--font-mono: 'Spline Sans Mono'`) with `Fraunces` soft-serif headings (`font-variation-settings: 'SOFT' 40, 'WONK' 0`), set `color-scheme: dark` and `Base`/`Text` defaults on `html`, configure Mocha `--tw-prose-invert-*` typography variables, update `.mermaid-diagram` container styling to `Mantle`/`Surface 1`, and update `::highlight(keolo-hl-*)` rules to Mocha pastel backgrounds with `Crust` (`#11111b`) foreground text. Update `astro.config.mjs` to set `markdown.shikiConfig.theme = 'catppuccin-mocha'`, update `src/components/SEOHead.astro` to load the Google Fonts stylesheet (`Fraunces`, `Atkinson Hyperlegible Next`, `Spline Sans Mono`) with preconnect hints and emit `<meta name="theme-color" content="#1e1e2e" />`, and update `public/k-mark.svg` fill from `#000000` to `#cdd6f4`.
### Acceptance Criteria
  - [x] `src/styles/global.css` defines all 26 official Catppuccin Mocha `@theme` tokens, the `Fraunces` / `Atkinson Hyperlegible Next` / `Spline Sans Mono` font tokens, and removes `#09090b` / stark black defaults.
  - [x] `src/styles/global.css` styles `.prose`, `.mermaid-diagram`, and `::highlight(keolo-hl-*)` with WCAG AA/AAA Mocha contrast.
  - [x] `astro.config.mjs` uses `catppuccin-mocha` for Shiki syntax highlighting.
  - [x] `src/components/SEOHead.astro` loads Google Fonts (`Fraunces`, `Atkinson Hyperlegible Next`, `Spline Sans Mono`) and emits `<meta name="theme-color" content="#1e1e2e" />`.
  - [x] `public/k-mark.svg` uses `#cdd6f4` instead of `#000000`.

```yaml
status: COMPLETED
```
## Task T2: Migrate Layouts, Pages & UI Components to Catppuccin Mocha
- status: PENDING
- blocked_by: [T1]
- blocks: [T7]
- **Spec Scenarios**: Scenario 1, Scenario 5
- **Description**:
  Replace all `graphite-*`, `bg-white`, `prose-zinc`, and stark-black classes across `src/layouts/BaseLayout.astro`, `src/layouts/PostLayout.astro`, `src/layouts/ProjectLayout.astro`, `src/components/Header.astro`, `src/components/Footer.astro`, `src/components/SeriesNav.astro`, `src/components/Carousel.astro`, `src/components/TextHighlighter.astro`, `src/lib/text-highlighter.ts`, `src/pages/index.astro`, `src/pages/about.astro`, `src/pages/posts/index.astro`, and `src/pages/projects/index.astro` with Catppuccin Mocha tokens (`bg-mocha-base`, `bg-mocha-mantle`, `bg-mocha-surface0`, `border-mocha-surface1`, `text-mocha-text`, `text-mocha-subtext1`, `bg-mocha-lavender text-mocha-crust`, `prose-invert`, etc.). Update `DEFAULT_HIGHLIGHT_COLORS` in `src/lib/text-highlighter.ts` to Mocha pastel tokens.
### Acceptance Criteria
  - [x] Zero `graphite-*` or `#09090b` references remain in `src/layouts/`, `src/components/`, `src/pages/`, or `src/lib/text-highlighter.ts`.
  - [x] All primary CTAs, navigation pills, cards, badges, carousels, and the floating text-highlighter toolbar use Catppuccin Mocha tokens with ≥ 4.5:1 contrast and visible `focus-visible` outlines.
  - [x] Homepage hero uses `bg-mocha-mantle` with soft Lavender/Mauve ambient glow instead of `bg-graphite-950`.

```yaml
status: COMPLETED
```
## Task T3: Re-Theme Hero ASCII Background Animation to Catppuccin Mocha
- status: PENDING
- blocked_by: [T1]
- blocks: [T7]
- **Spec Scenarios**: Scenario 2
- **Description**:
  Update `src/components/HeroAsciiBackground.astro` so `CONFIG.bgColor` is `'#181825'` (Mocha Mantle), `BG_TEXT_BASE` is `[49, 50, 68]` (Mocha Surface 0), `WHITE_HIGHLIGHT` is `[245, 224, 220]` (Mocha Rosewater), and `PALETTE` contains the 11 Catppuccin Mocha pastel accent RGB tuples (`Red`, `Peach`, `Yellow`, `Green`, `Teal`, `Sky`, `Sapphire`, `Blue`, `Lavender`, `Mauve`, `Pink`). Ensure all 6 modes (`rain`, `life`, `contours`, `orchestrator`, `agents`, `lattice`) and `prefers-reduced-motion: reduce` render cleanly on Mocha Mantle.
### Acceptance Criteria
  - [x] `HeroAsciiBackground.astro` contains zero `#09090b` or legacy neon RGB palette values.
  - [x] All 6 animation modes render on `#181825` with Catppuccin Mocha pastel colors and `#313244` standby glyphs.
  - [x] `prefers-reduced-motion: reduce` continues to render a static Mocha ASCII field without animation frames.

```yaml
status: COMPLETED
```
## Task T4: Configure Build-Time Mermaid v13 Mocha Theme
- status: PENDING
- blocked_by: [T1]
- blocks: [T5, T7]
- **Spec Scenarios**: Scenario 3
- **Description**:
  Update `src/lib/mermaid-v13.ts` to define and export `MOCHA_MERMAID_THEME` (`theme: 'base'` with Catppuccin Mocha `themeVariables`) and initialize Mermaid with it before `mermaid.render()`. Include the theme signature in the SVG cache hash so renders stay deterministic and cached cleanly.
### Acceptance Criteria
  - [x] `src/lib/mermaid-v13.ts` initializes Mermaid with Catppuccin Mocha `themeVariables` (`darkMode: true`, `primaryColor: '#313244'`, `primaryTextColor: '#cdd6f4'`, `primaryBorderColor: '#89b4fa'`, `lineColor: '#9399b2'`, `clusterBkg: '#1e1e2e'`).
  - [x] All Mermaid diagrams render at build time to inline `<svg>` with zero client-side scripts.

```yaml
status: COMPLETED
```
## Task T5: Migrate Hardcoded Inline Mermaid Styles Across Content Files
- status: PENDING
- blocked_by: [T4]
- blocks: [T7]
- **Spec Scenarios**: Scenario 3
- **Description**:
  Update all legacy light-mode inline `style <node> fill:#...` declarations across `src/content/posts/planned-vs-unplanned-work-in-agentic-development.md`, `src/content/posts/ai-harness-vs-guardrails.md`, `src/content/projects/riiu.md`, `src/content/projects/joyo.md`, `src/content/projects/global-peace-yes.md`, and `src/content/pages/about.md` to use Catppuccin Mocha dark-tinted semantic fills, Mocha pastel strokes, and explicit high-contrast text colors (`color:#cdd6f4` on dark fills, `color:#11111b` on solid bright fills).
### Acceptance Criteria
  - [x] Zero legacy light-mode node fills (`#ffffff`, `#f8fafc`, `#ffebee`, `#ffcdd2`, `#fff9c4`, `#bbdefb`, `#e1f5fe`, `#e8f5e9`, `#fff3e0`, `#f0fdf4`, `#fef2f2`) remain in Mermaid blocks across `src/content/`.
  - [x] All 21 Mermaid diagrams compile cleanly during `astro build` with readable Mocha-themed labels and borders.

```yaml
status: COMPLETED
```
## Task T6: Refresh Illustrated Cover Images in Catppuccin Mocha Palette
- status: PENDING
- blocked_by: []
- blocks: [T7]
- **Spec Scenarios**: Scenario 4
- **Description**:
  Regenerate the 6 illustrated cover PNGs in `public/images/covers/` (`ehr.png`, `composition.png`, `evolve.png`, `riiu.png`, `joyo.png`, `global-peace-yes.png`) in a cohesive Catppuccin Mocha editorial style (`#1e1e2e` / `#181825` warm dark backgrounds with Mocha pastel accents, zero harsh black), preserving exact filenames and aspect ratios. Keep `public/images/covers/profile.jpg` untouched.
### Acceptance Criteria
  - [ ] All 6 illustrated PNGs in `public/images/covers/` are updated to Catppuccin Mocha visuals with valid PNG headers and matching aspect ratios.
  - [ ] `public/images/covers/profile.jpg` remains unmodified.
  - [ ] All cover image references in `src/content/` resolve cleanly with zero broken links.

```yaml
status: IN PROGRESS
```
## Task T7: Update Automated Tests & Run Full Verification Gate
- status: PENDING
- blocked_by: [T2, T3, T4, T5, T6]
- blocks: []
- **Spec Scenarios**: Scenario 1, Scenario 2, Scenario 3, Scenario 4, Scenario 5, Scenario 6
- **Description**:
  Update `src/lib/__tests__/site-build.test.ts` (replace `bg-graphite-950` assertion with `bg-mocha-mantle`, assert `<meta name="theme-color" content="#1e1e2e">`, assert zero `#09090b` / `bg-graphite-950` in `index.html`), update `src/lib/__tests__/mermaid-v13.test.ts` to assert Mocha theme variables in rendered SVG output, and update `src/lib/__tests__/text-highlighter.test.ts` if any hex assertions changed. Run the full verification suite (`npm test`, `npm run check`, `npm run lint`, `npm run format:check`, `npm run build`).
### Acceptance Criteria
  - [x] `npm test` passes all unit and build integration tests.
  - [x] `npm run check`, `npm run lint`, `npm run format:check`, and `npm run build` all pass with zero errors.

```yaml
status: COMPLETED
```
