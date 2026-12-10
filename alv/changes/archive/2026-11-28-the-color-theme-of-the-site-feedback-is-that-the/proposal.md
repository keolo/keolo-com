---
id: "proposal:2026-11-28-the-color-theme-of-the-site-feedback-is-that-the"
title: "Catppuccin Mocha Color Theme, Visual Assets & Design System"
status: "completed"
tier: "standard"
created: "2026-11-28"
owner: "keolo"
parent: "none"
related: []
archived_at: "2026-12-09"
---

# Proposal: Catppuccin Mocha Color Theme, Visual Assets & Design System

## Problem Statement

`keolo.com` is an Astro 7 + Tailwind CSS v4 static personal website showcasing Keolo's work as Managing Partner & Fractional CTO at Aliveness Ventures across a full-viewport homepage hero (`src/pages/index.astro`), long-form technical posts (`src/layouts/PostLayout.astro`), project case studies (`src/layouts/ProjectLayout.astro`), and an executive bio (`src/pages/about.astro`) [F1]. Recent user feedback highlighted a visual tone issue:

1. **Harsh, intimidating black aesthetic**: The homepage hero uses near-pure black (`bg-graphite-950` / `#09090b`) with high-saturation neon RGB ASCII sparks (`src/components/HeroAsciiBackground.astro`), while subpages pair stark white (`#ffffff` / `#fafafa`) with harsh `#09090b` / `#000000` buttons, active navigation pills, and brand mark (`public/k-mark.svg`) [F1, F2, F3]. Readers reported that the black color looks "scary" rather than approachable and collaborative.
2. **Visual discontinuity across media and diagrams**: The 21 build-time Mermaid diagrams across 8 content files use unconfigured default Mermaid styling plus dozens of hardcoded light-mode Material/Tailwind hex fills (`#ffffff`, `#ffebee`, `#ffcdd2`, `#bbdefb`, `#2563eb`), and the 6 editorial/project cover images (`public/images/covers/*.png`) were generated for the legacy monochrome theme [F4, F5].
3. **No shared design system for review**: Color tokens are currently limited to a single monochrome `--color-graphite-*` scale in `src/styles/global.css` with ad-hoc Tailwind utility classes scattered across components, making it difficult to review and approve a cohesive palette before implementation [F1, assumption: a dedicated, browser-reviewable design system artifact accelerates visual alignment before full site migration].

## Hypothesis & Target Outcomes

Adopting the **Catppuccin Mocha** palette (`https://catppuccin.com/palette/`) across the entire site—replacing harsh pure black (`#09090b` / `#000000`) with warm, soothing dark-indigo/espresso surfaces (`Base #1e1e2e`, `Mantle #181825`, `Surface 0 #313244`) paired with soft pastel accents (`Lavender #b4befe`, `Mauve #cba6f7`, `Blue #89b4fa`, `Teal #94e2d5`, `Peach #fab387`)—and aligning all visual media will:

- **Eliminate harsh black tones**: Replace all `graphite-950` (`#09090b`) and `#000000` UI surfaces, hero backgrounds, and brand mark fills with warm Catppuccin Mocha foundation tokens while preserving a refined, technical executive aesthetic [F1, F6].
- **Deliver a reviewable Design System**: Provide a standalone, interactive Catppuccin Mocha Design System (`design-system.html`) documenting all color tokens, semantic mappings, WCAG contrast ratios, expressive typography (`Fraunces` display headings, `Atkinson Hyperlegible Next` body/UI, `Spline Sans Mono` code/technical), prose, UI components, text-highlighter swatches, Mermaid node palettes, and Hero ASCII swatches for stakeholder sign-off [assumption: reviewing a live HTML design system catches contrast and aesthetic issues before touching production templates].
- **Harmonize the Hero ASCII animation**: Re-theme `src/components/HeroAsciiBackground.astro` so its canvas background (`#181825`), standby glyph base (`#313244`), highlight peak (`#f5e0dc`), and 11 active energy colors use Catppuccin Mocha pastels across all 6 animation modes (`rain`, `life`, `contours`, `orchestrator`, `agents`, `lattice`) [F3, F6].
- **Harmonize all 21 Mermaid diagrams & syntax highlighting**: Configure build-time Mermaid v13 (`src/lib/mermaid-v13.ts`) with a Catppuccin Mocha `base` theme, migrate all inline `style` overrides in Markdown content files to Mocha-compatible dark fills and accessible text colors, and switch Shiki code highlighting in `astro.config.mjs` to `catppuccin-mocha` [F4, F7].
- **Harmonize cover imagery**: Refresh the 6 illustrated cover PNGs (`ehr.png`, `composition.png`, `riiu.png`, `evolve.png`, `joyo.png`, `global-peace-yes.png`) to match Catppuccin Mocha's warm dark palette and pastel accents while preserving `profile.jpg` (real portrait photography) intact [F5].
- **Maintain WCAG AA accessibility & zero regressions**: Guarantee ≥ 4.5:1 text contrast across body prose, UI controls, text-highlighter ranges (`::highlight(...)`), and Mermaid diagrams, while keeping `prefers-reduced-motion: reduce`, SEO/OG metadata, and static build tests passing [F1, F8].

