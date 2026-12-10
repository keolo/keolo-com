---
id: "spec:2026-12-01-completely-rethink-critique-pressure-test-and"
title: "Behavioral Specification: Fractional CTO Positioning, Content Architecture & Proof-Point Refactor"
status: "draft"
tier: "standard"
created: "2026-12-01"
owner: "keolo"
parent: "none"
related:
  - "proposal:2026-12-01-completely-rethink-critique-pressure-test-and"
  - "design:2026-12-01-completely-rethink-critique-pressure-test-and"
  - "tasks:2026-12-01-completely-rethink-critique-pressure-test-and"
---

# Specification: Fractional CTO Positioning, Content Architecture & Proof-Point Refactor

## Problem & Intent

Rethink, pressure-test, and refactor `keolo.com`'s executive positioning, copy, information architecture, and proof points so Seed-to-Series B software founders immediately recognize Keolo as a high-trust **Fractional CTO & Partner at Aliveness Ventures** who turns ambitious product roadmaps into secure, reliable releases—backed by verified career outcomes (SMBX, Cylinder Health, JOYO, I.AM+, `mixpanel_client`, Feriati, THRONE) and subtly guiding ICPs into structured engagement pathways without exposing confidential/non-public ventures.

---

## Requirements & Behavioral Scenarios

### Scenario 1: Canonical Executive Title & Positioning Consistency Across All Surfaces
- **Given** a prospective founder, investor, or LLM crawler visits `/`, `/about/`, `/projects/`, `/llms.txt`, or `/llms-full.txt`
- **When** the page or plain-text endpoint renders
- **Then** every brand attribution uses the exact canonical title **"Fractional CTO & Partner at Aliveness Ventures"** (or **"Fractional CTO & Partner"** where Aliveness Ventures is linked immediately adjacent)
- **And** zero legacy conflicting variants (`"Partner & CTO"`, `"Managing Partner & Fractional CTO"`) remain in rendered HTML, SEO `<meta name="description">`, footer markup, or `/llms.txt`
- **And** the primary positioning leads with reliable product delivery, architecture, and compliance-ready engineering leadership, presenting AI-native engineering as a proven capability rather than an unsubstantiated transformation promise.

### Scenario 2: Outcome-Driven Homepage Hero & Verified Proof Strip
- **Given** a visitor lands on the homepage (`/`)
- **When** the hero card and proof highlights render
- **Then** the hero badge, `DecipherText` tagline, and subhead communicate the outcome-driven positioning (**"Turn your roadmap into reliable releases."**) and clear target audience (growth-stage software teams in regulated and AI-enabled domains)
- **And** the hero preserves the existing Catppuccin Macchiato visual aesthetic, `HeroAsciiBackground`, `DecipherText` reveal animation (with `<noscript>` and `prefers-reduced-motion` parity), and primary/secondary CTA buttons
- **And** each of the 4 proof highlight cards attaches its headline metric to concrete, verified engagement context:
  - **Delivery Velocity**: `4× release velocity` & `−30% defects` (SMBX, 1×→4×/mo); `25+ MVPs` & `4M+ OSS downloads` (`mixpanel_client`)
  - **Team Scaling**: `0→30 engineers` (`<1% attrition`) across Seed–Series C (Cylinder Health 10→30, SMBX 5→20)
  - **Compliance & Trust**: First-audit `HITRUST, SOC 2 Type II, HIPAA & WCAG 2.1 AA` (Cylinder Health, unlocking $MM pipeline)
  - **AI & Exit-Grade Systems**: `5 startup exits` (incl. I.AM+ AI pipelines at millions of records/day) & 6-month 0→1 AI launch (JOYO, trusted by MIT)

### Scenario 3: Subtle ICP Qualification & Engagement Pathway on Homepage and `/about/`
- **Given** a founder evaluating whether Keolo fits their current technical bottleneck browses `/` or `/about/`
- **When** they scroll past the hero and proof strip on `/`
- **Then** they encounter a concise, executive **"When Teams Bring Me In"** section highlighting 4 concrete buyer triggers (slipping roadmaps / unpredictable releases, preparing for enterprise security/compliance audits, scaling from early team to 10–30+ engineers, or shipping a 0→1 AI-enabled product without burning runway) with a subtle link to `/about/#engagement-models` and a low-friction discovery call CTA
- **And** on `/about/`, the **"Engagement Models"** section presents 4 structured engagement scopes—**Platform & Delivery Diagnostic**, **Fractional CTO Retainer**, **Interim CTO**, and **Executive Technical Advisor**—each specifying ideal stage, focus areas, and cadence
- **And** zero public dollar pricing figures appear anywhere on `/` or `/about/`.

