---
id: "proposal:2026-12-03-a-case-study-for-whisperguide-ensure-it-lacks"
title: "Project Case Study: WhisperGuide (Real-Time Audio for Guided Breathwork)"
status: "completed"
tier: "standard"
created: "2026-12-03"
owner: "keolo"
parent: "none"
related: []
archived_at: "2026-12-05"
---

# Proposal: Project Case Study: WhisperGuide (Real-Time Audio for Guided Breathwork)

## Problem Statement

`keolo.com` highlights Fractional CTO and systems architecture engagements across developer tools, neurotech biosensing, civic voting, mobile coaching, and live commerce [F1]. However, the current portfolio lacks an executive case study demonstrating mastery in real-time media delivery, low-latency audio routing, and human-centered ergonomics for immersive wellness and telehealth applications [F1, F2]:

1. **Missing real-time audio and media streaming anchor**: Founders building synchronous platforms (live education, interactive audio, remote health, guided wellness) look for concrete proof of technical leadership in high-fidelity streaming, multi-track audio pipelines, and resilient browser-based connections [F2, F3].
2. **Confidentiality and IP sanitization constraints**: Source materials in the client workspace (`~/repos/whisperguide/workspace`) contain confidential business arrangements, milestone fee structures, payment terms, individual contractor names, and internal repository paths that must be strictly quarantined from public disclosure [F2, F4].
3. **The pitfall of telecommunications jargon**: Real-time audio systems frequently get obscured behind impenetrable telecom jargon—such as Selective Forwarding Units (SFUs), SDP offer-answer negotiations, acoustic echo cancellation filters, and data channel socket fallbacks [F3, F5]. For prospective founders and executives, this jargon obscures what actually matters: solving the human problem, delivering a magical user experience, and creating a reliable, commercially viable product [F5].

## Hypothesis & Target Outcomes

Authoring and publishing an executive-grade, public-safe, and jargon-free case study (`src/content/projects/whisperguide.md`) will:

- Showcase Keolo's systems leadership in building high-reliability, real-time media products that solve delicate human-interaction problems [assumption: founders and executives evaluating a Fractional CTO value clear storytelling that links architectural decisions directly to user experience and product reliability].
- Demystify complex audio engineering into plain, accessible language—explaining how to stream studio-quality music alongside voice and whisper privately to a single participant without disrupting the rest of the room [assumption: translating low-level engineering trade-offs into plain language demonstrates executive clarity and builds client trust].
- Enforce strict confidentiality by stripping all internal billing terms, individual contractor names, and local repository references [F4].
- Adhere to the Astro Content Collection schema in `src/content.config.ts`, pre-render accessible Pele SVG diagrams at build time with zero client JavaScript, and integrate smoothly into the `/projects/` index, homepage, and AI search endpoints (`/llms.txt`, `/llms-full.txt`) [F1].

## Scope Tier & Boundaries

- **Tier**: `standard` (Full Mode — `proposal.md`, `spec.md`, `design.md`, `tasks.md`).
- **In Scope**:
  - Authoring `src/content/projects/whisperguide.md` adhering to the `projects` Content Collection schema (`title`, `description`, `role`, `stage`, `timeline`, `outcome`, `tags`, `cover`, `gallery: []`).
  - Framing the case study around Keolo's role as Fractional CTO & Systems Architect leading a clean-room architectural turnaround.
  - Articulating the core user challenge: guided breathwork participants rest with eyes closed and cannot handle clunky software prompts, while facilitators need to offer quiet, private guidance without breaking the group's musical immersion.
  - Explaining the technical architecture in plain, accessible language (parallel voice and music streams, instant server-side private routing, and mobile screen-sleep survivability).
  - Pre-rendering inline Pele SVG diagrams illustrating the session audio flow and whisper routing.
  - Updating test boundaries in `src/lib/__tests__/site-build.test.ts` to reflect the published case study while continuing to protect client confidentiality.
  - Ensuring automated syndication across `/projects/`, `/`, `/llms.txt`, and `/llms-full.txt`.
- **Non-Goals / Sanitization & Jargon Boundaries**:
  - No disclosure of commercial rates, milestone fees, payment terms, or client financial arrangements.
  - No disclosure of private personal names, individual contractor emails, or internal repository paths.
  - No alienating telecom/WebRTC acronym soup (avoid terms like SDP renegotiation, ICE candidates, RTP packet loss concealment, AEC/NS filters, or NetEQ jitter buffers in body copy; express concepts through clear functional explanations).

## Domain Invariants & Constraints

- **Plain Language Invariant**: All technical concepts must be explained using clear, conversational language understandable by non-technical founders, while retaining architectural precision.
- **Strict Confidentiality Invariant**: No proprietary billing metrics, private contractor identities, or internal filesystem paths may appear in published copy or test suites [F4].
- **Content Collection Schema Conformance**: `src/content/projects/whisperguide.md` must pass `astro check` and conform to `projects` schema in `src/content.config.ts` [F1].
- **Static Pele SVG Compilation**: Diagrams must compile to clean inline SVGs during `pnpm run build` using Pele, without runtime client-side scripts [F1].
- **Catppuccin Palette & Responsive Design**: Prose, diagrams, and metadata badges must adhere to the site's Catppuccin color tokens and render legibly on viewports from 375px mobile to 4K desktop [F1].

## Evidence & Findings

- **[F1]** `src/content.config.ts` defines the `projects` collection schema with required `title`, `description`, `draft`, `weight`, `tags`, and optional executive metadata (`role`, `stage`, `timeline`, `outcome`, `cover`, `gallery`).
- **[F2]** The prompt specifies: "Create a case study for WhisperGuide. Ensure it lacks sensitive information and jargon. ~/repos/whisperguide/workspace".
- **[F3]** Workspace documents (`docs/concepts/okf-whisperguide-domain-model.md`, `docs/architecture/system-overview.md`) describe WhisperGuide as a real-time audio platform for breathwork and meditation facilitators featuring two-track audio and sub-100ms private 1:1 whisper routing.
- **[F4]** Legal and project artifacts (`alv/initiatives/2026-10-03-whisperguide/sow-001.md`) outline confidential milestones, pass-through fee caps, and Net-15 payment terms that must not be published.
- **[F5]** Previous case studies on `keolo.com` (such as `alveron.md` and `evolve.md`) translate complex distributed systems into accessible executive summaries, clear problem/solution narratives, and build-time SVG diagrams.

## Success Metrics & Verification Plan

1. **Astro Schema & Build Health**: `pnpm run check` and `pnpm run build` succeed with zero errors.
2. **Deterministic Sanitization Audit**: Automated tests confirm zero occurrences of confidential billing metrics, personal names, internal paths, or unapproved client identifiers in production output.
3. **Jargon-Free Readability**: Prose clearly explains audio separation, server-side routing, and zero-touch ergonomics without relying on dense networking jargon.
4. **Build-Time SVG Rendering**: Architecture diagrams compile into inline Pele SVGs without client-side script overhead.
5. **Quality Gates**: `alv gate check dor alv/changes/2026-12-03-a-case-study-for-whisperguide-ensure-it-lacks` passes all deterministic criteria.
