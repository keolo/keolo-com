---
id: "design:2026-12-03-a-case-study-for-whisperguide-ensure-it-lacks"
title: "Technical Design: Project Case Study: WhisperGuide"
status: "draft"
tier: "standard"
created: "2026-12-03"
owner: "keolo"
parent: "none"
related: []
---

# Technical Design: Project Case Study: WhisperGuide

## Architecture Overview

The WhisperGuide case study documents a real-time group audio and video platform created for guided meditation, breathwork, and somatic facilitation. The system solves the acoustic and ergonomic shortcomings of standard video conferencing by establishing two independent audio streams and an instant server-side private whisper channel.

```mermaid
flowchart TD
    subgraph FACILITATOR["Facilitator Studio"]
        MIC["Vocal Guidance\n(Clear speech microphone)"]
        MUSIC["High-Fidelity Music\n(Uncompressed stereo audio)"]
    end

    subgraph ENGINE["Real-Time Audio Server"]
        ROUTER["Smart Audio Router\n• Voice & music separated\n• Server-side whisper switching\n• Sub-100ms instant redirection"]
    end

    subgraph PARTICIPANTS["Session Participants"]
        TARGET["Selected Participant\n(Hears continuous music +\nprivate 1:1 facilitator whisper)"]
        ROOM["Rest of the Room\n(Hears continuous music +\nzero whisper interruption)"]
    end

    MIC --> ROUTER
    MUSIC --> ROUTER
    ROUTER -- "Private whisper link" --> TARGET
    ROUTER -- "Continuous stereo music" --> TARGET
    ROUTER -- "Continuous stereo music" --> ROOM

    style FACILITATOR fill:#303446,stroke:#8caaee,stroke-width:1.5px,color:#8caaee
    style ENGINE fill:#303446,stroke:#ca9ee6,stroke-width:1.5px,color:#ca9ee6
    style PARTICIPANTS fill:#303446,stroke:#a6d189,stroke-width:1.5px,color:#a6d189
```

---

## Content Model & Frontmatter Schema

The case study is authored in `src/content/projects/whisperguide.md` matching the `projects` Content Collection schema defined in `src/content.config.ts`:

```typescript
// Astro Content Collection Schema (src/content.config.ts)
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    draft: z.boolean().default(false),
    weight: z.number().default(100),
    tags: z.array(z.string()).default([]),
    cover: z
      .object({
        image: z.string(),
        alt: z.string().optional(),
      })
      .optional(),
    gallery: z.array(galleryItemSchema).default([]),
    showtoc: z.boolean().optional(),
    role: z.string().optional(),
    stage: z.string().optional(),
    timeline: z.string().optional(),
    outcome: z.string().optional(),
  }),
});
```

### Frontmatter Configuration for `whisperguide.md`:
```yaml
---
title: 'WhisperGuide'
description: 'Architected a real-time audio platform for guided breathwork with private 1:1 whispering and uninterrupted stereo music.'
draft: false
weight: 25
showtoc: false
role: 'Fractional CTO & Systems Architect'
stage: 'Real-Time Audio · Somatics & Wellness'
timeline: '8 Weeks'
outcome: 'Engineered sub-100ms private whisper routing and zero-touch audio for live group breathwork sessions'
tags:
  - 'Real-Time Audio'
  - 'Fractional CTO'
  - 'Systems Architecture'
  - 'Media Streaming'
  - 'WebRTC'
---
```

---

## Plain-Language & Confidentiality Boundary Matrix

To satisfy the user requirement ("Ensure it lacks sensitive information and jargon"), the following translation and boundary matrix guides all prose, diagrams, and metadata:

### 1. Plain-Language Translation (Eliminating Jargon)

| Technical / Telecom Jargon | Plain-Language Replacement in Case Study | Why This Matters to Clients |
| :--- | :--- | :--- |
| *Selective Forwarding Unit (SFU) track subscription* | **Server-side audio routing** | Clarifies that audio is switched instantly in the cloud rather than taxing the user's device. |
| *SDP offer/answer renegotiation* | **Instant switching without re-establishing the call** | Explains why whispering feels like a gentle tap on the shoulder rather than a stuttering restart. |
| *Bypassing Acoustic Echo Cancellation (AEC), Noise Suppression (NS), and AGC* | **Separating voice from music so instruments play in studio-grade stereo** | Focuses on the sonic beauty and emotion of the breathwork journey instead of browser DSP filters. |
| *Sub-100ms server packet forwarding latency* | **Sub-second, instant whisper transitions** | Communicates responsive, natural human communication without technical packet metrics. |
| *DataChannel signaling fallback vs WebSocket timeouts* | **Resilient connections that stay alive through 90-minute sessions** | Assures founders that sessions won't drop mid-ceremony when phones lock their screens. |
| *Screen Wake Lock & native HTML5 audio DOM binding* | **Zero-touch listening: audio keeps playing even when phones sleep** | Highlights the essential user ergonomics for people lying down with closed eyes. |

### 2. Confidentiality Sanitization (Protecting Sensitive Information)

