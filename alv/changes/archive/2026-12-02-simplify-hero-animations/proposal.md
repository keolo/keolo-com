---
id: "proposal:2026-12-02-simplify-hero-animations"
title: "Simplify Hero Text Animations & Scope Brand Logo Animation to Main Nav on Scroll"
status: "completed"
tier: "standard"
created: "2026-12-02"
owner: "keolo"
parent: "none"
related:
  - "spec:2026-12-02-simplify-hero-animations"
  - "design:2026-12-02-simplify-hero-animations"
  - "tasks:2026-12-02-simplify-hero-animations"
archived_at: "2026-12-04"
---

# Proposal: Simplify Hero Text Animations & Scope Brand Logo Animation to Main Nav on Scroll

## Problem Statement

The homepage hero section (`src/pages/index.astro`, `src/components/DecipherText.astro`, `src/components/BrandLogo.astro`) currently layers too many competing animations on top of the live ambient ASCII background (`HeroAsciiBackground.astro`) [F1, F2, F4]. A direct audit of the current implementation reveals seven simultaneous or chained motion behaviors competing for the visitor's attention:

1. **Ambient Canvas Background (`HeroAsciiBackground.astro`)**: Continuous full-bleed ASCII canvas animation (`RAIN` / `LIFE` / etc.) already supplies atmospheric motion [F1].
2. **Character-by-Character Scramble & Typewriter (`DecipherText.astro`)**: Waits 280ms + webfont load, then types out ~120 characters over ~2.5s with a moving block cursor, a `requestAnimationFrame` glyph-scrambling loop, and a 1.8s post-completion cursor blink [F2]. Visitors cannot comfortably read the core value proposition or click a CTA until ~3+ seconds after landing [F2].
3. **Hero Brand Logo Infinite Cursor Loop (`index.astro` + `BrandLogo.astro`)**: 5 seconds after the CTA finishes animating, `startHeroLogoLoop()` triggers `keolo-cursor-blink` (2.5s) in an infinite 5-second loop—adding perpetual motion inside the hero card where the user is trying to read [F3, F4].
4. **Fragmented Entrance Keyframes (`index.astro`)**: Five separate entrance keyframes (`heroGlowFade`, `heroCardFade`, `heroBadgeFade`, `heroFadeInUp`, plus infinite `heroScrollFloat` bobbing on the scroll cue) stagger across 0s to 1.8s+ [F1].
5. **Cluttered First Frame vs. Delayed CTAs**: The badge enters immediately at 0.05s while the text scrambles and the CTA buttons stay hidden for ~3s waiting on `decipher:complete` [F1, F2].
6. **Misplaced Main Nav Logo Animation (`Header.astro` + `BrandLogo.astro`)**: `.brand-cursor-bar` runs `keolo-cursor-blink` automatically 0.35s after page load [F4]. On the homepage, `<Header />` sits *below* the hero and `#header-brand-logo` starts at `opacity-0` (`data-visible="false"`), so the nav logo's cursor-blink animation completes off-screen while invisible—never seen by the user [F5]. Meanwhile, `Footer.astro` also animates on load off-screen [F5].

## Best-Practice Design Direction

Following modern executive / B2B web motion best practices (2025–2026) [assumption: calm, editorial motion with a single continuous ambient focal point improves executive readability and conversion over multi-stage typewriter effects]:

- **One focal continuous motion**: Let `HeroAsciiBackground` be the sole continuous atmospheric animation in the hero. Everything inside the hero text card should feel calm, editorial, and authoritative.
- **Instant LCP & Scannable Value Proposition**: Remove the typewriter/glyph-scramble `DecipherText` animation from the hero. Render the tagline and subline immediately as clean, semantic typography (preserving the exact copy, `font-mono` styling, and Catppuccin accent highlights on `roadmap`, `reliable releases`, and `Aliveness Ventures`) so the message is legible within <400ms with zero mid-typing reflow or `min-h` layout hacks.
- **Uncluttered First Frame with Premium Two-Beat Reveal for Badge & CTAs**:
  - **Beat 1 (0–350ms)**: The hero card, Keolo wordmark, and value-proposition copy land together with a single subtle, GPU-composited fade + micro-lift (`translateY(10px) -> 0`, `cubic-bezier(0.16, 1, 0.3, 1)`).
  - **Beat 2 (~350–850ms)**: The **role badge** and **CTA buttons** start hidden (`opacity: 0`, `translateY(8px)`) to keep the opening frame clean and focused on the brand + message, then unveil in a restrained, premium two-step settle (badge + CTAs revealed smoothly right as Beat 1 lands—completing in <0.9s total).
  - *Why staged entrance instead of hover/scroll-gating*: Hiding primary CTAs behind hover or scroll harms touch/mobile discoverability, keyboard navigation, and executive conversion. A brief, choreographed reveal achieves the uncluttered, high-craft feel without gating conversion.
