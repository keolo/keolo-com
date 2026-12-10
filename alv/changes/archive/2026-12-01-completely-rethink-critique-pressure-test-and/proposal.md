---
id: "proposal:2026-12-01-completely-rethink-critique-pressure-test-and"
title: "Fractional CTO Positioning, Content Architecture & Proof-Point Refactor"
status: "completed"
tier: "standard"
created: "2026-12-01"
owner: "keolo"
parent: "none"
related:
  - "spec:2026-12-01-completely-rethink-critique-pressure-test-and"
  - "design:2026-12-01-completely-rethink-critique-pressure-test-and"
  - "tasks:2026-12-01-completely-rethink-critique-pressure-test-and"
archived_at: "2026-12-09"
---

# Proposal: Fractional CTO Positioning, Content Architecture & Proof-Point Refactor

## Problem Statement

`keolo.com` is Keolo Keagy's primary executive web presence and conversion hub for Fractional CTO, Interim CTO, Technical Diagnostic, and Executive Advisory engagements. A critical audit of the live site (`src/pages/index.astro`, `src/components/DecipherText.astro`, `src/content/pages/about.mdx`, `src/pages/projects/index.astro`, `src/content/projects/*.md`, `src/components/Footer.astro`, and `src/pages/llms.txt.ts`) against Keolo's verified career record (resumes) and buyer-side Fractional CTO evaluation criteria exposed five conversion and credibility gaps:

1. **Inconsistent Executive Title & Brand Framing**: The homepage hero (`DecipherText.astro`) states *"Partner & CTO at Aliveness Ventures"*, while `/about/`, `src/pages/about.astro`, and `src/pages/llms.txt.ts` state *"Managing Partner & Fractional CTO at Aliveness Ventures"*, and `Footer.astro` states *"Partner & Fractional CTO at Aliveness Ventures"* [F1]. Title drift erodes executive trust during due diligence [assumption: consistent executive titling across site, metadata, and external profiles reduces buyer friction during vendor evaluation].
2. **Ungrounded Headline Metrics**: The homepage proof cards (`src/pages/index.astro`) display strong headline claims (*"25+ MVPs, Agentic AI; 4M+ OSS; 4x velocity"*, *"0→30 team, <1% attrition"*, *"Tech behind 5 startup exits"*, *"SOC 2, HIPAA, HITRUST & GDPR; audit-ready"*) without attaching them to specific engagements or roles [F1, F2]. Skeptical founders and investors treat unattributed numbers as generic marketing copy even though Keolo has concrete, verified proof for every single one (SMBX: 1×→4×/mo release velocity & −30% defects; Cylinder Health: 10→30 scaling, 4× Virtual Clinic DAU, first-audit HITRUST/SOC 2 Type II/HIPAA/WCAG 2.1 AA unlocking multi-million-dollar enterprise pipeline; `mixpanel_client`: 4M+ RubyGem downloads; JOYO: slide deck to market-ready AI coaching product in 6 months trusted by MIT; I.AM+: millions of records/day AI pipelines contributing to asset acquisition) [F3].
3. **Broad, Generic Hero Positioning**: The current hero tagline (*"turning ideas into revenue-generating products"*) is warm but generic and fails to speak directly to the core pain of growth-stage software founders—stalled roadmaps, unpredictable releases, compliance pressure, and engineering teams outgrowing early processes [F1, F2].
4. **Weak ICP Guidance & Unstructured Engagement Pathways**: The homepage jumps directly from the hero to project cards and blog posts without a subtle, executive *"When Teams Bring Me In"* / *"How I Work"* bridge [F1]. On `/about/`, engagement models exist only as a Mermaid node graph without scope, cadence, ideal stage, or clear diagnostic-to-retainer entry points [F1, F2].
5. **Case Study Depth & Cross-Channel Alignment**: Project pages (`joyo.md`, `evolve.md`, `global-peace-yes.md`, `riiu.md`) lack uniform executive scannability (role, team/timeframe, measurable outcome, and contextual CTA) [F4], and external profiles (LinkedIn and GitHub) need synchronized, ready-to-paste copy that reinforces the exact same positioning without exposing non-public ventures (ALV, WhisperGuide, Manifest Movies, Circles) [F5].

## Hypothesis & Target Outcomes

Reframing `keolo.com` around **reliable delivery, architecture, and compliance-ready engineering leadership**—with AI-native product engineering positioned as a verified high-leverage capability rather than hype—and grounding every proof point in concrete career outcomes will increase buyer trust and discovery-call conversion among Seed-to-Series B software founders.

