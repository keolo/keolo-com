---
id: "spec:2026-12-02-simplify-hero-animations"
title: "Specification: Simplify Hero Text Animations & Scope Brand Logo Animation to Main Nav on Scroll"
status: "draft"
tier: "standard"
created: "2026-12-02"
owner: "keolo"
parent: "proposal:2026-12-02-simplify-hero-animations"
related:
  - "proposal:2026-12-02-simplify-hero-animations"
  - "design:2026-12-02-simplify-hero-animations"
  - "tasks:2026-12-02-simplify-hero-animations"
---

# Specification: Simplify Hero Text Animations & Scope Brand Logo Animation to Main Nav on Scroll

## Overview

This specification defines the simplified, executive-grade motion behavior for the homepage hero text card and `BrandLogo` cursor animation across `keolo.com`. The ambient `HeroAsciiBackground` remains the sole continuous hero animation; the hero text card renders immediately without character scrambling or looping logo animations; the hero badge and CTA buttons start hidden to keep the opening frame uncluttered and reveal smoothly in a second beat; and the Keolo cursor-blink animation is scoped exclusively to the main navigation `BrandLogo`, triggered when it enters view on scroll.

---

## Requirements & Behavioral Scenarios

### Scenario 1: Calm, Scannable Hero Text Without Character Scrambling
- **Given** a visitor lands on the homepage (`/`)
- **When** the hero card renders
- **Then** the hero tagline (`Turn your roadmap into reliable releases.`) and subline (`CTO & Partner at Aliveness Ventures — 20+ years shipping secure, scalable software.`) render directly as semantic HTML (`<p>`, `<strong>`, `<a>`) without `DecipherText` character-by-character typing, random glyph scrambling, or a synthetic typing cursor
- **And** the existing typography (`font-mono`), Catppuccin accent classes (`text-ctp-yellow`, `text-ctp-green`, `text-ctp-sapphire`), and external link attributes (`https://aliveness.ventures`, `target="_blank"`, `rel="noopener noreferrer"`) are preserved
- **And** the hero card, wordmark (`#hero-brand-logo`), and tagline enter together in Beat 1 using a single GPU-composited fade + micro-lift (`opacity` + `translateY`) completing within `<= 450ms`
- **And** zero infinite or looping animations run on the hero wordmark, hero text, or scroll-down indicator (`heroScrollFloat` is removed).

### Scenario 2: Uncluttered First Frame with Premium Staged Reveal for Hero Badge and CTAs
- **Given** a visitor loads the homepage (`/`) with JavaScript enabled and `prefers-reduced-motion: no-preference`
- **When** the page initially paints
- **Then** the hero role badge (`#hero-badge` / `[data-hero-badge]`) and CTA button group (`#hero-cta-container` / `[data-hero-cta]`) start visually hidden (`opacity: 0; transform: translateY(...)`) so the opening frame highlights only the Keolo wordmark and value proposition
- **And** right after Beat 1 settles (~`320ms–420ms` delay), the badge and CTA buttons reveal cleanly using a smooth, restrained fade + micro-lift (`cubic-bezier(0.16, 1, 0.3, 1)`, duration `550ms–650ms`) with total hero settlement under `1.0s`
- **And** the badge and CTA buttons do NOT depend on `decipher:complete` or require hover/click/scroll interaction to become visible and clickable
- **And** the hero card maintains stable layout height (zero CLS) before and after the badge and CTAs reveal because both elements remain in document flow (hidden via `opacity`/`transform`, not `display: none`).

### Scenario 3: Keolo Logo Cursor Animation Scoped Exclusively to Main Navigation
- **Given** `BrandLogo` is rendered in three locations: homepage hero (`#hero-brand-logo`), main navigation header (`#header-brand-logo`), and site footer (`Footer.astro`)
- **When** any page on the site is built and rendered
- **Then** `BrandLogo` defaults to static (`animate = false`)
- **And** the hero logo (`#hero-brand-logo`) and footer logo do NOT receive the `.brand-cursor-bar` animation class and never blink or loop
- **And** only the main navigation logo inside `Header.astro` opts in to the cursor-blink animation (`animate={true}`)
- **And** the cursor-blink animation does NOT auto-play blindly on initial page load via an unconditional CSS `animation:` rule; instead, it plays only when `.is-animating` is applied.

