---
id: "tasks:2026-12-02-simplify-hero-animations"
title: "Tasks: Simplify Hero Text Animations & Scope Brand Logo Animation to Main Nav on Scroll"
status: "draft"
tier: "standard"
created: "2026-12-02"
owner: "keolo"
parent: "proposal:2026-12-02-simplify-hero-animations"
related:
  - "proposal:2026-12-02-simplify-hero-animations"
  - "spec:2026-12-02-simplify-hero-animations"
  - "design:2026-12-02-simplify-hero-animations"
---

# Execution Tasks: Simplify Hero Text Animations & Scope Brand Logo Animation to Main Nav on Scroll

## Task T1: Refactor `BrandLogo.astro` to Static-by-Default & Class-Triggered Cursor Animation
- status: PENDING
- blocked_by: []
- blocks: [T2, T3, T4]
- **Spec Scenarios**: Scenario 3, Scenario 5
- **Description**:
  Update `src/components/BrandLogo.astro` so `animate` defaults to `false` and remove the `isHero` prop and `.hero-cursor-bar` overrides. Update CSS so `.brand-cursor-bar` has `animation: none` by default and plays `keolo-cursor-blink 2.5s ease-in-out both` only when `.is-animating` is added, with `@media (prefers-reduced-motion: reduce)` disabling the animation cleanly. Confirm `src/components/Footer.astro` inherits `animate={false}` and renders statically.
### Acceptance Criteria
  - [x] `BrandLogo.astro` defaults `animate` to `false` and has no `isHero` prop or `.hero-cursor-bar` selector.
  - [x] `.brand-cursor-bar` does not auto-play on load (`animation: none`) and animates only when `.brand-cursor-bar.is-animating` is active.
  - [x] `Footer.astro` renders `<BrandLogo />` without `.brand-cursor-bar`.
  - [x] `prefers-reduced-motion: reduce` disables `.brand-cursor-bar.is-animating`.

```yaml
status: COMPLETED
```
## Task T2: Wire Main Nav `BrandLogo` Scroll-Into-View Animation in `Header.astro`
- status: PENDING
- blocked_by: [T1]
- blocks: [T4]
- **Spec Scenarios**: Scenario 3, Scenario 4, Scenario 5
- **Description**:
  Pass `animate={true}` to `<BrandLogo />` in `src/components/Header.astro` (the sole animated instance on the site). Extend the inline script in `Header.astro` with a `triggerNavLogoAnimation()` helper that adds `.is-animating` to `#header-brand-logo .brand-cursor-bar` once when it becomes visible—triggered via `setLogoVisible(true)` after scrolling past `#header-scroll-sentinel` on the homepage (`fadeLogoOnScroll === true`), or via `IntersectionObserver` on `#header-brand-logo` on subpages (`fadeLogoOnScroll === false`). Clean up `.is-animating` on `animationend` (with fallback timeout) and skip animation when `prefers-reduced-motion: reduce` matches.
### Acceptance Criteria
  - [x] `Header.astro` passes `animate={true}` to `<BrandLogo />`.
  - [x] On the homepage (`/`), `#header-brand-logo` does NOT animate on initial load at `y = 0`; it triggers `.is-animating` once when scrolled past `#header-scroll-sentinel` and `data-visible="true"` is set.
  - [x] On subpages (`/about/`, `/projects/`, `/posts/`), `IntersectionObserver` triggers `.is-animating` once when `#header-brand-logo` enters the viewport.
  - [x] `.is-animating` is removed on `animationend` (no infinite loop), and `prefers-reduced-motion: reduce` suppresses the trigger.

```yaml
status: COMPLETED
```
## Task T3: Simplify Homepage Hero Animations, Stage Badge/CTA Reveal & Remove `DecipherText`
- status: PENDING
- blocked_by: [T1]
- blocks: [T4]
- **Spec Scenarios**: Scenario 1, Scenario 2, Scenario 5
- **Description**:
  Refactor `src/pages/index.astro`:
  1. Remove `<DecipherText />` import/usage and replace it with static semantic hero copy (`font-mono`, exact existing copy, `text-ctp-yellow`, `text-ctp-green`, and `Aliveness Ventures` link).
  2. Delete the unused `src/components/DecipherText.astro` component after verifying zero other imports.
  3. Remove the entire `initHeroSequence` / `startHeroLogoLoop` inline `<script>` block from `src/pages/index.astro`.
  4. Consolidate hero CSS into a restrained two-beat choreography: Beat 1 (card, static `#hero-brand-logo`, static tagline at 0–510ms) and Beat 2 (initially hidden role badge and CTA buttons unveiling cleanly at 360ms–980ms via GPU-composited `opacity` + `translateY`).
  5. Remove the infinite `heroScrollFloat` animation on the scroll-down cue (keep subtle hover translate only).
  6. Update `<noscript>` and `@media (prefers-reduced-motion: reduce)` rules so badge, copy, and CTAs render immediately with zero hidden traps.
### Acceptance Criteria
  - [x] `src/components/DecipherText.astro` is deleted and zero references remain in `src/`.
  - [x] Hero tagline and subline render directly in `src/pages/index.astro` with identical copy, link attributes, and Catppuccin colors.
  - [x] `#hero-brand-logo` renders statically without `.brand-cursor-bar`, `.hero-cursor-bar`, or `startHeroLogoLoop`.
  - [x] Hero badge and CTA buttons start hidden (`opacity: 0`) and reveal smoothly in Beat 2 without waiting on `decipher:complete`, completing in `< 1.0s` with zero CLS.
  - [x] `heroScrollFloat` infinite animation is removed.
  - [x] `<noscript>` and `prefers-reduced-motion: reduce` render all hero elements immediately visible.

```yaml
status: COMPLETED
```
## Task T4: Update Build Verification Tests & Verify Full Build/Lint/Test Suite
- status: PENDING
- blocked_by: [T1, T2, T3]
- blocks: []
- **Spec Scenarios**: Scenario 6
- **Description**:
  Update `src/lib/__tests__/site-build.test.ts` to replace obsolete `DecipherText` and 5s hero-logo-loop assertions with tests validating the simplified two-beat hero reveal, static hero/footer logos, and main-nav-only scroll-triggered cursor animation. Run `npm run build`, `npm test`, and linting/typechecks to confirm everything passes cleanly.
### Acceptance Criteria
  - [x] Obsolete `DecipherText` and hero 5s loop tests in `src/lib/__tests__/site-build.test.ts` are updated/replaced to assert all new spec scenarios.
  - [x] `npm run build` succeeds with zero errors or warnings.
  - [x] `npm test` passes 100% of test suites.
  - [x] `npm run lint` / `astro check` (if configured in `package.json`) passes cleanly.

```yaml
status: COMPLETED
```
