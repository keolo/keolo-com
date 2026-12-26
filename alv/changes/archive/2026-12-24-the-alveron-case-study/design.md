---
id: "design:2026-12-24-the-alveron-case-study"
title: "Technical Design: Update Alveron Case Study"
status: "draft"
tier: "standard"
created: "2026-12-24"
owner: "keolo"
parent: "none"
related:
  - "proposal:2026-12-24-the-alveron-case-study"
  - "spec:2026-12-24-the-alveron-case-study"
---

# Technical Design: Update Alveron Case Study

## Architecture & Content Flow

This change updates the Alveron case study content and its automated build-verification tests without modifying Astro layouts, routing, or Content Collection schemas.

```mermaid
flowchart LR
    MD["src/content/projects/alveron.md\n(Updated Narrative & Diagrams)"] --> PELE["src/lib/pele-diagrams.ts\n(Build-Time Inline SVGs)"]
    MD --> LAYOUT["src/layouts/ProjectLayout.astro\n(/projects/alveron/)"]
    MD --> INDEX["/projects/ & /\n(Cards & Executive Summary)"]
    MD --> LLMS["/llms.txt & /llms-full.txt\n(Automated Syndication)"]
    LAYOUT --> TESTS["src/lib/__tests__/site-build.test.ts\n(Sanitization & Tech-Stack-Free Guards)"]
```

---

## Frontmatter Design (`src/content/projects/alveron.md`)

Preserve all existing structural fields (`title`, `draft`, `weight`, `showtoc`, `role`, `timeline`, `cover`) while refining `description`, `stage`, `outcome`, and `tags` to remove `'Go'` and reflect the Control Plane and open-source positioning:

```yaml
---
title: 'Alveron'
description: 'Built Alveron—a human-agentic foundry and Product Engineering Control Plane turning product ideas into dependable software.'
draft: false
weight: 15
showtoc: false
role: 'Creator & Lead Architect'
stage: 'Open Source · Product Engineering Control Plane'
timeline: 'Q1 2026 – Present'
outcome: 'Delivered a faster, safer, portable Apache 2.0 control plane orchestrating specialized AI agents with expert human oversight.'
cover:
  image: 'images/covers/alveron.webp'
tags:
  - 'AI Agents'
  - 'Product Engineering'
  - 'Governance'
  - 'Sandboxing'
  - 'Open Source'
---
```

---

## Narrative Section Architecture (Progressive Disclosure)

The body of `src/content/projects/alveron.md` follows a **progressive-disclosure arc** in grounded, human-authored case-study prose (no generic AI marketing filler, no unexplained `ALV` shorthand) so **non-technical founders** immediately grasp the value above the fold and **technical founders** get the exact architectural clarity they look for next:

