---
id: "spec:2026-12-03-a-case-study-for-whisperguide-ensure-it-lacks"
title: "Project Case Study: WhisperGuide (Real-Time Audio for Guided Breathwork)"
status: "draft"
tier: "standard"
created: "2026-12-03"
owner: "keolo"
parent: "none"
related: []
---

# Behavioral Specification: Project Case Study: WhisperGuide (Real-Time Audio for Guided Breathwork)

## Overview

This specification establishes the observable behaviors, content requirements, sanitization boundaries, and plain-language standards for publishing the **WhisperGuide** project case study on `keolo.com`.

WhisperGuide is a browser-based, real-time group audio and video platform engineered for somatic practitioners, meditation guides, and breathwork facilitators. The platform solves a fundamental limitation of standard conferencing tools: allowing a facilitator to whisper private, one-on-one reassurance to a specific participant while preserving continuous, studio-quality background music for everyone else in the room.

The case study lives in `src/content/projects/whisperguide.md`, adheres strictly to the Astro Content Collection schema in `src/content.config.ts`, avoids alienating telecommunications jargon in favor of clear human-centered explanations, enforces an airtight confidentiality boundary, and compiles clean build-time Pele SVG diagrams with zero client-side JavaScript.

---

## Requirements & Scenarios

### Scenario 1: Case Study Content Rendering & Executive Metadata Conformance
- **Given** the case study file `src/content/projects/whisperguide.md` exists with valid Astro Content Collection frontmatter (`title: 'WhisperGuide'`, `description: '...'`, `weight: 25`, `draft: false`, `role: 'Fractional CTO & Systems Architect'`, `stage: 'Real-Time Audio · Somatics & Wellness'`, `timeline: '8 Weeks'`, `outcome: 'Delivered private 1:1 whisper routing and studio-grade stereo music for live breathwork sessions'`, `tags: [...]`)
- **When** the Astro site runs `pnpm run build` or runs in development mode
- **Then** the page route `/projects/whisperguide/` is generated and rendered through `src/layouts/ProjectLayout.astro`,
- **And** the page displays the four-part executive metadata grid (`Role`, `Stage / Domain`, `Timeline`, `Key Outcome`),
- **And** `pnpm run check` (`astro check`) completes with zero schema or type errors.

### Scenario 2: Public-Safe Confidentiality & Sanitization Boundary
- **Given** source materials in `~/repos/whisperguide/workspace` contain commercial milestone contracts, fee schedules, Net-15 payment terms, individual contractor names, and local workspace paths
- **When** `src/content/projects/whisperguide.md` and compiled production HTML outputs (`dist/projects/whisperguide/index.html`, `dist/llms.txt`, `dist/llms-full.txt`) are inspected
- **Then** zero occurrences of private billing terms, milestone dollar amounts, or financial fee structures appear,
- **And** zero personal contractor names, individual email addresses, or unannounced corporate partner names are published,
- **And** zero references to local development paths (`~/repos/`, `/Users/`) or internal issue tracking keys appear in the prose or diagrams,
- **And** automated test assertions in `src/lib/__tests__/site-build.test.ts` verify the sanitization boundary deterministically.

### Scenario 3: Plain-Language Storytelling & Jargon Elimination
- **Given** the underlying engineering platform incorporates complex WebRTC, media server, audio filter, and socket technologies
- **When** a prospective startup founder, executive, or non-technical buyer reads `/projects/whisperguide/`
- **Then** the narrative explains technical problems and solutions in conversational, human-centered language without alienating telecom acronyms (such as SDP renegotiation, ICE candidates, RTP downsampling, or AEC/NS filter bypass),
- **And** the core user challenge is articulated clearly: participants lie down with headphones and closed eyes, making device interaction impossible during sessions,
- **And** the architectural solution is explained through intuitive metaphors: two separate audio lanes (voice and music) and instant server-side private whispering that behaves like leaning over to whisper in someone's ear without interrupting the room.

