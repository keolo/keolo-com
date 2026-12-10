---
id: "spec:2026-12-08-linkedin-and-github-icons-links-in-the-hero-text"
title: "Behavioral Specification: Subtle LinkedIn and GitHub Icon Links in Homepage Hero"
status: "draft"
tier: "standard"
created: "2026-12-08"
owner: "keolo"
parent: "proposal:2026-12-08-linkedin-and-github-icons-links-in-the-hero-text"
related:
  - "proposal:2026-12-08-linkedin-and-github-icons-links-in-the-hero-text"
  - "design:2026-12-08-linkedin-and-github-icons-links-in-the-hero-text"
  - "tasks:2026-12-08-linkedin-and-github-icons-links-in-the-hero-text"
---

# Behavioral Specification: Subtle LinkedIn and GitHub Icon Links in Homepage Hero

## Overview

This specification defines the observable layout, visual hierarchy, interaction states, accessibility semantics, and progressive enhancement behaviors for adding subtle **LinkedIn** and **GitHub** icon links to the homepage hero text card (`src/pages/index.astro`) on `keolo.com`.

The links provide immediate above-the-fold access to Keolo's canonical LinkedIn (`https://www.linkedin.com/in/keolo`) and GitHub (`https://github.com/keolo`) profiles while remaining visually understated and subordinate to the primary ("Talk Through Your Priorities") and secondary ("How I Work & Engagement Models") CTA buttons.

---

## Requirements & Behavioral Scenarios

### Scenario 1: Canonical LinkedIn and GitHub Links Rendered in Hero Card
- **Given** a visitor loads the homepage (`/`)
- **When** the hero text card (`div.hero-card-enter`) renders
- **Then** both a LinkedIn link (`href="https://www.linkedin.com/in/keolo"`) and a GitHub link (`href="https://github.com/keolo"`) are present inside the hero action row (`#hero-cta-container`)
- **And** each link opens in a new tab with `target="_blank"` and `rel="noopener noreferrer"`
- **And** each link renders a crisp inline SVG brand mark (`18×18px`) without introducing external icon library dependencies.

### Scenario 2: Subtle Visual Hierarchy & Responsive Layout
- **Given** the homepage hero is viewed on desktop (`sm:` and wider) or mobile (`<640px`) viewports
- **When** the visitor scans `#hero-cta-container`
- **Then** the social icon links appear after the two CTA buttons, separated on `sm:`+ viewports by a subtle hairline divider (`bg-ctp-surface2/50`)
- **And** the icon links use muted Catppuccin Frappé styling (`text-ctp-overlay1`, transparent resting background, no border) so they do not compete visually with the `bg-ctp-lavender` primary CTA or bordered secondary CTA
- **And** hovering over an icon link smoothly transitions to `text-ctp-text` with a subtle `bg-ctp-surface1/50` backdrop tint
- **And** on narrow mobile viewports, the social icon group wraps cleanly within the flex container without overflowing or increasing hero vertical clutter.

### Scenario 3: Keyboard Accessibility, Screen Reader Semantics & Touch Targets
- **Given** a keyboard or screen-reader user navigates the homepage hero
- **When** they tab into `#hero-cta-container`
- **Then** the LinkedIn and GitHub links follow natural DOM order immediately after the secondary CTA button
- **And** each link exposes an accessible name via `aria-label` (e.g., `"LinkedIn profile"` and `"GitHub profile"`) and tooltip `title` (`"LinkedIn"`, `"GitHub"`)
- **And** the inner `<svg>` elements carry `aria-hidden="true"` and `focusable="false"` so assistive technology does not announce redundant SVG internals
- **And** each link has a `44×44px` (`h-11 w-11`) interactive hit target matching the height of the adjacent CTA buttons and displays a clear `focus-visible` ring (`focus-visible:ring-2 focus-visible:ring-ctp-lavender/70`).

### Scenario 4: Two-Beat Reveal, Reduced Motion & No-JS Progressive Enhancement
- **Given** the homepage hero uses the two-beat CSS reveal (`.hero-reveal` at `0.36s`)
- **When** the page loads normally, with `prefers-reduced-motion: reduce`, or with JavaScript disabled (`<noscript>`)
- **Then** the social icon links reveal seamlessly in sync with `#hero-cta-container` without adding new keyframe animations or layout shift
- **And** under `prefers-reduced-motion: reduce`, animations and transitions are disabled while the links remain fully visible and interactive
- **And** with JavaScript disabled, the links remain visible and clickable via the existing `<noscript>` `.hero-reveal` override.

### Scenario 5: Build & Integration Test Verification
- **Given** the site is built with `pnpm run build`
- **When** `pnpm run check` and `pnpm run test` execute
- **Then** Astro type-checking passes with zero errors
- **And** `src/lib/__tests__/site-build.test.ts` verifies that `dist/index.html` renders both LinkedIn and GitHub links inside `#hero-cta-container` with canonical URLs, `target="_blank"`, `rel="noopener noreferrer"`, `aria-label`, and `aria-hidden="true"` SVGs
- **And** all existing hero and site-wide assertions continue to pass without regression.

---

## Appendix A: Decision Log

| Decision Branch | Context & Problem | Selected Option & Decision | Consequences & Rationale |
| :--- | :--- | :--- | :--- |
| **D1: Placement Within Hero Card** | Social links could sit (a) in the top-right corner opposite the role badge, (b) inline at the end of `#hero-cta-container` after a subtle hairline divider, or (c) in a separate row beneath the CTAs. | Place them inline at the trailing edge of `#hero-cta-container` separated by a subtle vertical hairline divider (`sm:block`). | Keeps the top badge row clean, adds zero vertical height on desktop, aligns to the exact 44px height of the CTA buttons, and automatically inherits Beat 2 `.hero-reveal` timing and `<noscript>` fallback. |
| **D2: Visual Treatment & Prominence** | Icon links could be styled as bordered pills/buttons with text labels ("LinkedIn", "GitHub") or as quiet, borderless icon-only links. | Use borderless, transparent-background icon-only links in `text-ctp-overlay1` with subtle `hover:bg-ctp-surface1/50 hover:text-ctp-text`. | Directly satisfies the requirement to "not be too prominent" while matching the muted Catppuccin Frappé control language already used by the hero animation switcher and scroll cue. |
| **D3: Icon Authoring & Packaging** | Could install an icon library (`lucide-astro`, `simple-icons`) or author crisp inline SVGs in a dedicated component (`src/components/SocialIconLinks.astro`). | Author inline SVGs inside a small, reusable `src/components/SocialIconLinks.astro` component using `currentColor` and `18×18px` sizing. | Preserves the repo's zero-icon-dependency footprint, avoids bundle bloat, guarantees crisp rendering at any DPI, and keeps `src/pages/index.astro` clean and maintainable. |
| **D4: Accessibility & Hit Target Sizing** | Small `18px` icons can be hard to tap on mobile or miss WCAG target-size guidance if styled with minimal padding. | Wrap each `18×18px` SVG in a `44×44px` (`h-11 w-11`) `inline-flex items-center justify-center rounded-lg` anchor with `aria-label`, `title`, and `focus-visible` ring. | Meets WCAG 2.5.5 touch-target sizing and matches the `44px` rendered height of the neighboring CTA buttons while keeping the visible glyph compact and understated. |
