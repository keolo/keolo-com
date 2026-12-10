---
id: "spec:2026-11-30-change-from-the-mocha-to-macchiato-color-scheme"
title: "Behavioral Specification: Migrate Site Color Scheme from Catppuccin Mocha to Catppuccin Macchiato"
status: "completed"
tier: "micro"
created: "2026-11-30"
owner: "keolo"
parent: "none"
related: []
archived_at: "2026-12-09"
---

# Behavioral Specification: Migrate Site Color Scheme from Catppuccin Mocha to Catppuccin Macchiato

## Problem & Intent

`keolo.com` currently uses **Catppuccin Mocha** (`Base #1e1e2e`, `Mantle #181825`, `Crust #11111b`), with flavor-specific `--color-mocha-*` CSS tokens and `*-mocha-*` Tailwind utility classes distributed across layouts, pages, components, Pele diagram styles, and tests.

Migrating to **Catppuccin Macchiato** (`Base #24273a`, `Mantle #1e2030`, `Crust #181926`) lifts the overall canvas slightly for a softer, lower-fatigue dark indigo aesthetic while preserving the warm Catppuccin color hierarchy. At the same time, refactoring CSS tokens from `--color-mocha-*` to flavor-agnostic `--color-ctp-*` names ensures future Catppuccin flavor adjustments (e.g., Frappé, Mocha) only require editing token values in `src/styles/global.css`.

---

## Domain Invariants & Constraints

- **Typography Preserved**: Display (`Fraunces`), body (`Atkinson Hyperlegible Next`), and monospace (`Spline Sans Mono`) font families and `font-variation-settings` MUST remain unchanged.
- **Zero Client-Side Diagram JS**: Build-time Pele SVG rendering (`src/lib/pele-diagrams.ts`) continues to emit inline `<figure class="mermaid-diagram pele">` SVGs themed via CSS custom properties (`--pele-*`).
- **WCAG AA Accessibility**: Body copy, links, buttons, carousel controls, text-highlighter swatches, and diagram labels MUST maintain ≥ 4.5:1 contrast (`Text #cad3f5` on `Base #24273a` is ~10.6:1; `Crust #181926` on pastel highlight swatches is ≥ 9.5:1).
- **Cover Images Unchanged**: Existing illustrated cover images under `public/images/covers/` and real product/portrait photos remain untouched in this change.
- **No Premature Regressions**: All existing unit and build verification tests (`pnpm test`, `pnpm build`) MUST pass after updating assertions from `mocha` to `ctp` / Macchiato values.

---

## Catppuccin Macchiato Token Reference (`--color-ctp-*`)

| Semantic Token | Old Mocha Hex | New Macchiato Hex | Macchiato RGB |
| :--- | :--- | :--- | :--- |
| `--color-ctp-crust` | `#11111b` | `#181926` | `24, 25, 38` |
| `--color-ctp-mantle` | `#181825` | `#1e2030` | `30, 32, 48` |
| `--color-ctp-base` | `#1e1e2e` | `#24273a` | `36, 39, 58` |
| `--color-ctp-surface0` | `#313244` | `#363a4f` | `54, 58, 79` |
| `--color-ctp-surface1` | `#45475a` | `#494d64` | `73, 77, 100` |
| `--color-ctp-surface2` | `#585b70` | `#5b6078` | `91, 96, 120` |
| `--color-ctp-overlay0` | `#6c7086` | `#6e738d` | `110, 115, 141` |
| `--color-ctp-overlay1` | `#7f849c` | `#8087a2` | `128, 135, 162` |
| `--color-ctp-overlay2` | `#9399b2` | `#939ab7` | `147, 154, 183` |
| `--color-ctp-subtext0` | `#a6adc8` | `#a5adcb` | `165, 173, 203` |
| `--color-ctp-subtext1` | `#bac2de` | `#b8c0e0` | `184, 192, 224` |
| `--color-ctp-text` | `#cdd6f4` | `#cad3f5` | `202, 211, 245` |
| `--color-ctp-rosewater` | `#f5e0dc` | `#f4dbd6` | `244, 219, 214` |
| `--color-ctp-flamingo` | `#f2cdcd` | `#f0c6c6` | `240, 198, 198` |
| `--color-ctp-pink` | `#f5c2e7` | `#f5bde6` | `245, 189, 230` |
| `--color-ctp-mauve` | `#cba6f7` | `#c6a0f6` | `198, 160, 246` |
| `--color-ctp-red` | `#f38ba8` | `#ed8796` | `237, 135, 150` |
| `--color-ctp-maroon` | `#eba0ac` | `#ee99a0` | `238, 153, 160` |
| `--color-ctp-peach` | `#fab387` | `#f5a97f` | `245, 169, 127` |
| `--color-ctp-yellow` | `#f9e2af` | `#eed49f` | `238, 212, 159` |
| `--color-ctp-green` | `#a6e3a1` | `#a6da95` | `166, 218, 149` |
| `--color-ctp-teal` | `#94e2d5` | `#8bd5ca` | `139, 213, 202` |
| `--color-ctp-sky` | `#89dceb` | `#91d7e3` | `145, 215, 227` |
| `--color-ctp-sapphire` | `#74c7ec` | `#7dc4e4` | `125, 196, 228` |
| `--color-ctp-blue` | `#89b4fa` | `#8aadf4` | `138, 173, 244` |
| `--color-ctp-lavender` | `#b4befe` | `#b7bdf8` | `183, 189, 248` |

