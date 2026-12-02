---
id: "design:2026-12-02-simplify-hero-animations"
title: "Design: Simplify Hero Text Animations & Scope Brand Logo Animation to Main Nav on Scroll"
status: "draft"
tier: "standard"
created: "2026-12-02"
owner: "keolo"
parent: "proposal:2026-12-02-simplify-hero-animations"
related:
  - "proposal:2026-12-02-simplify-hero-animations"
  - "spec:2026-12-02-simplify-hero-animations"
  - "tasks:2026-12-02-simplify-hero-animations"
---

# Design: Simplify Hero Text Animations & Scope Brand Logo Animation to Main Nav on Scroll

## 1. Architecture Overview

This change simplifies the hero motion pipeline from a multi-script, timer-chained choreography (`DecipherText` RAF loop -> `decipher:complete` event -> CTA fade -> 5s timer -> infinite hero logo loop) into a **pure CSS two-beat editorial entrance** for the hero card plus a **single scroll/viewport-triggered logo animation** scoped exclusively to the main navigation `<Header />`.

```mermaid
flowchart TD
    HeroBg["HeroAsciiBackground.astro\n(Sole continuous hero motion)"]
    Beat1["Beat 1 (0ms - 450ms)\nHero Card + Static BrandLogo + Static Copy\nPure CSS fade + 10px lift"]
    Beat2["Beat 2 (360ms - 920ms)\nHero Badge + CTA Buttons\nInitially hidden -> smooth CSS unveil"]
    NavObserver["Header.astro Script\nHomepage: #header-scroll-sentinel\nSubpages: IntersectionObserver on #header-brand-logo"]
    NavLogo["Header BrandLogo (animate=true)\nAdds .is-animating on .brand-cursor-bar\nPlays keolo-cursor-blink once"]
    FooterLogo["Footer BrandLogo (animate=false)\nCompletely static"]

    Beat1 --> Beat2
    NavObserver -->|Becomes visible in viewport| NavLogo
```

## 2. Hero Two-Beat Motion Choreography (`src/pages/index.astro`)

All hero text and chrome entrance animations are consolidated into one GPU-composited keyframe (`heroReveal`: `opacity: 0; transform: translateY(10px)` -> `opacity: 1; transform: translateY(0)`) with `cubic-bezier(0.16, 1, 0.3, 1)` (smooth expo-out).

| Element | Class | Delay | Duration | Behavior |
|---|---|---|---|---|
| Ambient glow | `.hero-glow-enter` | `0ms` | `900ms` | Soft ambient opacity fade (`0 -> 1`) |
| Hero card shell | `.hero-card-enter` | `0ms` | `450ms` | `heroReveal` (Beat 1) |
| Hero wordmark (`<h1>`) & tagline (`<p>`) | `.hero-core-enter` | `60ms` | `450ms` | `heroReveal` (Beat 1, lands by ~510ms) |
| Top-right switcher | `.hero-switcher-enter` | `120ms` | `450ms` | Subtle fade-in |
| **Hero role badge** | `.hero-badge-enter` | `360ms` | `520ms` | **Beat 2**: Starts `opacity: 0; transform: translateY(8px)` -> smooth unveil |
| **Hero CTA buttons** | `.hero-cta-enter` | `440ms` | `540ms` | **Beat 2**: Starts `opacity: 0; transform: translateY(8px)` -> smooth unveil (fully interactive at ~980ms) |
| Scroll cue | `.hero-scroll-enter` | `600ms` | `500ms` | Static fade-in; **infinite `heroScrollFloat` removed** (hover translate only) |

