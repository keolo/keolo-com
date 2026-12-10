---
id: "spec:2026-11-28-the-color-theme-of-the-site-feedback-is-that-the"
title: "Behavioral Specification: Catppuccin Mocha Color Theme, Visual Assets & Design System"
status: "draft"
tier: "standard"
created: "2026-11-28"
owner: "keolo"
parent: "none"
related:
  - "proposal:2026-11-28-the-color-theme-of-the-site-feedback-is-that-the"
---

# Behavioral Specification: Catppuccin Mocha Color Theme, Visual Assets & Design System

## Overview

This specification defines the visual theme behavior, token architecture, Hero ASCII animation palette, build-time Mermaid v13 diagram styling, cover image harmonization, text-highlighter palette, and reviewable design system for migrating `keolo.com` from its harsh Graphite/black aesthetic to **Catppuccin Mocha**.

---

## Scenarios

### Scenario 1: Site-Wide Catppuccin Mocha Theme Replaces Stark Black & Light Graphite
- **Given** a visitor loads any page on `keolo.com` (`/`, `/about/`, `/posts/`, `/posts/<slug>/`, `/projects/`, `/projects/<slug>/`)
- **When** the page renders
- **Then** the document canvas uses Catppuccin Mocha `Base` (`#1e1e2e`), chrome surfaces (sticky `<Header />`, `<Footer />`, homepage hero backdrop) use `Mantle` (`#181825`), cards and interactive containers use `Surface 0` (`#313244`) with `Surface 1` (`#45475a`) borders, and typography uses `Text` (`#cdd6f4`), `Subtext 1` (`#bac2de`), and `Subtext 0` (`#a6adc8`),
- **And** zero UI surfaces, buttons, hero sections, or `public/k-mark.svg` use stark pure black (`#000000`) or `graphite-950` (`#09090b`),
- **And** headings render in **Fraunces** (soft-serif display via Google Fonts), body/UI copy renders in **Atkinson Hyperlegible Next**, and code/technical metadata renders in **Spline Sans Mono**,
- **And** code blocks rendered by Shiki use the `catppuccin-mocha` theme,
- **And** `<SEOHead />` emits `<meta name="theme-color" content="#1e1e2e" />` so browser chrome matches the Mocha canvas.

### Scenario 2: Hero ASCII Background Animation Renders in Catppuccin Mocha Palette
- **Given** a visitor opens the homepage (`/`) with the full-viewport hero section
- **When** `HeroAsciiBackground.astro` initializes and runs any of its 6 simulation modes (`rain`, `life`, `contours`, `orchestrator`, `agents`, `lattice`)
- **Then** the canvas clears and fills with Catppuccin Mocha `Mantle` (`#181825`) instead of `#09090b`,
- **And** standby ASCII grid characters render in a subtle Mocha surface tint (`#313244` / `rgb(49, 50, 68)`),
- **And** energized particles, ripples, packets, agents, and lattice pulses cycle exclusively through Catppuccin Mocha pastel accent RGB values (`Red`, `Peach`, `Yellow`, `Green`, `Teal`, `Sky`, `Sapphire`, `Blue`, `Lavender`, `Mauve`, `Pink`) with Mocha `Rosewater` (`#f5e0dc`) or `Text` (`#cdd6f4`) peak highlights,
- **And** the top-right animation switcher controls remain legible and accessible on the Mocha hero backdrop,
- **And** `prefers-reduced-motion: reduce` continues to render a static, non-animating Mocha ASCII field.

### Scenario 3: Build-Time Mermaid Diagrams Render with Cohesive Mocha Styling
- **Given** any Markdown post, project case study, or `/about/` page containing one or more ` ```mermaid ` code blocks (21 diagrams total across 8 files)
- **When** Astro builds the site using `src/lib/mermaid-v13.ts`
- **Then** each diagram is rendered at build time into an inline `<figure class="mermaid-diagram">...<svg>...</svg></figure>` with zero client-side Mermaid JavaScript,
- **And** the `.mermaid-diagram` container uses Mocha `Mantle` (`#181825`) background and `Surface 1` (`#45475a`) border,
- **And** default Mermaid nodes, clusters, edges, and labels inherit Catppuccin Mocha `themeVariables` (`primaryColor: '#313244'`, `primaryTextColor: '#cdd6f4'`, `primaryBorderColor: '#89b4fa'`, `lineColor: '#9399b2'`, `clusterBkg: '#1e1e2e'`),
- **And** all diagrams with custom semantic node `style` directives (`planned-vs-unplanned-work-in-agentic-development.md`, `ai-harness-vs-guardrails.md`, `riiu.md`, `joyo.md`, `global-peace-yes.md`, `about.md`) use Mocha-harmonized fills, strokes, and explicit high-contrast text colors (≥ 4.5:1 WCAG AA contrast).