| Category | Source Data in Workspace | Public Case Study Treatment | Strictly Prohibited Content |
| :--- | :--- | :--- | :--- |
| **Identities** | Individual contractors and developers (e.g. Dima) | Framing around Keolo's role as Fractional CTO leading the architectural turnaround | Zero personal contractor names, individual email addresses, or personal LinkedIn profiles |
| **Commercial Terms** | SOW-001 milestone fees, payment terms (Net-15), pass-through infrastructure caps | High-level delivery timeline ("8 Weeks", milestone-gated clean-room implementation) | Zero dollar amounts, fee schedules, billing rates, or payment terms |
| **Internal Repos** | `~/repos/whisperguide/workspace`, internal Git commit hashes | General architectural patterns and public-safe technical design | Zero local filesystem paths (`~/repos/`, `/Users/`) or private GitHub org URLs |
| **Corporate Partners** | Unannounced commercial pilot partners or hardware manufacturers | "Facilitators of somatic, meditation, and breathwork sessions" | Zero unannounced enterprise customer names or unconfirmed hardware manufacturer partnerships |

---

## Site Integration Seams

```mermaid
flowchart LR
    SRC["src/content/projects/whisperguide.md"] --> LIB["src/lib/content.ts\n(getPublishedProjects)"]
    LIB --> PAGE["src/pages/projects/[slug].astro\n(/projects/whisperguide/)"]
    LIB --> CATALOG["src/pages/projects/index.astro\n(Case Studies Grid)"]
    LIB --> HOME["src/pages/index.astro\n(Selected Projects)"]
    LIB --> LLMS["/llms.txt &\n/llms-full.txt"]
    PELE["src/lib/pele-diagrams.ts"] --> PAGE
```

1. **Routing Seam (`src/pages/projects/[slug].astro`)**:
   Automatically generates `/projects/whisperguide/` using `ProjectLayout.astro`. Renders the executive summary metadata grid, formatted prose sections, and build-time diagrams.
2. **Catalog Index Seam (`src/pages/projects/index.astro`)**:
   Displays WhisperGuide alongside other featured projects (`Alveron`, `Evolve`, `JOYO`, `Global Peace Yes`, `Riiu`).
3. **Homepage Seam (`src/pages/index.astro`)**:
   Presents WhisperGuide in the featured projects grid.
4. **Machine-Readable LLM Index Seams (`/llms.txt`, `/llms-full.txt`)**:
   Automatically ingests the concise summary and full text of the case study for AI search engines.
5. **Static Pele Diagram Pipeline (`src/lib/pele-diagrams.ts`)**:
   Pre-renders all Mermaid blocks into static inline SVGs at build time. Zero client-side JavaScript or layout shift.
6. **Test Suite Seam (`src/lib/__tests__/site-build.test.ts`)**:
   Updates the test suite to verify WhisperGuide case study presence and content integrity, while maintaining strict confidentiality checks for client names, financial numbers, and other private projects.

---

## Key Narrative Structure

The case study will follow this clean, accessible structure:

1. **Headline & Executive Summary**: Introducing WhisperGuide as a real-time audio platform for guided breathwork and meditation.
2. **The Human Challenge**: The friction of standard conferencing tools—how participants lie supine with eyes closed, unable to touch devices, and how Zoom/Meet crush music fidelity and require disruptive breakout rooms.
3. **The Clean-Room Rebuild**: Stepping in as Fractional CTO & Systems Architect to rescue a stalled initial attempt and deliver a rock-solid, production-ready architecture in 8 weeks.
4. **How It Works (In Plain English)**:
   - *Two Parallel Audio Lanes*: Keeping vocal guidance crystal clear while preserving full stereo music and live acoustic instruments.
   - *Instant Private Whispering*: Routing 1:1 whispers at the server level in under 100 milliseconds without dropping the stream or alerting others.
   - *Zero-Touch Participant Ergonomics*: Audio that plays reliably through 90-minute sessions even when participants lock their phones or switch between Wi-Fi and mobile networks.
5. **Measurable Outcomes**: Successful live multi-location testing across iPhones, Android devices, Macs, and PCs, with 0% whisper leakage and unbroken musical immersion.
6. **Next-Step CTA**: The standard executive consultation trigger ("Talk Through Your Priorities").

---

## Quality Verification & Test Plan

1. **Astro Schema & Build Verification**:
   - Run `pnpm run check` to verify TypeScript types and Content Collection schema conformance.
   - Run `pnpm run build` to confirm clean static asset generation and build-time SVG compilation.
2. **Sanitization & Confidentiality Test**:
   - Update `src/lib/__tests__/site-build.test.ts` to assert zero confidential names, financial figures, or local paths appear in `whisperguide.md` or compiled HTML output.
3. **Pele Build-Time SVG Verification**:
   - Confirm diagrams render as inline `<svg>` elements inside `<figure class="mermaid-diagram pele">` with no client scripts.
4. **Deterministic Gate Audit**:
   - Execute `alv gate check dor alv/changes/2026-12-03-a-case-study-for-whisperguide-ensure-it-lacks` to verify full compliance across Layers 1, 2, and 3.