### Why Pure CSS for Beat 2 (Badge & CTAs)?
- Zero JavaScript required for the hero text card to reveal: eliminates `decipher:complete` event races, `initHeroSequence` timer leaks, and Astro view-transition re-init bugs.
- Both `.hero-badge-enter` and `.hero-cta-enter` use `animation-fill-mode: both` (`opacity: 0` during the brief `360ms`/`440ms` delay, then `opacity: 1` upon completion).
- Because they remain in normal layout flow, **Cumulative Layout Shift (CLS) is 0**.
- Works automatically when JavaScript is disabled (CSS still runs), and `<noscript>` + `@media (prefers-reduced-motion: reduce)` ensure instant static rendering (`animation: none !important; opacity: 1 !important; transform: none !important;`).

### Static Hero Copy Markup (Replacing `<DecipherText />`)
Replace `<DecipherText class="..." />` in `src/pages/index.astro` with clean semantic HTML preserving the exact copy, typography, and Catppuccin colors:

```astro
<p class="hero-core-enter mt-6 font-mono text-lg leading-relaxed text-ctp-overlay1">
  <span class="inline lg:whitespace-nowrap">
    Turn your <strong class="font-semibold text-ctp-yellow">roadmap</strong> into{' '}
    <strong class="font-semibold text-ctp-green">reliable releases</strong>.
  </span>
  <br />
  <span>
    CTO &amp; Partner at{' '}
    <a
      href="https://aliveness.ventures"
      target="_blank"
      rel="noopener noreferrer"
      class="font-medium text-ctp-sapphire underline decoration-ctp-sapphire/40 underline-offset-4 transition-colors hover:text-ctp-sky hover:decoration-ctp-sky"
    >Aliveness Ventures</a>{' '}
    — 20+ years shipping secure, scalable software.
  </span>
</p>
```

> Note: No `min-h-[8.5rem]` hack is needed once character-by-character typing is removed, and the hero card's `min-h` can be simplified cleanly so mobile and desktop spacing remain balanced.

## 3. `BrandLogo.astro` API & CSS Refactor

### Props Changes
- Change `animate = true` -> `animate = false` (static by default).
- Remove `isHero` prop completely (no hero-specific logo animation exists anymore).

### SVG Markup
```astro
<rect
  x="1"
  y="4"
  width="4.2"
  height="24"
  rx="1"
  class:list={[textClass, animate && 'brand-cursor-bar']}></rect>
```

### CSS Rules
Remove unconditional `.brand-cursor-bar { animation: ... }` and `.hero-cursor-bar` overrides. Instead, `.brand-cursor-bar` is inert until `.is-animating` is toggled by `Header.astro`:

```css
.brand-cursor-bar {
  animation: none;
}

.brand-cursor-bar.is-animating {
  animation: keolo-cursor-blink 2.5s ease-in-out both;
}

@media (prefers-reduced-motion: reduce) {
  .brand-cursor-bar,
  .brand-cursor-bar.is-animating {
    animation: none !important;
    opacity: 1 !important;
    filter: none !important;
  }
}
```

### Usage Across Site
- `src/pages/index.astro`: `<BrandLogo id="hero-brand-logo" height={48} class="block h-10 w-auto sm:h-12" decorative={true} />` (inherits `animate={false}` -> static).
- `src/components/Footer.astro`: `<BrandLogo height={22} class="h-5.5 w-auto shrink-0" />` (inherits `animate={false}` -> static).
- `src/components/Header.astro`: `<BrandLogo height={26} class="h-6.5 w-auto shrink-0" decorative={true} animate={true} />` (only animated instance).

## 4. Main Nav Scroll-Triggered Logo Animation (`src/components/Header.astro`)

### Behavior Matrix
| Page Type | `fadeLogoOnScroll` | Initial State | Trigger Condition |
|---|---|---|---|
| Homepage (`/`) | `true` | `data-visible="false"`, `opacity-0` (header below hero) | User scrolls past `#header-scroll-sentinel` -> `visible` transitions `false -> true` -> trigger blink once |
| Subpages (`/about/`, `/projects/`, `/posts/`, etc.) | `false` | Immediately visible at top of page | `IntersectionObserver` detects `#header-brand-logo` intersecting viewport -> trigger blink once |

