---
id: "proposal:2026-12-08-linkedin-and-github-icons-links-in-the-hero-text"
title: "Subtle LinkedIn and GitHub Icon Links in Homepage Hero"
status: "completed"
tier: "standard"
created: "2026-12-08"
owner: "keolo"
parent: "none"
related:
  - "spec:2026-12-08-linkedin-and-github-icons-links-in-the-hero-text"
  - "design:2026-12-08-linkedin-and-github-icons-links-in-the-hero-text"
  - "tasks:2026-12-08-linkedin-and-github-icons-links-in-the-hero-text"
archived_at: "2026-12-09"
---

# Proposal: Subtle LinkedIn and GitHub Icon Links in Homepage Hero

## Problem Statement

First-time visitors landing on `keolo.com` — particularly founders, executives, and engineering leaders evaluating a Fractional CTO — frequently look for immediate social proof and technical credibility via LinkedIn and GitHub profiles [assumption: founders and technical buyers commonly check LinkedIn and GitHub immediately upon landing on a Fractional CTO's homepage]. Currently, the homepage hero text card provides no direct path to either profile [F1]:

1. **Above-the-Fold Friction**: LinkedIn (`https://www.linkedin.com/in/keolo`) and GitHub (`https://github.com/keolo`) links exist only in the global footer at the very bottom of the page [F2] and in hidden JSON-LD `sameAs` metadata [F3]. Visitors must scroll past the entire homepage before encountering them [F1, F2].
2. **Preserving Hero Visual Hierarchy**: The hero text card (`src/pages/index.astro`) already establishes a deliberate, uncluttered focal hierarchy: role/location badge, `BrandLogo` wordmark, concise value proposition, and two action buttons (`Talk Through Your Priorities` primary CTA in `ctp-lavender` and `How I Work & Engagement Models` secondary CTA) [F1, F4]. Adding heavy buttons or branded badges would dilute primary conversion focus and disrupt the calm Catppuccin Frappé aesthetic [F4, F5].
3. **Zero-Dependency Icon Discipline**: The site uses zero third-party icon packages (`package.json`), relying exclusively on lightweight inline SVGs styled with Catppuccin color tokens and `currentColor` [F5, F6].

## Hypothesis & Target Outcomes

Adding restrained, icon-only **LinkedIn** and **GitHub** links inside the homepage hero text card (paired unobtrusively alongside the hero CTA row) will:

- Give visitors immediate above-the-fold access to Keolo's professional background (LinkedIn) and engineering/open-source work (GitHub) without requiring a full-page scroll [assumption: placing subtle social icon links above the fold reduces friction for visitors vetting credentials].
- Preserve the primary CTA's visual dominance by styling the social icons in muted `ctp-overlay1` with subtle `ctp-surface1/50` hover feedback and no competing fills or borders [assumption: low-contrast muted icon buttons keep visual attention anchored on the primary lavender CTA while remaining easy to spot when sought].
- Maintain the existing two-beat hero reveal choreography, zero-JS progressive enhancement, `prefers-reduced-motion` compliance, and WCAG accessibility standards [F4, F7].

## Scope Tier & Boundaries

- **Tier**: `standard` (Full Mode — `proposal.md`, `spec.md`, `design.md`, `tasks.md`).
- **In Scope**:
  - Creating a lightweight, reusable inline-SVG social icon links component (e.g., `src/components/SocialIconLinks.astro`) or structured social link markup for LinkedIn (`https://www.linkedin.com/in/keolo`) and GitHub (`https://github.com/keolo`).
  - Rendering the LinkedIn and GitHub icon links inside the homepage hero text card (`src/pages/index.astro`), integrated cleanly with `#hero-cta-container` so they participate in the existing `.hero-reveal` animation and `<noscript>` fallback.
  - Matching Catppuccin Frappé visual tokens (`text-ctp-overlay1`, `hover:text-ctp-text`, `hover:bg-ctp-surface1/50`), 44×44px accessible hit targets, descriptive `aria-label` / `title` attributes, `target="_blank" rel="noopener noreferrer"`, and `focus-visible` keyboard focus rings.
  - Adding build-output verification tests in `src/lib/__tests__/site-build.test.ts` covering presence, canonical URLs, external-link security attributes, and accessibility attributes in the rendered hero HTML.
- **Out of Scope**:
  - Modifying the global `Header.astro` navigation bar or `Footer.astro` text links.
  - Adding additional social platforms (e.g., X/Twitter, email, YouTube) beyond LinkedIn and GitHub.
  - Introducing third-party icon libraries (e.g., Lucide, Font Awesome, Simple Icons npm packages).
  - Changing the hero copy, `BrandLogo`, ASCII background, or two-beat reveal keyframes.

## Evidence & Citations

- **[F1]** `src/pages/index.astro` lines 175–259 render the homepage hero card containing the role badge, `BrandLogo` `<h1>`, lead copy, and `#hero-cta-container` with two links ("Talk Through Your Priorities" and "How I Work & Engagement Models"), with no LinkedIn or GitHub links present.
- **[F2]** `src/components/Footer.astro` lines 31–47 define the canonical profile URLs (`https://www.linkedin.com/in/keolo` and `https://github.com/keolo`) with `target="_blank" rel="noopener noreferrer"`.
- **[F3]** `src/components/SEOHead.astro` line 74 declares `sameAs: ['https://www.linkedin.com/in/keolo', 'https://github.com/keolo']` in structured data.
- **[F4]** `src/pages/index.astro` lines 521–635 define the simplified two-beat hero reveal (`.hero-title-enter` at `0s`, `.hero-reveal` at `0.36s`) and `@media (prefers-reduced-motion: reduce)` overrides, plus `<noscript>` visibility fallback at lines 248–257.
- **[F5]** `src/styles/global.css` lines 11–37 define the Catppuccin Frappé token palette (`ctp-surface0`, `ctp-surface1`, `ctp-surface2`, `ctp-overlay1`, `ctp-text`, `ctp-lavender`), where `text-ctp-overlay1` with `hover:text-ctp-text` is the established muted control treatment (also used in `index.astro` lines 121, 152, 265).
- **[F6]** `package.json` contains zero icon-pack dependencies; all icons across `Header.astro`, `index.astro`, and `PostCarousel.astro` are inline `<svg>` elements using `currentColor` and `aria-hidden="true"`.
- **[F7]** `src/lib/__tests__/site-build.test.ts` lines 459–488 assert the simplified two-beat hero reveal, `#hero-cta-container` presence, and `<noscript>` `.hero-reveal` fallback on built `dist/index.html`.

## Domain Invariants & Constraints

- **Visual Restraint Invariant**: Social links must remain visually subordinate to both hero CTA buttons—muted `ctp-overlay1` default color, no solid fill or prominent border, compact `18px` icon glyph.
- **Accessibility & Security Invariant**: Each icon-only link must provide an accessible name (`aria-label`), visible keyboard focus state (`focus-visible`), `aria-hidden="true"` on decorative SVGs, `44×44px` minimum hit target (`h-11 w-11`), and `target="_blank" rel="noopener noreferrer"`.
- **Two-Beat Motion & No-JS Invariant**: Social links must participate in the existing `.hero-reveal` animation without introducing new keyframes, layout shifts, or JS dependencies, and must remain visible under `<noscript>` and `prefers-reduced-motion: reduce`.
- **Zero-Dependency Invariant**: Icons must be hand-crafted/standard inline SVGs with zero new runtime or build dependencies.

## Success Metrics & Verification Plan

| Metric | Baseline | Target | Verification |
|---|---|---|---|
| Above-the-Fold Profile Access | 0 social links in hero [F1] | LinkedIn & GitHub icon links in hero card | `site-build.test.ts` HTML assertions |
| Visual Hierarchy | 2 CTAs in `#hero-cta-container` [F1] | Muted `ctp-overlay1` icon links subordinate to CTAs | Visual & class inspection across viewports |
| Accessibility Compliance | N/A | `aria-label`, `aria-hidden="true"` SVGs, 44×44px targets, `focus-visible` ring | `site-build.test.ts` & keyboard focus check |
| External Link Security | Footer uses `noopener noreferrer` [F2] | Both hero links use `target="_blank" rel="noopener noreferrer"` | `site-build.test.ts` attribute assertions |
| Build, Lint & Check Health | Passing | `pnpm run check`, `pnpm run build`, `pnpm run test` pass with 0 errors | Local CLI test & build suite |
