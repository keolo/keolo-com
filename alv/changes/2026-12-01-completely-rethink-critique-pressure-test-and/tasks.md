---
id: "tasks:2026-12-01-completely-rethink-critique-pressure-test-and"
title: "Tasks: Fractional CTO Positioning, Content Architecture & Proof-Point Refactor"
status: "draft"
tier: "standard"
created: "2026-12-01"
owner: "keolo"
parent: "none"
related:
  - "proposal:2026-12-01-completely-rethink-critique-pressure-test-and"
  - "spec:2026-12-01-completely-rethink-critique-pressure-test-and"
  - "design:2026-12-01-completely-rethink-critique-pressure-test-and"
---

# Execution Tasks: Fractional CTO Positioning, Content Architecture & Proof-Point Refactor

## Task T1: Standardize Canonical Title & Metadata Across Global Surfaces
- status: PENDING
- blocked_by: []
- blocks: [T6]
- **Spec Scenarios**: Scenario 1, Scenario 5
- **Description**:
  Standardize the canonical title **"Fractional CTO & Partner at Aliveness Ventures"** and updated outcome-driven site description across `src/components/Footer.astro`, `src/pages/llms.txt.ts`, `src/pages/llms-full.txt.ts`, `src/pages/rss.xml.ts` (if present), and `src/pages/about.astro`. Remove all conflicting legacy title variants (`"Partner & CTO"`, `"Managing Partner & Fractional CTO"`).
### Acceptance Criteria
  - [ ] `src/components/Footer.astro` displays `Fractional CTO & Partner at Aliveness Ventures`.
  - [ ] `src/pages/llms.txt.ts`, `src/pages/llms-full.txt.ts`, and `src/pages/about.astro` use the exact canonical title and positioning description.
  - [ ] Zero occurrences of `"Partner & CTO"` or `"Managing Partner & Fractional CTO"` remain in `src/`.

## Task T2: Refactor Homepage Hero, Grounded Proof Strip & Subtle ICP Bridge
- status: PENDING
- blocked_by: []
- blocks: [T6]
- **Spec Scenarios**: Scenario 1, Scenario 2, Scenario 3, Scenario 5
- **Description**:
  Update `src/components/DecipherText.astro` with the outcome-driven tagline (`"Turn your roadmap into reliable releases."`) and canonical title subline (`"Fractional CTO & Partner at Aliveness Ventures — 20+ years shipping secure, scalable software."`), preserving the scramble/typewriter reveal, `<noscript>` fallback, and `prefers-reduced-motion` support. Update `src/pages/index.astro` to refine the hero badge and CTAs (`Talk Through Your Priorities →` and `How I Work & Engagement Models` linking to `/about/#engagement-models`), replace the 4 ungrounded `highlights` cards with engagement-attributed proof points (SMBX, Cylinder Health, `mixpanel_client`, I.AM+, JOYO) while keeping the 4 Catppuccin accent tokens, and add the subtle **"When Teams Bring Me In"** 4-trigger ICP section.
### Acceptance Criteria
  - [ ] Hero renders `"Turn your roadmap into reliable releases."` and `"Fractional CTO & Partner at Aliveness Ventures"` cleanly across mobile and desktop viewports.
  - [ ] All 4 homepage proof cards attribute their headline metrics to concrete engagements (SMBX, Cylinder Health, `mixpanel_client`, I.AM+, JOYO).
  - [ ] Homepage includes the subtle **"When Teams Bring Me In"** section with 4 buyer triggers and a link to `/about/#engagement-models`.
  - [ ] Zero public dollar pricing figures or confidential project names appear on the homepage.

## Task T3: Upgrade `/about/` with Verified Track Record & Structured Engagement Models
- status: PENDING
- blocked_by: []
- blocks: [T6]
- **Spec Scenarios**: Scenario 1, Scenario 3, Scenario 5
- **Description**:
  Refactor `src/content/pages/about.mdx` to align opening narrative and title (`Fractional CTO & Partner at Aliveness Ventures`), add a concise **Verified Track Record** summary table (Cylinder Health, SMBX, I.AM+, Aliveness Ventures / JOYO, Feriati, THRONE, McKinsey/MIT), preserve the `TestimonialCarousel` intact, and replace the Mermaid-only `## Engagement models` section with 4 structured, non-pricing engagement scopes (**Platform & Delivery Diagnostic**, **Fractional CTO Retainer**, **Interim CTO**, **Executive Technical Advisor**) anchored at `#engagement-models` with clear ideal stage, focus areas, cadence, and a problem-oriented CTA.
