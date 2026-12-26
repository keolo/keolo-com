---
id: "proposal:2026-12-24-the-alveron-case-study"
title: "Update Alveron Case Study: Control Plane Positioning & Tech-Stack-Free Narrative"
status: "completed"
tier: "standard"
created: "2026-12-24"
owner: "keolo"
parent: "none"
related: []
archived_at: "2026-12-26"
---

# Proposal: Update Alveron Case Study: Control Plane Positioning & Tech-Stack-Free Narrative

## Problem Statement

The current Alveron project case study (`src/content/projects/alveron.md`) frames Alveron primarily through its internal implementation stack—citing Go, TypeScript, Restate, MicroVMs, Google CEL, Bubbletea, and Git Worktrees across its frontmatter tags, architecture prose, Mermaid diagrams, and a dedicated `## Tech Stack` section [F1]. While accurate to the original engineering build, this framing creates three positioning gaps for its primary audience of **non-technical founders** and **technical founders** [F2]:

1. **Implementation jargon obscures product value**: Leading with low-level implementation details (`Go CLI`, `Google CEL`, `Restate`, `MicroVMs`, `Bubbletea`, `Git Worktrees`) alienates non-technical founders and buries the core promise—**People and agents, building together** in a faster, safer, collaborative human-agentic foundry [F1, F2].
2. **Missing category distinction (Control Plane vs. Agent Harness)**: Technical founders immediately ask how Alveron compares to AI coding tools like Claude Code (with plugins, MCP, hooks, and apps) [F2]. The current copy does not explain that **Alveron is a deterministic Product Engineering Control Plane that sits above agent harnesses**, delegating non-deterministic reasoning to Claude Code, Antigravity, Codex, or OpenCode while owning deterministic state, governance, sandboxing, and multi-repo lifecycle coordination [F1, F2].
3. **Missing public product pillars and canonical destination**: The current case study lacks a link to the official site (`https://www.alveron.ai`), omits the **Apache 2.0 Open Source** license, omits **portability (run locally or remote)** and **Security & Privacy** positioning, and does not articulate the five-step continuous learning loop (**Express intent & hypothesis → Review the plan → Build autonomously and safely → Review code changes → Deploy and learn**) [F1, F2].

## Hypothesis & Target Outcomes

Rewriting `src/content/projects/alveron.md` with a **progressive-disclosure case-study structure**—opening with founder-accessible product positioning and the five-step human-in-the-loop workflow before diving into the Control Plane vs. Agent Harness architecture—while removing all internal tech-stack-specific language will:

- Resonate simultaneously with **non-technical founders** (plain-English clarity on turning product ideas into dependable software with expert human oversight, security & privacy, and zero vendor lock-in) and **technical founders** (unmistakable architectural distinction between AI agent harnesses and a deterministic Product Engineering Control Plane) [assumption: founders evaluating AI-native software delivery convert higher when a case study leads with workflow outcomes and category positioning rather than internal implementation libraries].
- Maintain authentic **portfolio case-study voice** on `keolo.com` (explaining why Alveron was built, the architectural insight behind it, and its outcomes) rather than reading like disconnected marketing copy [F1, F6].
- Drive qualified visitors directly to `https://www.alveron.ai` with clear framing around **Apache 2.0 Open Source**, **local or remote portability**, and **shared learning** across iterations [F2].
- Preserve full compliance with the Astro Content Collection schema (`src/content.config.ts`), `ProjectLayout.astro` executive metadata, build-time Pele SVG diagram compilation (`src/lib/pele-diagrams.ts`), and automated regex-based sanitization/build tests in `src/lib/__tests__/site-build.test.ts` [F3, F4, F5].

## Scope Tier & Boundaries

- **Tier**: `standard` (Full Mode — `proposal.md`, `spec.md`, `design.md`, `tasks.md`).
- **In Scope**:
  - Updating `src/content/projects/alveron.md` frontmatter (`description`, `stage`, `outcome`, `tags`—removing `'Go'` and aligning metadata with the updated positioning) while preserving `title: 'Alveron'`, `draft: false`, `weight: 15`, `role`, `timeline`, and `cover.image: 'images/covers/alveron.webp'` [F1, F3].
  - Rewriting the case study narrative around:
    - **People and agents, building together** — a human-agentic foundry turning product ideas into dependable software, linking to `https://www.alveron.ai` (`Faster, safer, collaborative`; `Secure, portable, agentic development`) [F2].
    - **Control Plane vs. Agent Harness** — clarifying that Claude Code (+ plugins, MCP, hooks, apps) is an AI agent harness, whereas Alveron is a deterministic Product Engineering Control Plane that sits above agent harnesses, delegating non-deterministic reasoning to Claude Code, Antigravity, Codex, or OpenCode while owning deterministic state, governance, sandboxing, and multi-repo lifecycle coordination [F2].
    - **The 5-step human-agentic lifecycle** — Express your intent & hypothesis → Review the plan → Build autonomously and safely → Review the code changes → Deploy and learn (shared learning that makes each iteration smarter) [F2].
    - **Core pillars** — Security & Privacy, Apache 2.0 Open Source, Portable (run locally or remote), and orchestration of specialized AI agents with expert human oversight for continuous, high-craft output [F2].
  - Replacing the two ` ```mermaid ` diagrams with tech-stack-free, build-time Pele-compatible diagrams depicting (1) the 5-step continuous learning loop and (2) the Control Plane sitting above pluggable AI agent harnesses [F1, F4].
  - Removing the `## Tech Stack` section and all internal implementation stack language (`Go`, `TypeScript`, `Restate`, `MicroVMs`, `Google CEL`, `Bubbletea`, `Git Worktrees`) from `src/content/projects/alveron.md` [F1, F2].
  - Updating `src/lib/__tests__/site-build.test.ts` to assert both existing sanitization boundaries and the new positioning + tech-stack-free invariants [F5].
