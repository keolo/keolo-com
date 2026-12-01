---
id: "design:2026-12-01-completely-rethink-critique-pressure-test-and"
title: "Design: Fractional CTO Positioning, Content Architecture & Proof-Point Refactor"
status: "draft"
tier: "standard"
created: "2026-12-01"
owner: "keolo"
parent: "none"
related:
  - "proposal:2026-12-01-completely-rethink-critique-pressure-test-and"
  - "spec:2026-12-01-completely-rethink-critique-pressure-test-and"
  - "tasks:2026-12-01-completely-rethink-critique-pressure-test-and"
---

# Design: Fractional CTO Positioning, Content Architecture & Proof-Point Refactor

## 1. Architecture & Information Flow

This refactor operates strictly at the content, schema, component-copy, and layout-composition layer of the existing Astro 7 + Tailwind CSS v4 + Catppuccin Macchiato static site (`keolo.com`). No visual theme tokens, animations, or third-party dependencies are replaced.

```mermaid
flowchart TD
    Home["/ (src/pages/index.astro)"]
    Hero["Hero Card + DecipherText.astro\nTagline: Turn your roadmap into reliable releases."]
    Triggers["Subtle ICP Bridge:\nWhen Teams Bring Me In (4 Triggers)"]
    ProjectsIdx["/projects/ & Selected Work\nExecutive Metadata + Outcomes"]
    ProjectDetail["/projects/[slug]/ (ProjectLayout.astro)\nRole | Stage | Timeline | Outcome + CTA"]
    About["/about/ (about.mdx + about.astro)\nVerified Track Record + 4 Engagement Models"]
    Machine["/llms.txt, /llms-full.txt, Footer, SEOHead\nCanonical Title & Positioning Sync"]
    External["external-profiles-copy.md\nLinkedIn & GitHub Ready-to-Paste Playbook"]

    Home --> Hero
    Home --> Triggers
    Home --> ProjectsIdx
    Triggers --> About
    ProjectsIdx --> ProjectDetail
    ProjectDetail --> About
    Home -.-> Machine
    About -.-> Machine
    About -.-> External
```

## 2. Canonical Brand & Positioning Matrix

| Surface | File(s) | Exact Target Copy / Pattern |
|---|---|---|
| Canonical Title | `DecipherText.astro`, `Footer.astro`, `about.mdx`, `about.astro`, `llms.txt.ts`, `llms-full.txt.ts`, `index.astro` | **Fractional CTO & Partner at Aliveness Ventures** |
| Hero Badge | `src/pages/index.astro` | `Fractional CTO & Partner` • `Delivery, Architecture & Compliance` |
| Hero Tagline (`DecipherText`) | `src/components/DecipherText.astro` | Line 1: `Turn your roadmap into reliable releases.`<br/>Line 2: `Fractional CTO & Partner at Aliveness Ventures — 20+ years shipping secure, scalable software.` |
| Primary CTA | `src/pages/index.astro`, `ProjectLayout.astro`, `about.mdx` | `Talk Through Your Priorities →` (links to existing Google Calendar booking URL) |
| Secondary CTA | `src/pages/index.astro` | `How I Work & Engagement Models` (links to `/about/#engagement-models`) |
| Meta Description (`/`) | `src/pages/index.astro` | `Fractional CTO & Partner at Aliveness Ventures. Helping growth-stage software teams turn ambitious product roadmaps into secure, reliable releases.` |
| Meta Description (`/about/`) | `src/pages/about.astro` | `Fractional CTO & Partner at Aliveness Ventures. Verified delivery, scaling, and compliance leadership across HealthTech, FinTech, SaaS, and AI-enabled products.` |

## 3. Verified Proof-Point Attribution Design

Replace ungrounded homepage highlight cards (`highlights` array in `src/pages/index.astro`) with four attributed proof cards preserving the existing 4 Catppuccin accent tokens (`text-ctp-blue`, `text-ctp-teal`, `text-ctp-mauve`, `text-ctp-peach`):

1. **Delivery Velocity** (`text-ctp-blue`): `4× release velocity & −30% defects at SMBX (1×→4×/mo); 25+ MVPs & 4M+ OSS downloads (mixpanel_client)`
2. **Team Scaling** (`text-ctp-teal`): `Scaled engineering orgs 0→30 (<1% attrition) across Seed–Series C (Cylinder Health 10→30, SMBX 5→20)`
3. **First-Audit Compliance** (`text-ctp-mauve`): `Passed HITRUST, SOC 2 Type II, HIPAA & WCAG 2.1 AA on first audit at Cylinder Health, unlocking $MM pipeline`
4. **AI & Exit-Grade Systems** (`text-ctp-peach`): `Tech behind 5 startup exits (incl. I.AM+ AI pipelines at millions of records/day) & 6-month 0→1 AI launch for JOYO`

## 4. Subtle ICP Qualification & Engagement Models