## Scope Tier & Boundaries

- **Tier**: `standard` (Full Mode — `proposal.md`, `spec.md`, `design.md`, `tasks.md`, plus `design-system.html` for visual review).
- **In Scope**:
  - **Design System Artifact**: Standalone interactive `design-system.html` in the change directory for pre-build visual review, plus documented token system in `src/styles/global.css`.
  - **Core CSS Theme & Typography**: Catppuccin Mocha `@theme` palette and semantic CSS variables in `src/styles/global.css`, Mocha-tuned `@tailwindcss/typography` prose rules, `color-scheme: dark`, `<meta name="theme-color" content="#1e1e2e" />` in `SEOHead.astro`, and Shiki `catppuccin-mocha` syntax highlighting in `astro.config.mjs`.
  - **All Site Pages, Layouts & Components**: `BaseLayout.astro`, `PostLayout.astro`, `ProjectLayout.astro`, `Header.astro`, `Footer.astro`, `SeriesNav.astro`, `Carousel.astro`, `TextHighlighter.astro`, `src/lib/text-highlighter.ts`, `src/pages/index.astro`, `src/pages/about.astro`, `src/pages/posts/index.astro`, `src/pages/projects/index.astro`, and `public/k-mark.svg`.
  - **Hero ASCII Background**: Catppuccin Mocha color palette, canvas background (`#181825`), standby base, and highlight peak in `src/components/HeroAsciiBackground.astro`.
  - **Mermaid v13 Build-Time Theming**: Mocha `themeVariables` in `src/lib/mermaid-v13.ts`, `.mermaid-diagram` container styling in `src/styles/global.css`, and updating inline `style` rules across `planned-vs-unplanned-work-in-agentic-development.md`, `ai-harness-vs-guardrails.md`, `riiu.md`, `joyo.md`, `global-peace-yes.md`, and `about.md`.
  - **Cover Image Refresh**: Re-generating the 6 illustrated cover images in `public/images/covers/` (`ehr.png`, `composition.png`, `riiu.png`, `evolve.png`, `joyo.png`, `global-peace-yes.png`) in Catppuccin Mocha style at matching aspect ratios.
  - **Automated Verification**: Updating `src/lib/__tests__/site-build.test.ts`, `src/lib/__tests__/mermaid-v13.test.ts`, and `src/lib/__tests__/text-highlighter.test.ts` to assert Mocha tokens, themed SVG rendering, and WCAG-compliant highlight colors.
- **Non-Goals**:
  - Implementing a runtime light/dark theme switcher (the site moves cleanly to a unified Catppuccin Mocha theme; a Catppuccin Latte light toggle can be considered in a future change if desired).
  - Altering `public/images/covers/profile.jpg` (real photograph of Keolo) or app screenshots inside `public/images/projects/` and `public/images/posts/` (historical product screenshots and architecture figures remain authentic, framed cleanly in Mocha borders/surfaces).
  - Changing site copy, information architecture, URLs, or adding client-side UI frameworks.

## Domain Invariants & Constraints

- **No Stark Pure Black**: Zero `#000000` or `#09090b` (`graphite-950`) values may remain in site UI chrome, hero backgrounds, `k-mark.svg`, or `HeroAsciiBackground.astro` [F1, F2, F3].
- **Official Catppuccin Mocha Fidelity**: All theme tokens MUST strictly match the official Catppuccin Mocha hex palette (`Base #1e1e2e`, `Mantle #181825`, `Crust #11111b`, `Surface 0-2`, `Overlay 0-2`, `Subtext 0-1`, `Text #cdd6f4`, and official 14 accents) [F6].
- **WCAG AA Contrast**: Primary text (`#cdd6f4` on `#1e1e2e` = 11.5:1), secondary text (`#bac2de` on `#1e1e2e` = 9.6:1), muted metadata (`#a6adc8` on `#1e1e2e` = 7.6:1), primary CTA text (`#11111b` on `#b4befe` = 9.9:1), text-highlighter ranges (`#11111b` on Mocha pastel fills ≥ 10:1), and Mermaid diagram labels MUST all satisfy WCAG AA (≥ 4.5:1) [F6, assumption: using Crust `#11111b` on pastel accent fills guarantees high legibility without reverting to harsh pure black].
- **Build-Time Zero-JS Mermaid Rendering**: Mermaid diagrams MUST continue rendering at build time via `src/lib/mermaid-v13.ts` into inline `<svg>` with zero client-side Mermaid scripts [F4, F8].
- **Motion & Accessibility Preservation**: `prefers-reduced-motion: reduce`, keyboard navigation, ARIA landmarks, and non-destructive CSS Custom Highlight API behavior MUST remain intact [F1, F8].