- **Non-Goals**:
  - Modifying `ProjectLayout.astro`, `src/content.config.ts`, homepage grid order (`weight: 15`), or `public/images/covers/alveron.webp` [F3, F6].
  - Editing unrelated blog posts (e.g., `src/content/posts/spec-driven-development.md`) or other project case studies.
  - Exposing local workspace paths (`~/repos/aliveness-dev/workspace`), legacy naming (`Aliveness Dev`), or internal ticket IDs (`PES-*`) [F2, F5].

## Domain Invariants & Constraints

- **Tech-Stack-Free Narrative Invariant**: `src/content/projects/alveron.md` and `dist/projects/alveron/index.html` must contain zero references to Alveron's internal implementation stack (`Go`, `TypeScript`, `Restate`, `Google CEL`, `Bubbletea`, `MicroVM`, `Git Worktrees`, or a `## Tech Stack` section), while clearly naming supported external AI agent harnesses (`Claude Code`, `Antigravity`, `Codex`, `OpenCode`) to establish the Control Plane boundary [F1, F2].
- **Brand & Sanitization Invariant**: Zero occurrences of `"Aliveness Dev"`, `aliveness-dev`, `~/repos/`, `/Users/`, or `PES-` in `alveron.md` or compiled outputs [F5].
- **Astro Schema & Layout Invariant**: `src/content/projects/alveron.md` must satisfy `src/content.config.ts` and render the complete `Executive project summary` (`Role`, `Stage / Domain`, `Timeline`, `Key Outcome`) and contextual conversion CTA via `ProjectLayout.astro` [F3, F6].
- **Build-Time Pele SVG Invariant**: All fenced ` ```mermaid ` blocks must compile cleanly at build time via `src/lib/pele-diagrams.ts` into inline `<svg>` elements inside `<figure class="mermaid-diagram pele">` with plain `\n` labels, Catppuccin styling, zero escaped HTML artifacts, and zero client-side diagram scripts [F4, F5].

## Evidence & Findings

- **[F1]** `src/content/projects/alveron.md` currently contains `Go` in `tags`, a dedicated `## Tech Stack` section (`Go, TypeScript`, `Restate`, `MicroVMs`, `Google CEL`, `Bubbletea`, `Git Worktrees`), and parenthetical tech-stack labels inside `## Core Architecture` and the second Mermaid diagram (`Go CLI`, `Restate`, `MicroVM`).
- **[F2]** The change seed in `alv/changes/2026-12-24-the-alveron-case-study/spec.md` specifies: tagline *"People and agents, building together. A human-agentic foundry turning product ideas into dependable software."*, URL `https://www.alveron.ai`, *"Faster, safer, collaborative"*, the Control Plane vs. Claude Code/agent harness distinction (delegating to Claude Code, Antigravity, Codex, or OpenCode), personas (Non-technical founder, Technical founder), the 5-step lifecycle with shared learning, pillars (Security & Privacy, Apache 2.0 Open Source, Portable local/remote), and the explicit directive *"Remove tech stack specific language."*
- **[F3]** `src/content.config.ts` defines the `projects` Content Collection schema (`title`, `description`, `draft`, `weight`, `tags`, `cover`, `gallery`, `showtoc`, `role`, `stage`, `timeline`, `outcome`).
- **[F4]** `src/lib/pele-diagrams.ts` compiles fenced ` ```mermaid ` blocks at build time into inline `<svg>` figures; labels must use `\n` rather than HTML tags (`<br/>`, `<b>`) to avoid escaped entity artifacts.
- **[F5]** `src/lib/__tests__/site-build.test.ts` currently enforces `Alveron case study sanitization` (lines 64–81), verifies `/projects/alveron/index.html` Pele SVGs (line 202), and validates executive metadata & CTA rendering for `'alveron'` (line 723).
- **[F6]** `src/layouts/ProjectLayout.astro` renders `cover.image`, the `Executive project summary` grid, prose body, related case studies, and the `Talk Through Your Priorities` CTA without requiring layout changes for external links in Markdown prose.

## Success Metrics & Verification Plan

1. **Build & Type Safety**: `pnpm run check` (`astro check`), `pnpm run lint`, and `pnpm run build` pass with zero errors.
2. **Positioning & Tech-Stack-Free Verification**: Automated word-boundary regex tests in `src/lib/__tests__/site-build.test.ts` confirm `alveron.md` and `dist/projects/alveron/index.html` include `https://www.alveron.ai`, `Apache 2.0`, and the Control Plane positioning, while containing zero prohibited internal stack terms (`## Tech Stack`, `/\bGo\b/`, `TypeScript`, `Restate`, `Google CEL`/`CEL`, `Bubbletea`, `microVM`, `Git Worktree`/`worktree`, `Protobuf`, `gRPC`).
3. **Diagram Compilation**: Exactly two ` ```mermaid ` blocks compile via Pele into inline `<svg>` elements inside `<figure class="mermaid-diagram pele">` with zero escaped HTML tags (`&lt;`/`&gt;`) and zero client-side diagram scripts.
4. **Syndication & Sanitization**: `dist/llms.txt` and `dist/llms-full.txt` reflect the updated Alveron case study with zero legacy `"Aliveness Dev"` or local workspace path leakage.
5. **ALV Quality Gates**: Local Layer 1–3 checks in `alv gate check dor` pass cleanly.
