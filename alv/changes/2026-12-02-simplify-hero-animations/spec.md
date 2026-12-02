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

| Decision Branch | Context & Problem | Selected Option & Decision | Consequences & Rationale |
| :--- | :--- | :--- | :--- |
| **Branch 1 (Hero Copy Rendering & `DecipherText` Removal)** | `DecipherText.astro` runs a ~3s `requestAnimationFrame` glyph-scrambling typewriter loop that blocks visitors from reading the value proposition and delays CTA visibility on top of the live `HeroAsciiBackground`. | Remove `DecipherText.astro` completely and render the hero tagline and subline directly as static semantic HTML (`<p>`, `<strong>`, `<a>`) preserving `font-mono` typography and Catppuccin accent tokens. | Delivers instant LCP (<400ms readability), zero mid-typing reflow or `min-h` hacks, and removes ~460 lines of unused animation code. |
| **Branch 2 (Badge & CTA Staged Reveal Choreography)** | Showing the role badge and CTA buttons on frame 0 clutters the opening frame alongside the brand wordmark and tagline, while gating CTAs behind hover or scroll harms mobile discoverability and conversion. | Use a pure CSS two-beat entrance (`animation-fill-mode: both`): Beat 1 (0–510ms) lands the card, wordmark, and copy; Beat 2 (360ms–980ms) smoothly unveils the badge and CTAs in-flow with `opacity` + `translateY`. | Keeps the opening frame calm and editorial while ensuring full CTA interactivity in <1.0s with zero CLS, zero JS event races, and automatic `<noscript>` / `prefers-reduced-motion` support. |
| **Branch 3 (`BrandLogo` Animation Scope & Default State)** | `BrandLogo` currently enables `.brand-cursor-bar` by default across hero, header, and footer, causing an infinite 5s hero blink loop and off-screen animations in header and footer. | Change `BrandLogo.astro` to default `animate = false`, remove `isHero` / `.hero-cursor-bar` overrides, and opt in with `animate={true}` exclusively on the main navigation `<Header />` logo. | Eliminates competing perpetual motion in the hero card and wasted off-screen animations in the footer while preserving the signature Keolo cursor-blink as a focal nav detail. |
| **Branch 4 (Main Nav Logo Viewport Triggering)** | On the homepage (`headerPlacement="below-hero"`), `#header-brand-logo` starts at `opacity-0`, so CSS auto-play finishes unseen; on subpages, it should animate once upon entering view without looping. | Set `.brand-cursor-bar` to `animation: none` by default and trigger `.is-animating` once via `Header.astro` when `#header-scroll-sentinel` reveals the logo on `/` or via `IntersectionObserver` on subpages, respecting `prefers-reduced-motion`. | Guarantees the cursor-blink plays exactly once when actually visible to the user on both homepage scroll and subpage arrival, with clean `animationend` cleanup. |