### Acceptance Criteria
  - [x] `/about/` uses the canonical title and grounds claims in verified career outcomes.
  - [x] `## Engagement models` (`#engagement-models`) clearly defines all 4 engagement models with ideal stage, scope, and cadence—and zero public dollar pricing.
  - [x] Existing `TestimonialCarousel` and Catppuccin styling remain intact with zero MDX or Pele diagram regressions.

```yaml
status: COMPLETED
```
## Task T4: Add Executive Metadata & Contextual CTAs to Project Case Studies
- status: PENDING
- blocked_by: []
- blocks: [T6]
- **Spec Scenarios**: Scenario 4, Scenario 5
- **Description**:
  Extend the `projects` Zod schema in `src/content.config.ts` with optional `role`, `stage`, `timeline`, and `outcome` fields. Update `src/pages/projects/[slug].astro` and `src/layouts/ProjectLayout.astro` to render an above-the-fold executive metadata strip and a problem-oriented bottom CTA (`"Navigating a similar technical inflection point?"` → `Talk Through Your Priorities →`). Update `src/pages/projects/index.astro` cards to surface `role` and `outcome`, and populate verified metadata in `src/content/projects/joyo.md`, `evolve.md`, `global-peace-yes.md`, and `riiu.md`.
### Acceptance Criteria
  - [ ] `src/content.config.ts` supports optional `role`, `stage`, `timeline`, and `outcome` on `projects`.
  - [ ] All 4 project pages (`joyo`, `evolve`, `global-peace-yes`, `riiu`) render executive metadata above the fold without requiring carousel interaction.
  - [ ] `/projects/` index cards clearly display role and outcome alongside description.
  - [ ] `ProjectLayout.astro` bottom CTA uses the updated executive copy.

## Task T5: Author Ready-to-Paste LinkedIn & GitHub Profile Copy Playbook
- status: PENDING
- blocked_by: []
- blocks: [T6]
- **Spec Scenarios**: Scenario 5, Scenario 6
- **Description**:
  Create `alv/changes/2026-12-01-completely-rethink-critique-pressure-test-and/external-profiles-copy.md` containing ready-to-paste copy for LinkedIn (`Headline`, `About`, `Experience` highlights, `Featured` items) and GitHub (`Bio`, `keolo/keolo/README.md`, and repository pinning/README recommendations) synchronized 1:1 with `keolo.com`'s canonical title and verified proof points, with zero non-public project leaks.
### Acceptance Criteria
  - [ ] `external-profiles-copy.md` provides complete, copy-paste-ready sections for both LinkedIn and GitHub.
  - [ ] All claims match the verified evidence boundary and canonical title (`Fractional CTO & Partner at Aliveness Ventures`).
  - [ ] Zero confidential/non-public project names (`WhisperGuide`, `Manifest Movies`, `Willow`, `Circles`) appear in the copy.

## Task T6: Update Build & Confidentiality Verification Tests and Validate Full Build
- status: PENDING
- blocked_by: [T1, T2, T3, T4, T5]
- blocks: []
- **Spec Scenarios**: Scenario 1, Scenario 2, Scenario 3, Scenario 4, Scenario 5, Scenario 7
- **Description**:
  Update `src/lib/__tests__/site-build.test.ts` to assert the new homepage IA and grounded proof points, canonical title consistency (and absence of legacy conflicting titles), structured engagement models on `/about/` (without public dollar pricing), executive metadata on project pages, and a hard negative confidentiality check ensuring zero non-public project identifiers exist in `dist/`. Run `npm run build` and `npm test` to confirm 100% green build and tests.
### Acceptance Criteria
  - [ ] `site-build.test.ts` verifies canonical title, attributed proof points, engagement models, project metadata, and zero confidential leaks in `dist/`.
  - [ ] `npm run build` succeeds with zero TypeScript, Astro, MDX, or diagram errors.
  - [ ] `npm test` passes 100%.