---

## Scenarios

### Scenario 1: Site-Wide Catppuccin Macchiato Theme with Flavor-Agnostic `--color-ctp-*` Tokens
- **Given** a visitor loads any page on `keolo.com` (`/`, `/about/`, `/posts/`, `/posts/<slug>/`, `/projects/`, `/projects/<slug>/`)
- **When** the page renders
- **Then** `src/styles/global.css` defines all 26 Catppuccin Macchiato color values under flavor-agnostic `--color-ctp-*` `@theme` tokens (`--color-ctp-base: #24273a`, `--color-ctp-mantle: #1e2030`, `--color-ctp-crust: #181926`, `--color-ctp-surface0: #363a4f`, `--color-ctp-text: #cad3f5`, etc.) and maps `--tw-prose-invert-*`, `html`, `hr`, `::selection`, and `::highlight(keolo-hl-*)` to `--color-ctp-*`,
- **And** all layouts (`BaseLayout.astro`, `PostLayout.astro`, `ProjectLayout.astro`), pages (`index.astro`, `about.astro`, `posts/index.astro`, `projects/index.astro`), and UI components (`Header.astro`, `Footer.astro`, `SeriesNav.astro`, `Carousel.astro`, `TestimonialCarousel.astro`, `DecipherText.astro`, `TextHighlighter.astro`) use `*-ctp-*` Tailwind utility classes with zero remaining `*-mocha-*` class or variable references,
- **And** Shiki syntax highlighting in `astro.config.mjs` uses `theme: 'catppuccin-macchiato'`,
- **And** `src/components/SEOHead.astro` emits `<meta name="theme-color" content="#24273a" />`,
- **And** `public/k-mark.svg` uses Macchiato `Text` (`#cad3f5`) for its path fill.

### Scenario 2: Hero ASCII Background Animation Renders in Catppuccin Macchiato Palette
- **Given** a visitor opens the homepage (`/`) with the full-viewport hero section
- **When** `src/components/HeroAsciiBackground.astro` initializes and renders any of its 6 simulation modes (`rain`, `life`, `contours`, `orchestrator`, `agents`, `lattice`)
- **Then** `CONFIG.bgColor` clears and fills with Catppuccin Macchiato `Mantle` (`#1e2030`),
- **And** `BG_TEXT_BASE` uses Macchiato `Surface 0` (`[54, 58, 79]`),
- **And** `WHITE_HIGHLIGHT` uses Macchiato `Rosewater` (`[244, 219, 214]`),
- **And** `PALETTE` cycles exclusively through the 11 Catppuccin Macchiato pastel accent RGB values (`Red`, `Peach`, `Yellow`, `Green`, `Teal`, `Sky`, `Sapphire`, `Blue`, `Lavender`, `Mauve`, `Pink`),
- **And** `prefers-reduced-motion: reduce` continues to render a static, non-animating Macchiato ASCII field.