- **Main Nav Logo Only, Triggered on Scroll Into View**:
  - Make `BrandLogo` **static by default** (`animate = false`). Neither the hero logo nor the footer logo blinks.
  - Enable the cursor-blink animation **only** on the main navigation `<Header />` logo.
  - Trigger the animation when `#header-brand-logo` actually comes into view:
    - On the **homepage** (`fadeLogoOnScroll === true`): trigger `keolo-cursor-blink` when the user scrolls past `#header-scroll-sentinel` and `#header-brand-logo` transitions to `data-visible="true"` (synced with its opacity reveal so the blink is actually seen).
    - On **subpages** (`fadeLogoOnScroll === false`): observe `#header-brand-logo` via `IntersectionObserver` so it triggers cleanly once it is in the viewport on arrival.
- **Stop Idle Micro-Loops**: Remove the infinite `heroScrollFloat` bobbing on the scroll cue (keep subtle hover translate only) so nothing in the hero chrome competes with the background.
- **Full Accessibility Parity**: Preserve `<noscript>` immediate visibility for badge + CTAs and `prefers-reduced-motion: reduce` instant static rendering with zero animations.

## Hypothesis & Target Outcomes

Replacing the noisy multi-stage hero text/logo animations with a calm two-beat editorial reveal and moving the signature Keolo cursor-blink exclusively to the main nav logo on scroll-into-view will make the homepage feel noticeably more refined, executive, and faster to read and act on [assumption: executive and founder visitors evaluate homepage positioning faster and convert at higher rates when the hero copy is immediately legible without character-scrambling delays or perpetual UI chrome motion].

### Target Outcomes

1. **Hero time-to-read & time-to-CTA drops from ~3.8s to <0.9s** by removing `DecipherText` character scrambling [F2].
2. **Zero looping animations inside the hero text card or chrome** (hero logo is static, scroll indicator does not bob infinitely, only `HeroAsciiBackground` runs continuously) [F1, F3].
3. **Uncluttered opening frame**: Badge and CTA buttons start hidden and unveil smoothly right after the brand wordmark and value proposition settle [F1, F2].
4. **Signature logo delight appears where it is actually seen**: Only the main nav `BrandLogo` animates, triggered when it enters view on scroll (homepage) or viewport intersection (subpages) [F4, F5].
5. **Simpler, more maintainable codebase**: Eliminate `initHeroSequence` timers, `hero-cursor-bar` overrides, and `DecipherText` coupling from `index.astro`, with updated `site-build.test.ts` coverage [F2, F3, F6].

## Evidence & Findings

- **[F1]** `src/pages/index.astro` renders `HeroAsciiBackground.astro` continuously behind the hero card alongside five staggered entrance keyframes (`heroGlowFade`, `heroCardFade`, `heroBadgeFade`, `heroFadeInUp`, and infinite `heroScrollFloat` on the scroll cue).
- **[F2]** `src/components/DecipherText.astro` is imported and used exclusively by `src/pages/index.astro` (`grep -rn "DecipherText" src/`) and runs a `requestAnimationFrame` glyph-scrambling typewriter loop that dispatches `decipher:complete`, delaying CTA reveal until typing finishes.
- **[F3]** `src/pages/index.astro` (`startHeroLogoLoop`, `logoStartTimer = setTimeout(startHeroLogoLoop, 5000)`) triggers `.brand-cursor-bar.hero-cursor-bar` in an infinite loop 5 seconds after CTAs finish animating.
- **[F4]** `src/components/BrandLogo.astro` applies `.brand-cursor-bar` by default (auto-playing `keolo-cursor-blink` on initial page load) and maintains hero-specific `isHero` / `.hero-cursor-bar` override selectors.
- **[F5]** `src/components/Header.astro` renders `<BrandLogo />` inside `#header-brand-logo` (which starts hidden at `opacity-0` / `data-visible="false"` below the hero on `/` until scrolled past `#header-scroll-sentinel`), while `src/components/Footer.astro` renders `<BrandLogo />` at the bottom of the page—so both auto-play their cursor blink off-screen.
- **[F6]** `src/lib/__tests__/site-build.test.ts` contains build-output verification tests asserting `DecipherText`, hero CTA reveal behavior, `BrandLogo` cursor animation rules, and `prefers-reduced-motion` / `<noscript>` fallbacks.