1. **`## People and Agents, Building Together`**
   - Opens with the core positioning: **[Alveron](https://www.alveron.ai)** is a human-agentic foundry turning product ideas into dependable software—**faster, safer, and collaborative**.
   - Articulates the core promise: *Orchestrate specialized AI agents with expert human oversight — built for continuous, high-craft output.*
   - Establishes **secure, portable, agentic development** and frames why I created Alveron as a disciplined bridge between product vision and production software.

2. **`## The Problem: Agent Speed Without Engineering Rigor`**
   - Explains in plain language why ad-hoc AI coding breaks down on real products:
     - **Unsafe boundaries**: Autonomous agents running directly on a local machine can overwrite files, expose credentials, or run destructive commands.
     - **Guesswork instead of verification**: Without clear plans and objective guardrails, agents drift from intent or claim completion before software is dependable.
     - **Amnesia across iterations**: Ad-hoc chat sessions lose state across multi-step work and multiple repositories, repeating the same mistakes instead of compounding team learning.

3. **`## How It Works`** *(Universal — lands immediately for non-technical & technical founders)*
   - Presents the five-step continuous human-agentic loop:
     1. **Express your intent & hypothesis:** Start from the product problem, goal, and assumptions in plain language.
     2. **Review the plan:** Confirm scope, behavior, and acceptance criteria before autonomous coding begins.
     3. **Build autonomously and safely:** Specialized AI agents execute inside isolated sandboxes under clear governance boundaries.
     4. **Review the code changes:** Automated quality checks verify every change before a human reviews and approves it.
     5. **Deploy and learn:** Ship dependable software and capture **shared learning** that makes every subsequent iteration smarter.
   - **Build-Time Pele Diagram 1 (`flowchart TD`)**: Five-step lifecycle diagram (`1. Express Intent & Hypothesis` → `2. Review the Plan` → `3. Build Autonomously & Safely` → `4. Review Code Changes` → `5. Deploy & Learn` with dashed `Shared Learning` feedback loop back to Step 1). Uses plain `\n` labels, Catppuccin palette, and zero `<`/`>` characters in labels.

4. **`## A Control Plane Above Agent Harnesses`** *(Architectural clarity for technical founders, with plain-English framing for non-technical founders)*
   - Draws the crisp category distinction:
     - **Claude Code** (+ plugins, MCP, hooks, and apps) is an **AI agent harness**; **Alveron** is a **deterministic Product Engineering Control Plane** that sits above agent harnesses—including Claude Code itself.
     - Alveron intentionally does **not** compete on LLM reasoning. It delegates non-deterministic reasoning and coding to **Claude Code, Antigravity, Codex, or OpenCode**, while owning **deterministic state, governance, sandboxing, and multi-repo lifecycle coordination**.
   - **Build-Time Pele Diagram 2 (`flowchart TD`)**: Layered architecture showing:
     - `Founders & Engineers` (Express Intent & Review Plans / Review Code & Approve Releases)
     - `Alveron Control Plane` (Deterministic State, Governance & Guardrails, Isolated Sandboxing, Multi-Repo Coordination)
     - `Pluggable AI Agent Harnesses` (Claude Code, Antigravity, Codex, OpenCode)
     - Plain `\n` labels, Catppuccin palette (`#303446`, `#444e6b`, `#425560`, `#584554`, `#4a5755`, `#8caaee`, `#81c8be`, `#a6d189`, `#e78284`, `#c6d0f5`), zero internal tech-stack terms, zero `<`/`>` characters in labels.

5. **`## Built for Founders, Trust, and Portability`**
   - Explicitly bridges both target personas and replaces the old `## Core Architecture` and `## Tech Stack` sections:
     - **For Non-Technical Founders:** Turn product ideas into dependable software with expert human oversight at every high-leverage checkpoint—intent, plan review, and final approval.
     - **For Technical Founders:** Plug in the best agent harnesses as models evolve while keeping deterministic state, governance, sandboxing, and multi-repo coordination under one roof.
     - **Security & Privacy:** Isolated execution boundaries keep your host environment, credentials, and proprietary code protected during autonomous runs.
     - **Apache 2.0 Open Source:** Transparent, inspectable, and permissively licensed—zero black-box lock-in.
     - **Portable—Run Locally or Remote:** Run the same governed workflow on a local laptop or scale out to remote environments without changing how your team works.

6. **`## Outcomes`**
   - Concise, outcome-driven summary (Faster, safer, collaborative delivery; harness-agnostic longevity; compounding shared learning across every release) with a closing link to **[alveron.ai](https://www.alveron.ai)**.

---

## Tech-Stack Removal & Sanitization Matrix

| Category | Prohibited Terms / Sections | Replacement Approach |
| :--- | :--- | :--- |
| **Dedicated Section** | `## Tech Stack` | Removed entirely; replaced by `## Built for Trust, Portability, and Ownership` |
| **Languages & Frameworks** | `Go`, `TypeScript`, `Bubbletea` | Removed from tags, prose, and diagrams |
| **Workflow & Policy Engines** | `Restate`, `Google CEL` | Described by capability: *deterministic state*, *governance*, *automated quality checks* |
| **Isolation & Git Primitives** | `MicroVM`, `MicroVMs`, `Git Worktrees` | Described by outcome: *isolated sandboxing*, *multi-repo lifecycle coordination* |
| **Legacy / Internal Identifiers** | `Aliveness Dev`, `aliveness-dev`, `~/repos/`, `/Users/`, `PES-` | Prohibited across source Markdown and compiled HTML/LLM outputs |
| **Permitted External Harnesses** | `Claude Code`, `Antigravity`, `Codex`, `OpenCode` | Explicitly permitted to explain the Control Plane vs. Agent Harness boundary |

---

## Automated Verification Plan (`src/lib/__tests__/site-build.test.ts`)

Extend the `Alveron case study sanitization` test block in `src/lib/__tests__/site-build.test.ts`:
- Keep all existing checks (`title: 'Alveron'`, absence of `Aliveness Dev`, `aliveness-dev`, `~/repos/`, `/Users/`, `PES-`).
- Add positive assertions on `src/content/projects/alveron.md`:
  - Contains `https://www.alveron.ai`
  - Contains `Apache 2.0`
  - Contains `Product Engineering Control Plane`
- Add **word-boundary regex** negative assertions (tech-stack-free guardrails) on `src/content/projects/alveron.md` (avoiding naive substring checks like `'Go'` that false-positive on `'Governance'`):
  - Does not match `/##\s+Tech Stack/i`, `/\bGo\b/`, `/\bTypeScript\b/i`, `/\bRestate\b/i`, `/\bGoogle CEL\b|\bCEL\b/`, `/\bBubbletea\b/i`, `/\bmicroVMs?\b/i`, `/\bworktrees?\b/i`, `/\bProtobuf\b|\bgRPC\b/i`.
- Extend build-output assertions for `dist/projects/alveron/index.html` to verify:
  - Exactly 2 inline Pele `<figure class="mermaid-diagram pele">` SVGs with zero client-side diagram scripts and zero escaped HTML entities (`&lt;`/`&gt;`).
  - `Executive project summary` and the `Talk Through Your Priorities` CTA remain intact.