### Trigger Helper Design
Inside `Header.astro`'s inline script:
```ts
const triggerNavLogoAnimation = () => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const cursorBar = headerLogo?.querySelector('.brand-cursor-bar');
  if (!cursorBar || cursorBar.dataset.animated === 'true') return;

  cursorBar.dataset.animated = 'true';
  // Brief 150ms delay on homepage so the opacity-0 -> opacity-100 fade is underway
  // before the first blink starts, ensuring the user sees the full animation.
  const delayMs = headerSentinel ? 150 : 250;
  setTimeout(() => {
    cursorBar.classList.add('is-animating');
    const cleanup = () => cursorBar.classList.remove('is-animating');
    cursorBar.addEventListener('animationend', cleanup, { once: true });
    setTimeout(cleanup, 2600);
  }, delayMs);
};
```
- **Homepage**: Inside `setLogoVisible(visible)`, when `visible` becomes `true`, call `triggerNavLogoAnimation()`. Because `cursorBar.dataset.animated = 'true'` is set, it plays once cleanly when the nav logo first scrolls into view (no jarring replay if the user oscillates 1px across the sentinel).
- **Subpages**: When `!headerSentinel && headerLogo`, observe `headerLogo` with `IntersectionObserver({ threshold: 0.5 })`; on first `entry.isIntersecting`, call `triggerNavLogoAnimation()` and `observer.unobserve(headerLogo)`. Fallback if `IntersectionObserver` is unavailable: call `triggerNavLogoAnimation()` directly.

## 5. Component Cleanup (`DecipherText.astro`)

`grep -rn "DecipherText" src/` confirms `src/pages/index.astro` is the sole consumer of `src/components/DecipherText.astro`. Removing `DecipherText.astro` eliminates ~460 lines of dead Astro/JS/CSS code and prevents stale references.

## 6. Test Plan (`src/lib/__tests__/site-build.test.ts`)

Update the build verification tests in `src/lib/__tests__/site-build.test.ts`:
1. **Remove** the `prevents mobile Safari mid-word wrapping and cursor reflow jank in DecipherText` test (component removed).
2. **Update** `renders BrandLogo in hero h1, fades nav logo only on homepage, and loads Outfit for headings`:
   - Match `<h1` containing `#hero-brand-logo` (using `.hero-core-enter` or `id="hero-brand-logo"`).
   - Verify static tagline copy (`Turn your`, `roadmap`, `reliable releases`, `Aliveness Ventures`) is rendered directly without `data-decipher-text`.
3. **Update** `hides hero CTA buttons until scrambled text animation completes` -> **stages hero badge and CTA reveal cleanly without decipher dependency**:
   - Assert `#hero-badge` (or `.hero-badge-enter`) and `#hero-cta-container` (`.hero-cta-enter`) exist.
   - Assert both have staged reveal CSS animations and `prefers-reduced-motion` overrides.
   - Assert `decipher:complete` and `startHeroLogoLoop` are NOT present in `index.html`.
   - Assert `heroScrollFloat` is NOT present in `index.html`.
4. **Update** `starts hero Keolo logo animation 5s after CTA finishes...` -> **scopes Keolo logo cursor animation exclusively to main nav on scroll into view**:
   - Assert `#hero-brand-logo` does NOT have `brand-cursor-bar` or `hero-cursor-bar`.
   - Assert `#header-brand-logo` DOES have `brand-cursor-bar` and does NOT have `hero-cursor-bar`.
   - Assert `<footer` `BrandLogo` does NOT have `brand-cursor-bar`.
   - Assert `.brand-cursor-bar` has `animation: none` by default and `.brand-cursor-bar.is-animating` triggers `keolo-cursor-blink`.
   - Assert `Header.astro` script triggers `.is-animating` on scroll/intersection and respects `prefers-reduced-motion`.