## Evidence & References

- **[F1]** `src/styles/global.css` & `src/layouts/BaseLayout.astro`: Site currently defines a monochrome `--color-graphite-50` (`#fafafa`) through `--color-graphite-950` (`#09090b`) Tailwind v4 `@theme` scale with light-mode `bg-graphite-50 text-graphite-900` defaults.
- **[F2]** `src/pages/index.astro`, `src/components/Header.astro`, `public/k-mark.svg`: Homepage hero uses `bg-graphite-950` (`#09090b`); Header/CTA buttons use `bg-graphite-950` / `bg-graphite-900`; `public/k-mark.svg` hardcodes `fill="#000000"`.
- **[F3]** `src/components/HeroAsciiBackground.astro`: Canvas sets `CONFIG.bgColor = '#09090b'`, `BG_TEXT_BASE = [24, 24, 28]`, `WHITE_HIGHLIGHT = [245, 248, 255]`, and 11 neon RGB colors across 6 simulation modes (`rain`, `life`, `contours`, `orchestrator`, `agents`, `lattice`).
- **[F4]** `src/lib/mermaid-v13.ts` & `src/content/**`: 21 Mermaid code blocks exist across 8 content files; `mermaid-v13.ts` calls `mermaid.render()` without theme initialization; 6 content files contain hardcoded light-mode `style ... fill:#...` rules.
- **[F5]** `public/images/covers/`: Contains 6 illustrated cover PNGs referenced by posts/projects (`ehr.png`, `composition.png`, `riiu.png`, `evolve.png`, `joyo.png`, `global-peace-yes.png`) plus `profile.jpg` (Keolo's portrait on `/about/`).
- **[F6]** Official Catppuccin Mocha Palette (`https://catppuccin.com/palette/`): Defines 26 standardized colors (Crust `#11111b`, Mantle `#181825`, Base `#1e1e2e`, Surface 0–2, Overlay 0–2, Subtext 0–1, Text `#cdd6f4`, and 14 pastel accents).
- **[F7]** `astro.config.mjs`: Configures `markdown.shikiConfig.theme: 'github-light'`, which produces jarring light-mode code blocks on a dark Mocha canvas unless updated to `catppuccin-mocha`.
- **[F8]** `src/lib/__tests__/site-build.test.ts` & `src/lib/__tests__/mermaid-v13.test.ts`: Build verification tests assert `bg-graphite-950` on `index.html`, inline `<svg>` Mermaid output with zero client `<script>`, and `data-highlight-root` / `text-highlighter-toolbar` presence.

## Success Metrics & Verification Plan

- **Design System Sign-Off**: `design-system.html` renders all Catppuccin Mocha tokens, contrast ratios, typography, components, highlighter swatches, Mermaid styles, and Hero ASCII swatches cleanly in a browser.
- **Zero Legacy Harsh Black**: Static inspection and build tests confirm zero `bg-graphite-950`, `#09090b`, or `#000000` occurrences in site templates, `global.css`, `HeroAsciiBackground.astro`, and `k-mark.svg`.
- **Mermaid Mocha Theming**: Unit tests in `mermaid-v13.test.ts` and `site-build.test.ts` verify inline SVGs include Catppuccin Mocha theme colors and zero legacy light-mode hardcoded fills (`#ffebee`, `#ffcdd2`, `#f8fafc`, `#ffffff` node backgrounds).
- **Cover Asset Integrity**: All 6 illustrated cover PNGs in `public/images/covers/` are updated to Mocha-harmonized visuals with valid PNG dimensions matching their layout aspect ratios, and `profile.jpg` remains unmodified.
- **Full Quality Gate**: `npm test`, `npm run check`, `npm run lint`, `npm run format:check`, and `npm run build` all pass with zero errors.