### Scenario 4: Cover Images Match Catppuccin Mocha Visual Identity
- **Given** a visitor views the homepage featured projects, `/projects/`, individual project case studies, or blog posts with cover artwork
- **When** the 6 illustrated cover images (`ehr.png`, `composition.png`, `riiu.png`, `evolve.png`, `joyo.png`, `global-peace-yes.png`) render
- **Then** each illustration features a warm Catppuccin Mocha dark canvas (`#1e1e2e` / `#181825`) with harmonized Mocha pastel accents (`#b4befe`, `#cba6f7`, `#89b4fa`, `#94e2d5`, `#fab387`, `#f5c2e7`),
- **And** each cover image preserves its expected aspect ratio and file path under `public/images/covers/` so no frontmatter links or OpenGraph image URLs break,
- **And** `public/images/covers/profile.jpg` (Keolo's real portrait photo on `/about/`) remains an authentic unmodified photograph framed with Mocha surface borders.

### Scenario 5: Text Highlighter & Interactive Controls Maintain Mocha Aesthetics and WCAG AA Contrast
- **Given** a reader selects prose inside `[data-highlight-root]` on a blog post, project case study, or `/about/`
- **When** the floating `<TextHighlighter />` toolbar appears and the reader highlights passages across multiple selections
- **Then** the toolbar renders with Mocha `Surface 0` (`#313244`) background, `Surface 1` (`#45475a`) border, and `Text` (`#cdd6f4`) controls,
- **And** the 5 default highlight colors cycle through Catppuccin Mocha pastel tokens (`Yellow #f9e2af`, `Green #a6e3a1`, `Sky #89dceb`, `Pink #f5c2e7`, `Mauve #cba6f7`) paired with `Crust` (`#11111b`) foreground text (≥ 10:1 contrast ratio),
- **And** `Carousel.astro`, `SeriesNav.astro`, and mobile navigation menus maintain ≥ 4.5:1 contrast and visible `focus-visible` Mocha `Lavender` (`#b4befe`) outlines.

### Scenario 6: Standalone Design System Artifact Enables Pre-Build Stakeholder Review
- **Given** a stakeholder or reviewer opens `alv/changes/2026-11-28-the-color-theme-of-the-site-feedback-is-that-the/design-system.html` in a web browser
- **When** inspecting the design system
- **Then** it displays the complete Catppuccin Mocha palette (foundation layers, text/overlay hierarchy, all 14 accents) with hex codes, semantic token names, and verified WCAG contrast ratios,
- **And** it showcases live previews of typography, prose elements, code blocks, buttons, cards, badges, text-highlighter swatches, Mermaid diagram semantic styles, Hero ASCII color swatches, and a before/after comparison against the retired `#09090b` Graphite palette,
- **And** it functions completely offline as a single self-contained HTML file with zero build step or external runtime dependencies.

---

## Appendix A: Decision Log

| Branch | Decision Area | Choice Selected | Rationale & Trade-offs |
| :--- | :--- | :--- | :--- |
| **Branch 1 (Happy Path)** | Core Theme Strategy | Adopt a unified **Catppuccin Mocha** dark theme site-wide (`Base #1e1e2e`, `Mantle #181825`, `Surface 0 #313244`, `Text #cdd6f4`, `Lavender #b4befe` / `Mauve #cba6f7` accents) rather than a light/dark toggle | Directly resolves the feedback that pure black (`#09090b`) feels scary by using Mocha's warm, cozy dark-indigo tones consistently from hero to footer. Avoids doubling CSS/Mermaid/cover-image maintenance for two themes; a Catppuccin Latte light toggle can be layered on later if desired. |
| **Branch 2 (Media & Assets)** | Cover Image Treatment | Regenerate the 6 illustrated cover PNGs (`ehr.png`, `composition.png`, `riiu.png`, `evolve.png`, `joyo.png`, `global-peace-yes.png`) in Catppuccin Mocha palette while keeping `profile.jpg` and historical product screenshots authentic | Preserves authenticity for Keolo's portrait and real app screenshots while eliminating jarring bright-white or stark-black cover cards that clash with Mocha surfaces. |
| **Branch 3 (Diagrams)** | Mermaid v13 Styling Architecture | Configure global Catppuccin Mocha `themeVariables` (`theme: 'base'`) in `src/lib/mermaid-v13.ts` AND update inline `style` rules in the 6 content files that override node colors | Global `themeVariables` themes all 21 diagrams automatically (flowcharts, timelines, mindmaps, sequence diagrams), while updating inline `style` rules prevents legacy light-mode fills (`#ffffff`, `#ffcdd2`, `#ffebee`) from creating unreadable white boxes or low-contrast text on Mocha. |
| **Branch 4 (Review & UX)** | Design System Deliverable | Deliver a self-contained, browser-openable `design-system.html` inside the change directory during planning, backed by `@theme` CSS tokens in `src/styles/global.css` during build | Lets the user visually inspect and approve the exact Catppuccin Mocha palette, typography, contrast ratios, and component states immediately before code and image generation changes land. |