### Scenario 4: Build-Time Pele SVG Architecture Diagrams
- **Given** `src/content/projects/whisperguide.md` contains fenced ` ```mermaid ` code blocks illustrating the parallel audio streams and server-side private whisper routing
- **When** `pnpm run build` executes the Pele diagram compiler plugin (`src/lib/pele-diagrams.ts`)
- **Then** each diagram block compiles into an inline `<svg>` inside `<figure class="mermaid-diagram pele">`,
- **And** zero client-side Mermaid or Pele script tags are loaded in the browser,
- **And** diagrams render responsively on mobile displays (375px) and high-resolution desktop viewports using the site's Catppuccin color scheme.

### Scenario 5: Portfolio Catalog Syndication & LLM Discoverability
- **Given** the WhisperGuide case study is published (`draft: false`)
- **When** a user visits `/projects/` or the homepage `/`, or an AI crawler accesses `/llms.txt` and `/llms-full.txt`
- **Then** WhisperGuide appears in the project showcase grid with its executive title, summary, and direct link,
- **And** `/llms.txt` includes a concise plain-text entry for WhisperGuide,
- **And** `/llms-full.txt` embeds the full Markdown body of the case study for LLM context ingestion,
- **And** the page includes valid OpenGraph, Twitter card, and JSON-LD structured metadata.

### Scenario 6: Quality Gates & Automated Verification
- **Given** the change specification and implementation files are staged in the workspace
- **When** an engineer runs `alv gate check dor alv/changes/2026-12-03-a-case-study-for-whisperguide-ensure-it-lacks` and `pnpm run test`
- **Then** the gate verification engine evaluates all deterministic Layer 1, 2, and 3 criteria and returns status `[PASS]`,
- **And** Vitest test suites in `src/lib/__tests__/site-build.test.ts` pass with zero failures.

---

## Appendix A: Decision Log

| Decision Branch | Context & Problem | Selected Option & Decision | Consequences & Rationale |
| :--- | :--- | :--- | :--- |
| **Branch 1 (Tone & Jargon Elimination)** | Real-time audio systems often overwhelm readers with dense telecommunications jargon (SFU, SDP, ICE, RTP, Opus, AEC, NS), alienating non-specialist founders and executives. | Write the case study in clear, engaging, plain English. Explain technical mechanisms through intuitive metaphors (e.g. parallel audio lanes, instant server-side whispering, zero-touch experience). | Keeps executive buyers focused on product value, user experience, and architectural clarity rather than low-level networking minutiae, while establishing deep technical credibility. |
| **Branch 2 (Confidentiality & Client Sanitization)** | Source materials contain private contractor identities, commercial milestone terms, and local repository paths that cannot be made public. | Strictly sanitize all personal names, internal repository paths, and financial specifics. Frame the narrative around Keolo's role as Fractional CTO leading a clean-room architectural turnaround. | Fully protects client IP and confidential commercial terms while highlighting high-impact technical leadership and successful multi-device real-world validation. |
| **Branch 3 (Visual Communication & Diagram Architecture)** | Real-time audio routing is hard to grasp through text alone, but client-side diagram scripts add heavy bundle overhead and layout shifts. | Pre-render two clean Mermaid flowcharts at build time into static inline SVGs using Pele (`src/lib/pele-diagrams.ts`). | Delivers instant visual comprehension with zero client-side JavaScript, zero layout shifts, and full compatibility with mobile devices and plain-text LLM scrapers. |
| **Branch 4 (Asset Strategy & Responsive Layout)** | As an early-stage wellness platform, high-resolution lifestyle photography is proprietary and unsuited for public release; missing image assets could cause broken UI carousels. | Set `gallery: []` in frontmatter and leverage `ProjectLayout.astro`'s clean fallback, using typography, metadata badges, and inline SVG diagrams as primary visuals. | Guarantees resilient responsive presentation across mobile and desktop without broken image boxes, layout jumps, or unstyled UI containers. |