### Homepage: "When Teams Bring Me In" (`src/pages/index.astro`)
Placed cleanly between **Selected Work (Projects)** and **Latest Posts** (or directly above Track Record) as a compact 2×2 card grid using existing `bg-ctp-surface0 border border-ctp-surface1 rounded-2xl p-6` styling:
1. **Roadmaps slipping or releases unpredictable** — Establish weekly release cadences, architecture guardrails, and clear technical ownership.
2. **Enterprise security & compliance pressure** — Prepare platforms and teams for first-audit SOC 2, HIPAA, HITRUST, and GDPR readiness without freezing product velocity.
3. **Scaling past the founding team** — Grow remote engineering orgs from 5 to 30+ with strong hiring bars, pragmatic team topologies, and `<1%` attrition.
4. **Shipping 0→1 or AI-enabled products** — Move from slide deck or prototype to production-ready architecture and lean senior pods without burning runway.

Includes a single subtle link below the grid: `Explore engagement models on About →` (`/about/#engagement-models`).

### `/about/`: Structured Engagement Models (`src/content/pages/about.mdx`)
Keep the existing testimonial carousel and leadership style (tightened for voice), add a concise **Verified Track Record** summary table (Cylinder Health, SMBX, I.AM+, JOYO / Aliveness Ventures, Feriati, THRONE, McKinsey/MIT), and upgrade `## Engagement models` (with anchor `#engagement-models`) into 4 clean structured blocks **without public dollar pricing**:
- **Platform & Delivery Diagnostic** — *Ideal for*: Founders needing an objective 2–4 week audit of architecture, release bottlenecks, compliance gaps, or pilot readiness (similar to the Evolve diagnostic). *Outcome*: Prioritized remediation roadmap and executive decision brief.
- **Fractional CTO Retainer** — *Ideal for*: Seed–Series B teams needing ongoing senior technical leadership (architecture, delivery cadence, hiring, board/investor alignment) before a full-time CTO hire. *Cadence*: Part-time embedded leadership.
- **Interim CTO** — *Ideal for*: High-stakes transitions, leadership gaps, or critical launch/audit windows requiring full-time executive ownership and clean handoff to a permanent hire.
- **Executive Technical Advisor** — *Ideal for*: Founders and engineering leaders seeking periodic architecture reviews, due diligence prep, or AI-native engineering strategy.

## 5. Project Case Study Schema & Layout Extension

Extend `projects` collection schema in `src/content.config.ts` with optional, backward-compatible executive metadata fields:
```ts
role: z.string().optional(),
stage: z.string().optional(),
timeline: z.string().optional(),
outcome: z.string().optional(),
```
- `src/pages/projects/[slug].astro` passes `role`, `stage`, `timeline`, and `outcome` into `ProjectLayout.astro`.
- `src/layouts/ProjectLayout.astro` renders a clean 4-column responsive metadata strip inside `<header>` whenever at least one field is present, ensuring buyers see Role, Stage/Domain, Timeline, and Outcome above the fold without interacting with the image carousel.
- `src/pages/projects/index.astro` displays the `role` badge and concise `outcome` line on each project card.
- Update frontmatter and body clarity in `joyo.md`, `evolve.md`, `global-peace-yes.md`, and `riiu.md` strictly using verified facts already present in each case study and resume.
- Upgrade the bottom CTA in `ProjectLayout.astro` to a problem-oriented executive prompt (*"Navigating a similar technical inflection point?"* → `Talk Through Your Priorities →`).

## 6. Confidentiality & Evidence Guardrails

- **Hard Negative Boundary**: None of the non-public project names (`WhisperGuide`, `Manifest Movies`, `Willow`, `Circles`, `circles-love`) may appear in `src/` or `dist/`.
- **Safe Anonymized Capability Framing**: Modern engineering practices (spec-driven development, AI harnesses, meta-repo architectures, Go/ConnectRPC/Agent Platform/Pulumi) are surfaced strictly through already-published technical essays and generic capability descriptions.
- **Verification**: Add automated assertions in `src/lib/__tests__/site-build.test.ts` that scan all built files in `dist/` (HTML, `llms.txt`, `llms-full.txt`, `rss.xml`) to verify:
  1. Canonical title `"Fractional CTO & Partner"` is present and legacy conflicting titles (`"Partner & CTO"`, `"Managing Partner & Fractional CTO"`) are absent.
  2. Attributed proof points (`SMBX`, `Cylinder Health`, `mixpanel_client`, `JOYO`) appear on the homepage.
  3. Structured engagement model headings appear on `/about/` and no dollar signs (`$`) appear in the engagement models section.
  4. Zero occurrences of confidential project identifiers (`whisperguide`, `manifest movies`, `circles-love`) exist anywhere in `dist/`.

## 7. Companion External Profile Playbook

Author `alv/changes/2026-12-01-completely-rethink-critique-pressure-test-and/external-profiles-copy.md` with ready-to-paste sections for:
- **LinkedIn**: Headline (≤220 chars), About section (founder-focused, grounded in SMBX/Cylinder/JOYO/I.AM+ wins), Experience bullet refinements, and Featured links strategy.
- **GitHub (`github.com/keolo`)**: Bio, Profile README (`keolo/keolo/README.md`) highlighting `mixpanel_client` (4M+ downloads), Go/Python/Cloud/AI engineering focus, and repository pinning recommendations.
