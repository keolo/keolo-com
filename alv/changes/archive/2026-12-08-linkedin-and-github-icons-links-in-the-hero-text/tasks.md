---
id: "tasks:2026-12-08-linkedin-and-github-icons-links-in-the-hero-text"
title: "Execution Tasks: Subtle LinkedIn and GitHub Icon Links in Homepage Hero"
status: "draft"
tier: "standard"
created: "2026-12-08"
owner: "keolo"
parent: "proposal:2026-12-08-linkedin-and-github-icons-links-in-the-hero-text"
related:
  - "proposal:2026-12-08-linkedin-and-github-icons-links-in-the-hero-text"
  - "spec:2026-12-08-linkedin-and-github-icons-links-in-the-hero-text"
  - "design:2026-12-08-linkedin-and-github-icons-links-in-the-hero-text"
---

# Execution Tasks: Subtle LinkedIn and GitHub Icon Links in Homepage Hero

## Task T1: Create `SocialIconLinks.astro` Component

```yaml
status: COMPLETED
blocked_by: []
blocks: [T2, T3]
```

- **Spec Scenarios**: Scenario 1, Scenario 2, Scenario 3
- **Description**:
  Create `src/components/SocialIconLinks.astro` rendering subtle, borderless LinkedIn (`https://www.linkedin.com/in/keolo`) and GitHub (`https://github.com/keolo`) inline SVG icon links. Style with Catppuccin Frappé muted tokens (`text-ctp-overlay1`, `hover:bg-ctp-surface1/50`, `hover:text-ctp-text`), `44×44px` (`h-11 w-11`) hit targets, `18×18px` crisp `currentColor` SVGs (`aria-hidden="true"`, `focusable="false"`), `target="_blank" rel="noopener noreferrer"`, descriptive `aria-label` and `title` attributes, and accessible `focus-visible` rings.
### Acceptance Criteria
  - [x] `src/components/SocialIconLinks.astro` exists and exports clean Astro markup with optional `class` prop.
  - [x] LinkedIn and GitHub links point to canonical URLs (`https://www.linkedin.com/in/keolo` and `https://github.com/keolo`) with `target="_blank"` and `rel="noopener noreferrer"`.
  - [x] Icons are compact `18×18px` inline SVGs with `aria-hidden="true"` inside `44×44px` (`h-11 w-11`) interactive anchors.
  - [x] Styling uses muted `text-ctp-overlay1` resting state and `hover:bg-ctp-surface1/50 hover:text-ctp-text` hover state with `focus-visible` ring.

## Task T2: Integrate `SocialIconLinks` into Homepage Hero (`src/pages/index.astro`)

```yaml
status: COMPLETED
blocked_by: [T1]
blocks: [T3]
```

- **Spec Scenarios**: Scenario 1, Scenario 2, Scenario 4
- **Description**:
  Import and render `<SocialIconLinks />` inside `#hero-cta-container` in `src/pages/index.astro`, immediately after the secondary CTA button and separated on `sm:`+ viewports by a subtle hairline divider (`hidden h-5 w-px bg-ctp-surface2/50 sm:mx-1 sm:block`). Verify that the links inherit `.hero-reveal` Beat 2 choreography, wrap cleanly on mobile, and remain visible under `<noscript>` and `prefers-reduced-motion: reduce`.
### Acceptance Criteria
  - [x] `<SocialIconLinks />` is rendered inside `#hero-cta-container` in `src/pages/index.astro`.
  - [x] A subtle vertical divider (`bg-ctp-surface2/50`) separates the CTA buttons and social links on `sm:`+ viewports without cluttering mobile wrapping.
  - [x] No new CSS keyframes, third-party dependencies, or client-side scripts are introduced.
  - [x] Visual hierarchy keeps the social links clearly subordinate to both hero CTA buttons.

## Task T3: Add Build Verification Tests & Run Full Quality Checks

```yaml
status: COMPLETED
blocked_by: [T1, T2]
blocks: []
```

- **Spec Scenarios**: Scenario 5
- **Description**:
  Add build-output assertions in `src/lib/__tests__/site-build.test.ts` verifying that `dist/index.html` includes the LinkedIn and GitHub icon links inside `#hero-cta-container` with canonical URLs, `target="_blank"`, `rel="noopener noreferrer"`, `aria-label`, and `aria-hidden="true"` SVGs. Run `pnpm run check`, `pnpm run build`, `pnpm run test`, `pnpm run lint`, and `pnpm run format:check`.
### Acceptance Criteria
  - [x] `src/lib/__tests__/site-build.test.ts` asserts LinkedIn and GitHub hero links, security attributes, and accessibility semantics in `dist/index.html`.
  - [x] `pnpm run check` passes with 0 errors.
  - [x] `pnpm run build` succeeds cleanly.
  - [x] `pnpm run test` passes all unit and build integration tests.
  - [x] `pnpm run lint` and `pnpm run format:check` pass with 0 issues.