### Target Outcomes
- **Unified Positioning & Title**: Standardize the canonical title **"Fractional CTO & Partner at Aliveness Ventures"** across hero, header/footer, `/about/`, SEO metadata, and `/llms.txt` / `/llms-full.txt`.
- **Outcome-Driven Hero**: Lead with a crisp, ICP-resonant tagline (**"Turn your roadmap into reliable releases."**) and subhead framing clear technical direction, dependable delivery, and hands-on engineering leadership across regulated and AI-enabled software.
- **Verified Proof Grounding**: Attach every headline metric on the homepage and `/about/` to its concrete, verified engagement context (SMBX, Cylinder Health, JOYO, I.AM+, `mixpanel_client`, Feriati, THRONE) so buyers immediately see real receipts.
- **Subtle Executive Conversion Path**: Add a clean, low-friction *"When Teams Bring Me In"* / *"How I Work"* pathway on the homepage and structured, non-pricing engagement scopes on `/about/` (Platform & Delivery Diagnostic, Fractional CTO Retainer, Interim CTO, Executive Technical Advisor) paired with problem-oriented CTAs.
- **Executive-Scannable Case Studies**: Upgrade the 4 public project case studies (`joyo.md`, `evolve.md`, `global-peace-yes.md`, `riiu.md`) with consistent executive summary metadata (Role, Stage/Context, Timeline, Key Outcomes) and a subtle end-of-study CTA—while keeping non-public ventures (ALV, WhisperGuide, Manifest Movies, Circles) strictly confidential (represented only via safe, anonymized capability signals where appropriate).
- **Cross-Channel Consistency**: Deliver a companion positioning & profile copy artifact (`alv/changes/2026-12-01-completely-rethink-critique-pressure-test-and/external-profiles-copy.md`) with ready-to-paste LinkedIn headline, About section, Featured items, and GitHub profile README copy aligned 1:1 with `keolo.com`.

## Scope & Non-Goals

### In Scope
- Homepage (`src/pages/index.astro`, `src/components/DecipherText.astro`) hero positioning, verified proof strip, subtle ICP problem/engagement section, and CTA refinement.
- `/about/` (`src/content/pages/about.mdx`, `src/pages/about.astro`) positioning narrative, verified career wins table/highlights, structured engagement models (without public dollar pricing), and capabilities refresh.
- Public case studies (`src/pages/projects/index.astro`, `src/layouts/ProjectLayout.astro`, `src/content/projects/{joyo,evolve,global-peace-yes,riiu}.md`) executive metadata headers, outcome clarity, and contextual CTAs.
- Global metadata & machine-readable surfaces (`src/components/Footer.astro`, `src/components/Header.astro`, `src/pages/llms.txt.ts`, `src/pages/llms-full.txt.ts`, `src/pages/rss.xml.ts`).
- Companion ready-to-paste copy playbook for LinkedIn and GitHub (`external-profiles-copy.md`) inside the change directory.
- Automated verification via `vitest` (`src/lib/__tests__/site-build.test.ts`) and `astro build`.

### Out of Scope
- Publishing or naming confidential/non-public projects (ALV, WhisperGuide, Manifest Movies, Circles) on `keolo.com`.
- Publishing public dollar pricing tables or automated billing/checkout flows.
- Redesigning the Catppuccin color theme, typography stack, or Hero ASCII background animations.
- Directly mutating LinkedIn or GitHub via external APIs (delivered as ready-to-paste Markdown copy instead).

## Success Metrics

| Metric | Baseline | Target | Verification |
|---|---|---|---|
| Title consistency across site | 3 conflicting variants | 1 canonical title everywhere | Automated build HTML assertions in `site-build.test.ts` |
| Attributed proof points on homepage | 0 of 4 cards attributed | 4 of 4 cards grounded in concrete engagements | Automated build HTML assertions + manual copy review |
| Confidential project leakage | N/A | 0 occurrences of non-public project names in built `dist/` | Automated negative regex check in `site-build.test.ts` |
| Structured engagement models on `/about/` | Mermaid diagram only | 4 structured scopes (Diagnostic, Fractional, Interim, Advisor) with CTA | Automated build HTML assertions |
| Build & test health | Passing | `npm test` + `npm run build` 100% green | CI / local test suite |

## Evidence Sources

- **[F1]** Live codebase audit of `src/pages/index.astro`, `src/components/DecipherText.astro`, `src/content/pages/about.mdx`, `src/pages/about.astro`, `src/components/Footer.astro`, and `src/pages/llms.txt.ts`.
- **[F2]** Buyer-side Fractional CTO positioning critique & evidence boundary review (attached in initial change intake).
- **[F3]** Verified executive resumes (`Keolo-Keagy-Resume-Fractional-CTO.md`, `Keolo-Keagy-Resume.md`) documenting SMBX, Cylinder Health, I.AM+, Feriati, THRONE, Aliveness Ventures, McKinsey/MIT, and `mixpanel_client` (4M+ downloads).
- **[F4]** Public case studies (`src/content/projects/joyo.md`, `evolve.md`, `global-peace-yes.md`, `riiu.md`) and `src/layouts/ProjectLayout.astro`.
- **[F5]** Confidentiality boundary for non-public ventures (ALV, WhisperGuide, Manifest Movies, Circles) and external profile alignment goals (LinkedIn, GitHub).