### Scenario 4: Main Nav Logo Animation Triggers When Coming Into View on Scroll
- **Given** a visitor is on the homepage (`/`) where `<Header />` is placed below the hero (`headerPlacement="below-hero"`) and `#header-brand-logo` starts hidden (`data-visible="false"`, `opacity-0`)
- **When** the page loads at scroll position `y = 0`
- **Then** `#header-brand-logo` remains hidden and its `.brand-cursor-bar` does NOT animate
- **When** the visitor scrolls down past `#header-scroll-sentinel` and `#header-brand-logo` transitions to `data-visible="true"`
- **Then** the main nav logo's `.brand-cursor-bar` receives `.is-animating` and plays `keolo-cursor-blink` once (synced with its fade-in so the visitor actually sees the blink)
- **And** when the animation ends (`animationend` or fallback timeout), `.is-animating` is cleaned up cleanly without looping
- **And** on subpages (`/about/`, `/projects/`, `/posts/`, etc.) where `#header-brand-logo` is immediately visible at the top of the viewport, an `IntersectionObserver` triggers `.is-animating` once when the nav logo is intersecting the viewport.

### Scenario 5: Accessibility, Reduced Motion & No-JS Fallbacks
- **Given** a visitor has `prefers-reduced-motion: reduce` enabled
- **When** they visit `/` or any subpage
- **Then** all hero entrance animations (card, title, copy, badge, CTAs, switcher, scroll cue) are disabled (`animation: none; opacity: 1; transform: none; visibility: visible; pointer-events: auto`)
- **And** the main nav `BrandLogo` cursor bar never animates (`animation: none; opacity: 1; filter: none`).
- **Given** a visitor loads `/` with JavaScript disabled (`<noscript>`)
- **When** the page renders
- **Then** the hero badge, tagline, and CTA buttons are immediately visible, readable, and interactive (CSS-driven reveal or `<noscript>` override ensures zero elements remain stuck at `opacity: 0`).

### Scenario 6: Build & Automated Test Verification
- **Given** the updated components and pages are built via `npm run build`
- **When** `npm test` (`vitest`) runs `src/lib/__tests__/site-build.test.ts`
- **Then** all tests pass, verifying:
  - Homepage hero renders `BrandLogo` inside `<h1>` without `.brand-cursor-bar` or `.hero-cursor-bar`
  - Homepage hero renders the static tagline and subline without `data-decipher-text` or `startHeroLogoLoop`
  - Hero badge and CTA container include the staged reveal classes, CSS animation, `prefers-reduced-motion` override, and `<noscript>` safety
  - Main nav `#header-brand-logo` contains `.brand-cursor-bar`, does NOT auto-play without `.is-animating`, and wires scroll/intersection triggering in `Header.astro`
  - Footer `BrandLogo` does NOT contain `.brand-cursor-bar`.

---

## Appendix A: Decision Log

| # | Decision | Selected Option | Rationale |
|---|---|---|---|
| D1 | Hero Value-Proposition Rendering | Static semantic typography with single GPU-composited Beat 1 entrance (`<= 450ms`), removing `DecipherText` | Eliminates ~3s typewriter/scramble delay and mid-typing reflow so visitors can read the core message immediately while `HeroAsciiBackground` provides the sole continuous motion. |
| D2 | Hero Badge & CTA Reveal | Staged Beat 2 CSS reveal (`~350–850ms`) without hover or scroll gating | Keeps the opening frame uncluttered and focused on the brand + copy without harming touch/mobile discoverability, keyboard navigation, or conversion. |
| D3 | `BrandLogo` Animation Scope | Default static (`animate = false`); opt-in (`animate={true}`) exclusively on main navigation `Header.astro` | Stops distracting infinite cursor loops inside the hero card and off-screen animations in the footer, focusing the signature delight where visitors actually encounter it. |
| D4 | Main Nav Logo Trigger & Fallbacks | Class-triggered `.is-animating` on scroll visibility transition (homepage) or `IntersectionObserver` entry (subpages), with `prefers-reduced-motion` and `<noscript>` parity | Ensures the nav logo animation plays visibly when entering the viewport rather than completing invisibly off-screen on page load, while preserving full accessibility. |