## Success Metrics & Verification Plan

| Metric | Baseline | Target | Verification |
|---|---|---|---|
| Hero time-to-read & time-to-CTA | ~3.8s (`DecipherText` scramble + delay) [F1] | `< 1.0s` total two-beat reveal (`<= 450ms` copy legible) | CSS animation timing audit + `site-build.test.ts` |
| Looping animations inside hero card/chrome | 2 (`startHeroLogoLoop`, `heroScrollFloat`) [F1] | 0 (only `HeroAsciiBackground` runs continuously) | HTML/CSS assertions in `site-build.test.ts` |
| `BrandLogo` cursor-blink scope | 3 locations (hero, header, footer; auto-plays off-screen) [F1] | 1 location (`Header.astro` only, triggered on scroll/viewport entry) | `site-build.test.ts` assertions on hero, header, footer |
| Accessibility & no-JS fallback | Partial (`<noscript>` + reduced motion) | 100% static visibility under `prefers-reduced-motion: reduce` and `<noscript>` | `site-build.test.ts` + manual verification |
| Build & test health | Passing | `npm run build` and `npm test` 100% green | CI / local Vitest suite |

### Verification Steps

1. **Hero Time-to-Read & Time-to-CTA (<1.0s)**: Beat 1 (card, static `#hero-brand-logo`, static tagline) settles within `<= 510ms` and Beat 2 (badge + CTAs) completes within `< 1.0s` with zero `decipher:complete` dependency and zero Cumulative Layout Shift (CLS = 0).
2. **Zero Looping Hero Chrome**: Built `dist/index.html` contains zero occurrences of `data-decipher-text`, `decipher:complete`, `startHeroLogoLoop`, `hero-cursor-bar`, or `heroScrollFloat`.
3. **Scoped Nav-Only Logo Animation**: Build tests verify `#hero-brand-logo` and `Footer.astro` do not render `.brand-cursor-bar`, while `#header-brand-logo` renders `.brand-cursor-bar` with `animation: none` by default and triggers `.is-animating` once on scroll/viewport intersection.
4. **Accessibility & No-JS Parity**: `prefers-reduced-motion: reduce` disables all hero and nav-logo animations, and `<noscript>` guarantees immediate visibility of badge, copy, and CTAs.
5. **Build, Lint & Test Suite**: `npm run build`, `npm test` (`vitest` including updated `src/lib/__tests__/site-build.test.ts`), and typecheck/lint checks pass with zero errors.

## Scope

### In Scope
- `src/pages/index.astro`: Replace `<DecipherText />` with static semantic hero copy; unify hero entrance keyframes; stage badge + CTA reveal; remove `initHeroSequence` hero logo loop script and infinite scroll-cue float; update `<noscript>` and `prefers-reduced-motion` rules.
- `src/components/BrandLogo.astro`: Default `animate = false`; remove hero-specific `isHero` / `.hero-cursor-bar` logic; support class-triggered `.is-animating` playback for the nav cursor bar so it never plays invisibly on load.
- `src/components/Header.astro`: Opt in to `BrandLogo` cursor animation and trigger it via `IntersectionObserver` / scroll-visibility transition when `#header-brand-logo` becomes visible in the viewport.
- `src/components/Footer.astro`: Ensure footer `BrandLogo` stays static (inherits default `animate = false`).
- `src/components/DecipherText.astro`: Remove unused component (or confirm zero remaining usages across `src/` before deletion).
- `src/lib/__tests__/site-build.test.ts`: Update hero, CTA, badge, and `BrandLogo` build verification tests to assert the new simplified behavior.

### Out of Scope
- Changes to `HeroAsciiBackground.astro` canvas modes (`RAIN`, `LIFE`, etc.) or top-right switcher functionality.
- Copywriting changes to the hero tagline, badge text, or CTA labels/URLs.
- Below-the-fold `MotionReveal` / `scroll-reveal.ts` behavior or `Footer` reveal mechanics.
