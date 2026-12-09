---
id: "design:2026-12-08-linkedin-and-github-icons-links-in-the-hero-text"
title: "Technical Design: Subtle LinkedIn and GitHub Icon Links in Homepage Hero"
status: "draft"
tier: "standard"
created: "2026-12-08"
owner: "keolo"
parent: "proposal:2026-12-08-linkedin-and-github-icons-links-in-the-hero-text"
related:
  - "proposal:2026-12-08-linkedin-and-github-icons-links-in-the-hero-text"
  - "spec:2026-12-08-linkedin-and-github-icons-links-in-the-hero-text"
  - "tasks:2026-12-08-linkedin-and-github-icons-links-in-the-hero-text"
---

# Technical Design: Subtle LinkedIn and GitHub Icon Links in Homepage Hero

## Architecture Overview

This change introduces a lightweight, zero-JS Astro component (`src/components/SocialIconLinks.astro`) that renders understated LinkedIn and GitHub inline SVG icon links, and integrates it into the homepage hero CTA row (`#hero-cta-container`) in `src/pages/index.astro`.

```mermaid
flowchart LR
    subgraph HERO["Homepage Hero Card (src/pages/index.astro)"]
        BADGE["Role & Location Badge\n(.hero-reveal)"]
        TITLE["BrandLogo H1\n(.hero-title-enter)"]
        COPY["Value Proposition Copy"]
        subgraph CTA["#hero-cta-container (.hero-reveal)"]
            PRIMARY["Primary CTA\n(bg-ctp-lavender)"]
            SECONDARY["Secondary CTA\n(border-ctp-surface2)"]
            DIVIDER["Subtle Hairline Divider\n(hidden sm:block)"]
            SOCIAL["SocialIconLinks.astro\n(LinkedIn + GitHub SVGs)"]
        end
    end

    BADGE --> TITLE --> COPY --> CTA
    PRIMARY --> SECONDARY --> DIVIDER --> SOCIAL
```

---

## 1. Component Design (`src/components/SocialIconLinks.astro`)

### Props & Interface

```typescript
interface Props {
  class?: string;
}
```

### Canonical Profile Configuration

The URLs match the canonical links already established in `src/components/Footer.astro` and `src/components/SEOHead.astro`:

- **LinkedIn**: `https://www.linkedin.com/in/keolo`
- **GitHub**: `https://github.com/keolo`

### Markup & Styling Specification

Each link is rendered inside a semantic container `<div class:list={['flex items-center gap-1', className]} data-hero-social-links>`:

```astro
<a
  href={link.href}
  target="_blank"
  rel="noopener noreferrer"
  aria-label={link.ariaLabel}
  title={link.label}
  class="inline-flex h-11 w-11 items-center justify-center rounded-lg text-ctp-overlay1 transition-colors duration-200 hover:bg-ctp-surface1/50 hover:text-ctp-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ctp-lavender/70 focus-visible:ring-offset-2 focus-visible:ring-offset-ctp-surface0 active:scale-[0.98]"
>
  <!-- Crisp 18x18px inline SVG with fill="currentColor" aria-hidden="true" focusable="false" -->
</a>
```

### Design Token Rationale (Catppuccin Frappé)

| State / Element | Token / Class | Rationale |
|---|---|---|
| Resting Icon | `text-ctp-overlay1` (`#838ba7`) | Matches muted hero controls (animation switcher & scroll cue); visually subordinate to primary (`ctp-lavender`) and secondary (`ctp-text`) CTAs. |
| Hover Surface | `hover:bg-ctp-surface1/50` | Subtle translucent highlight consistent with `Header.astro` nav links (`hover:bg-ctp-surface1/60`). |
| Hover Icon | `hover:text-ctp-text` (`#c6d0f5`) | Clear interactive feedback on pointer hover. |
| Keyboard Focus | `focus-visible:ring-2 focus-visible:ring-ctp-lavender/70` | High-visibility accessible focus ring aligned with the site accent. |
| Hit Target | `h-11 w-11` (`44×44px`) | Matches the exact `44px` height of the `py-3 text-sm` CTA buttons and meets WCAG 2.5.5 touch target guidance. |
| Glyph Size | `h-[18px] w-[18px]` | Keeps the icon visually compact and restrained inside the `44×44px` target. |
| Separator | `hidden h-5 w-px bg-ctp-surface2/50 sm:mx-1 sm:block` | Creates gentle visual separation from the CTA buttons on desktop without drawing attention; omitted when wrapping on narrow mobile viewports. |

### Inline SVG Paths

- **LinkedIn** (`viewBox="0 0 24 24"`, `fill="currentColor"`): Standard solid rounded-square `in` glyph.
- **GitHub** (`viewBox="0 0 24 24"`, `fill="currentColor"`): Standard Octocat silhouette glyph.
- Both SVGs set `aria-hidden="true"` and `focusable="false"`, relying on the parent anchor's `aria-label` (`"LinkedIn profile"`, `"GitHub profile"`) for screen readers.

---

## 2. Homepage Hero Integration (`src/pages/index.astro`)

Inside `#hero-cta-container` (`class="hero-reveal mt-8 flex flex-wrap items-center gap-3"`):

1. Primary CTA: `Talk Through Your Priorities →`
2. Secondary CTA: `How I Work & Engagement Models`
3. Subtle divider (`<span class="hidden h-5 w-px bg-ctp-surface2/50 sm:mx-1 sm:block" aria-hidden="true"></span>`)
4. `<SocialIconLinks />`

### Motion, Reduced-Motion & No-JS Behavior

- Because `<SocialIconLinks />` lives inside `#hero-cta-container`, it automatically participates in the existing `.hero-reveal` Beat 2 entrance (`heroFadeInUp 0.62s cubic-bezier(0.16, 1, 0.3, 1) 0.36s both`).
- No new CSS keyframes or client-side JavaScript are added.
- Existing `@media (prefers-reduced-motion: reduce)` rules in `src/pages/index.astro` and `src/styles/global.css` automatically disable entrance and transition motion.
- Existing `<noscript>` styles in `src/pages/index.astro` guarantee full visibility without JavaScript.

---

## 3. Verification & Test Strategy (`src/lib/__tests__/site-build.test.ts`)

Add an integration test inside the `production dist output (when built)` suite in `src/lib/__tests__/site-build.test.ts`:

- Extract the `#hero-cta-container` HTML slice from `dist/index.html`.
- Assert presence of `data-hero-social-links`.
- Assert LinkedIn anchor (`href="https://www.linkedin.com/in/keolo"`, `target="_blank"`, `rel="noopener noreferrer"`, `aria-label="LinkedIn profile"`).
- Assert GitHub anchor (`href="https://github.com/keolo"`, `target="_blank"`, `rel="noopener noreferrer"`, `aria-label="GitHub profile"`).
- Assert inline `<svg` elements with `aria-hidden="true"` inside the social links container.
- Confirm existing hero assertions (two-beat reveal, `<noscript>` fallback, static `BrandLogo`) remain green.