### Scenario 4: Executive-Scannable Case Studies with Clear Outcomes & Contextual CTAs
- **Given** a buyer clicks any public project card on `/` or `/projects/` (`JOYO`, `Evolve`, `Global Peace Yes`, `Riiu`)
- **When** the project detail page (`/projects/<slug>/`) renders
- **Then** the top of the case study displays a scannable executive metadata strip (Role, Stage/Domain, Timeline, and Key Outcome) without requiring interaction with a carousel to read results
- **And** the `/projects/` index cards clearly surface role and primary outcome alongside the description
- **And** each case study concludes with a subtle, problem-oriented CTA inviting founders facing a similar inflection point to book a conversation.

### Scenario 5: Strict Confidentiality Boundary for Non-Public Projects
- **Given** Keolo's active non-public builds (ALV, WhisperGuide, Manifest Movies / Willow, Circles) inform his modern engineering capabilities (meta-repo architecture, spec-driven AI harnesses, Go/ConnectRPC/Agent Platform/Pulumi)
- **When** `keolo.com` is built (`npm run build`) and all HTML, RSS, and `llms*.txt` artifacts in `dist/` are inspected
- **Then** zero confidential or non-public project names (`WhisperGuide`, `Manifest Movies`, `Willow`, `Circles`, `circles-love`) appear anywhere in the public site build output
- **And** AI-native product engineering capabilities are referenced only through safe, anonymized capability language or already-published blog posts (e.g., spec-driven development, AI harnesses vs. guardrails, meta-repo architecture).

### Scenario 6: Synchronized External Profile Copy Artifact (LinkedIn & GitHub)
- **Given** Keolo needs LinkedIn (`linkedin.com/in/keolo`) and GitHub (`github.com/keolo`) to reinforce the exact same positioning as `keolo.com`
- **When** planning and implementation complete
- **Then** a ready-to-paste Markdown playbook (`alv/changes/2026-12-01-completely-rethink-critique-pressure-test-and/external-profiles-copy.md`) is produced containing:
  - LinkedIn Headline, About section, Experience highlights, and Featured section recommendations
  - GitHub Profile Bio, Profile README copy, and repository pinning/README recommendations
- **And** all claims in the external profile copy strictly match the verified evidence boundary and canonical title (`Fractional CTO & Partner at Aliveness Ventures`), with zero non-public project leaks.

### Scenario 7: Static Build Integrity, Accessibility & Regression Safety
- **Given** all copy, layout, and component refactors are applied
- **When** `npm test` and `npm run build` execute
- **Then** all existing and newly added Vitest assertions pass (`site-build.test.ts` verifying canonical title, zero legacy conflicting titles, grounded proof points, structured engagement models, and zero confidential project leaks)
- **And** `astro build` completes cleanly with zero TypeScript, MDX, or Pele/Mermaid diagram errors, preserving existing Catppuccin styling, WCAG AA contrast, and `prefers-reduced-motion` behavior.

---

## Appendix A: Decision Log

| # | Decision | Selected Option | Rationale |
|---|---|---|---|
| D1 | Planning Mode & Tier | Full Mode (`tier: standard`) | Multi-page IA, positioning, case study, and metadata refactor warrants full `proposal.md`, `spec.md`, `design.md`, and `tasks.md` rigor. |
| D2 | Primary Positioning Angle | Reliable Delivery & Compliance-Ready Leadership (AI as proven multiplier) | Grounds positioning in verified wins (SMBX 4× velocity, Cylinder Health first-audit HITRUST/SOC 2/HIPAA, 5 exits, JOYO 6-month AI launch) without over-promising unsubstantiated AI hype. |
| D3 | Canonical Executive Title | `Fractional CTO & Partner at Aliveness Ventures` | Eliminates current 3-way title drift across homepage hero, footer, `/about/`, and `/llms.txt`. |
| D4 | Non-Public Projects & External Profiles | Site refactor + safe anonymized capability signals + companion LinkedIn/GitHub copy doc | Protects stealth/client confidentiality while keeping public profiles synchronized with `keolo.com`. |
| D5 | Homepage ICP Conversion Path | Outcome-driven tagline (`Turn your roadmap into reliable releases.`) + subtle *"When Teams Bring Me In"* pathway | Guides ICPs smoothly toward services while preserving an authoritative, non-salesy executive aesthetic. |
| D6 | Engagement Models & Pricing | 4 structured scopes without public dollar pricing | Clarifies how engagements work (Diagnostic → Fractional → Interim → Advisor) while keeping pricing tailored to discovery context. |
| D7 | Headline Metric Attribution | Attach every headline metric directly to concrete engagement context | Converts skeptical founder/investor readers by replacing generic numbers with verifiable proof. |