### Scenario 3: Build-Time Pele Diagrams & Inline Content Styles Render in Catppuccin Macchiato
- **Given** any Markdown/MDX post, project case study, or `/about/` page containing ` ```mermaid ` code blocks
- **When** Astro builds the site using `src/lib/pele-diagrams.ts`
- **Then** `.mermaid-diagram` in `src/styles/global.css` sets its container background and all `--pele-*` CSS custom properties (`--pele-bg`, `--pele-fg`, `--pele-muted`, `--pele-line`, `--pele-surface`, `--pele-surface-alt`, `--pele-border`, `--pele-accent`, `--pele-error`, `--pele-series-1..8`) and timeline badge overrides to `--color-ctp-*` tokens (resolving to Macchiato hex values),
- **And** all 8 content files containing explicit Mermaid `style` directives (`about.mdx`, `ai-harness-vs-guardrails.md`, `planned-vs-unplanned-work-in-agentic-development.md`, `spec-driven-development.md`, `evolve.md`, `global-peace-yes.md`, `joyo.md`, `riiu.md`) replace every Mocha hex literal (`#313244`, `#181825`, `#585b70`, `#cdd6f4`, and Mocha accent strokes) with its corresponding Macchiato hex literal (`#363a4f`, `#1e2030`, `#5b6078`, `#cad3f5`, and Macchiato accent strokes),
- **And** zero Mocha hex values remain inside `src/content/`.

### Scenario 4: Text Highlighter & Interactive Controls Maintain Macchiato Palette and WCAG AA Contrast
- **Given** a reader selects prose inside `[data-highlight-root]` on a blog post, project case study, or `/about/`
- **When** the floating `<TextHighlighter />` toolbar appears and the reader highlights text
- **Then** `DEFAULT_HIGHLIGHT_COLORS` in `src/lib/text-highlighter.ts` uses Macchiato pastel hex values (`Yellow #eed49f`, `Green #a6da95`, `Sapphire #7dc4e4`, `Pink #f5bde6`, `Mauve #c6a0f6`),
- **And** `::selection` and `::highlight(keolo-hl-*)` in `src/styles/global.css` pair those Macchiato highlight fills with Macchiato `Crust` (`#181926`) foreground text,
- **And** the toolbar, carousels, and navigation menus use `ctp-*` surface/border/text utilities with visible focus outlines.

### Scenario 5: Banner Generation Script & Automated Test Suite Enforce Macchiato Parity
- **Given** a developer runs `scripts/generate-banners.mjs`, `pnpm build`, and `pnpm test`
- **When** the banner script and Vitest suites execute
- **Then** `scripts/generate-banners.mjs` uses the Catppuccin Macchiato RGB spectral palette, `Mantle` (`#1e2030`) background, `Text` (`#cad3f5`), `Yellow` (`#eed49f`), and `Green` (`#a6da95`) accents,
- **And** `src/lib/__tests__/pele-diagrams.test.ts` and `src/lib/__tests__/site-build.test.ts` assert `--color-ctp-*` / `*-ctp-*` classes and Macchiato values (`#24273a` theme-color, zero leftover `mocha` classes or Mocha hex literals in `src/`),
- **And** `pnpm build` and `pnpm test` complete with zero errors.

---

## Appendix A: Decision Log

| Branch | Decision Area | Choice Selected | Rationale & Trade-offs |
| :--- | :--- | :--- | :--- |
| **Branch 1 (Happy Path)** | Planning Mode | **Lite Mode (`tier: micro`)** — consolidated `spec.md` + `tasks.md` | Palette migration follows an established Catppuccin architecture with no new runtime subsystems or data models, so lightweight artifacts keep overhead low. |
| **Branch 2 (Boundaries)** | CSS Token Naming | Rename `--color-mocha-*` → flavor-agnostic **`--color-ctp-*`** (and `*-ctp-*` Tailwind classes) mapped to Macchiato values | Decouples component markup from a specific Catppuccin flavor; future flavor swaps (e.g., Frappé or back to Mocha) will only require editing `src/styles/global.css` instead of touching ~20 components and tests. |
| **Branch 3 (Failure Modes)** | Inline Diagram Styles & Contrast | Update all 8 content files' inline Mermaid `style` directives and `::highlight` / `Crust` pairings to exact Macchiato hex values | Prevents visual mismatch where inline SVG fills (`#313244` / `#181825`) would look darker than the Macchiato container (`#1e2030` / `#363a4f`) and preserves ≥ 4.5:1 WCAG AA contrast across all diagrams and highlights. |
| **Branch 4 (Rollout)** | Visual Assets & Scripts Scope | Update all runtime code, CSS, Shiki, Hero ASCII canvas, `k-mark.svg`, inline diagram styles, tests, and `scripts/generate-banners.mjs`; **keep existing cover images as-is** | Existing illustrated covers under `public/images/covers/` already harmonize closely with Macchiato's dark indigo palette, avoiding unnecessary image regeneration churn while keeping all code and generator scripts 100% consistent. |
