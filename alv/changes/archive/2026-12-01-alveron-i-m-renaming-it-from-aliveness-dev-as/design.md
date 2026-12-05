---
id: "design:2026-12-01-alveron-i-m-renaming-it-from-aliveness-dev-as"
title: "Technical Design: Project Case Study: Alveron (AI-Native Product Engineering System)"
status: "draft"
tier: "standard"
created: "2026-12-01"
owner: "keolo"
parent: "none"
related: []
---

# Technical Design: Project Case Study: Alveron (AI-Native Product Engineering System)

## Architecture Overview

Alveron is an **AI-Native Product Engineering System (PES)** that unifies multi-repository workspace orchestration, structured spec-driven collaboration, declarative policy verification, durable workflow state, and hardware-isolated unattended agent execution.

```mermaid
flowchart TD
    subgraph WORKSPACE["Multi-Repo Workspace & CLI"]
        CLI["Go CLI & Bubbletea TUI\n(Manifest Sync & Git Worktrees)"]
        SKILLS["Modular Agent Skills\n(Interactive Grilling & TDD Loops)"]
        PROTOS["Contract-First Protobuf / gRPC\n(Buf & Google AIP Compliance)"]
    end

    subgraph LAYERS["5-Layer Knowledge-Grounded Lifecycle"]
        L1["L1 Intent & Evidence\n(Proposals & Citable Research)"]
        L2["L2 Behavioral Specs & Design\n(OpenSpec BDD & Decision Logs)"]
        L3["L3 Vertical Slice Execution\n(TDD & Two-Axis Review)"]
        L4["L4 Durable Knowledge\n(OKF Concepts & ADRs)"]
        L5["L5 Telemetry & Learning\n(Post-Launch Evaluation)"]
    end

    subgraph CONTROL["Control Plane & Policy Gates"]
        RESTATE["Restate Virtual Objects\n(Durable Workflow State Machine)"]
        CEL["Google CEL Policy Engine\n(Bifurcated Inner & Outer Gates)"]
    end

    subgraph SANDBOX["Hardware-Isolated Agent Execution"]
        SUPERVISOR["Host Supervisor\n(Turn / Token / Time Budgets)"]
        MICROVM["Microsandbox MicroVMs\n(Sub-100ms Isolation & Air-Gapped Tokens)"]
    end

    CLI --> L1
    SKILLS --> L2
    L1 --> L2 --> L3 --> L4 --> L5
    L3 --> RESTATE
    RESTATE --> CEL
    CEL --> SUPERVISOR
    SUPERVISOR --> MICROVM
    PROTOS -.-> CONTROL
```

---

## Content Model & Frontmatter Schema

The case study is authored at `src/content/projects/alveron.md`, adhering strictly to the `projects` Content Collection defined in `src/content.config.ts`:

```yaml
---
title: 'Alveron'
description: 'Architected and built an AI-Native Product Engineering System uniting multi-repo orchestration, declarative policy gates, and microVM-isolated autonomous agents.'
draft: false
weight: 10
showtoc: false
role: 'Creator & Principal Architect'
stage: 'Internal Platform · AI-Native Engineering'
timeline: 'Ongoing Platform'
outcome: 'Unified human-agent software delivery from intent to production with deterministic quality gates and sub-100ms microVM isolation'
cover:
  image: 'images/covers/alveron.webp'
  alt: 'Alveron — AI-Native Product Engineering System'
tags:
  - 'AI-Native Engineering'
  - 'Developer Platform'
  - 'Systems Architecture'
  - 'Autonomous Agents'
  - 'Go & MicroVMs'
---
```

### Section Outline for `src/content/projects/alveron.md`

1. **Intro (`## An AI-native product engineering system`)**: Executive framing of Alveron—bridging the gap between ad-hoc AI coding assistants and disciplined, auditable multi-repository software delivery.
2. **Challenge (`## Challenge`)**: Why scaling AI coding agents across real engineering teams breaks down (context drift across polyrepos, unverified agent output, "dirty state" branch collisions, credential exposure during unattended runs, and institutional knowledge loss).
3. **Architecture & Approach (`## Architecture & approach`)**:
   - **5-Layer Knowledge-Grounded Lifecycle**: Intent & Evidence → Behavioral Specs & Design → Vertical Slice Execution → Durable Knowledge (OKF Concepts & ADRs) → Post-Launch Learning.
   - **Build-Time Pele Diagram 1 (`flowchart TD`)**: System architecture connecting Workspace/CLI, 5-Layer Lifecycle, Restate + CEL Control Plane, and Microsandbox Isolation.
   - **Core Technical Subsystems**:
     - *Manifest-Based Meta-Repo & Git Worktree Isolation*: Go CLI + Bubbletea TUI with client-daemon IPC and zero-poll event sync for 100% physical branch isolation.
     - *Declarative Policy & Bifurcated Gate Engine*: Google CEL rules enforcing Definition of Ready (DoR) and Definition of Done (DoD), separating inner agent self-checks from outer host-authoritative gates.
     - *Durable Workflow Orchestration*: Restate virtual objects managing long-running lifecycle state machines and crash-resilient multi-step execution.
     - *Hardware-Isolated Unattended Execution*: Sub-100ms Microsandbox (`msb`) microVMs with Synthetic Isolated Worktree Protocols (SIWP), air-gapped write credentials, budget guardrails, and pluggable runtimes (Microsandbox, Cloud Run, Kagent).
     - *Contract-First Protobuf & Modular Agent Skills*: Buf/AIP-compliant gRPC contracts and interactive decision-tree skills ("grilling mode") that resolve ambiguity one question at a time.
   - **Build-Time Pele Diagram 2 (`flowchart LR`)**: End-to-end human-agent closed loop from Intent through DoR Gate, Isolated MicroVM Execution, Two-Axis Review, Outer DoD Gate, and Knowledge Codification.
4. **Stack (`## Stack`)**: Concise grouped breakdown (CLI & Runtime, Orchestration & Policy, Isolation & Contracts, Agentic Layer).
5. **Outcomes (`## Outcomes`)**: Concrete executive outcomes matching the visual style (`- ✅ **...**: ...`) of `evolve.md` and other case studies.

---

## Brand Transition & Sanitization Boundary Matrix

| Classification | Source Artifact / Detail | Public Case Study Treatment | Prohibited Strings / Artifacts |
| :--- | :--- | :--- | :--- |
| **Product Name** | Legacy working name in `~/repos/aliveness-dev/workspace/` | Exclusively **Alveron** | `"Aliveness Dev"`, `aliveness-dev` |
| **Local Paths** | `~/repos/aliveness-dev/workspace/`, `/Users/keolo/...` | Omit entirely; describe architecture abstractly | `~/repos/`, `/Users/`, local worktree paths |
| **Issue Tracking** | Internal Linear IDs (`PES-33`, `PES-124`) | Refer to architectural concepts and decisions generally | `PES-33`, `PES-124`, private Linear URLs |
| **CLI Branding** | Internal Homebrew tap & legacy auth commands | Describe CLI capabilities & workflow commands generically | `aliveness-dev/tap/alv`, internal tokens or config files |
| **Venture Studio** | Aliveness Ventures | Publicly referenced across `keolo.com` (permitted if needed, but keep Alveron's product identity distinct) | Legacy title variants blocked by canonical title tests |

---

## Site Integration Seams

```mermaid
flowchart LR
    MD["src/content/projects/alveron.md"] --> LIB["src/lib/content.ts\n(getPublishedProjects)"]
    LIB --> SLUG["src/pages/projects/[slug].astro\n(/projects/alveron/)"]
    LIB --> INDEX["src/pages/projects/index.astro\n(All 5 Projects Catalog)"]
    LIB --> HOME["src/pages/index.astro\n(Top 4 Featured Projects Grid)"]
    LIB --> LLMS["src/pages/llms.txt.ts &\nsrc/pages/llms-full.txt.ts"]
    MD --> PELE["src/lib/pele-diagrams.ts\n(Build-Time Inline SVGs)"]
```

### 1. 4-Card Featured Homepage Grid & Full Projects Catalog (`src/pages/index.astro` & `src/pages/projects/index.astro`)
With 5 published projects (`Alveron` weight 10, `Evolve` weight 15, `JOYO` weight 15, `Global Peace Yes` weight 20, `Riiu` weight 30):
- **Homepage (`src/pages/index.astro`)**: The featured grid should remain 4 cards. Use `const featuredProjects = projects.slice(0, 4);` to render the top 4 weight-sorted projects (`Alveron`, `Evolve`, `JOYO`, `Global Peace Yes`) in a balanced 2×2 card grid (`sm:grid-cols-2`), matching the layout harmony of the rest of the page.
- **Projects Index (`src/pages/projects/index.astro`)**: Lists all 5 projects with executive role and outcome badges.
- Also update `src/pages/projects/index.astro`'s `<BaseLayout description="...">` to list `Alveron, Evolve, JOYO, Global Peace Yes, and Riiu`.

### 2. Cover Image Asset (`public/images/covers/alveron.webp`)
- Generate or place a high-resolution dark-mode architectural cover image at `public/images/covers/alveron.webp` (16:10 aspect ratio, Catppuccin Macchiato/Frappé palette matching `evolve.webp` and `joyo.webp`).
- `ProjectLayout.astro` renders `cover.image` in the header and passes it to `BaseLayout` for OpenGraph `og:image`.
- `gallery` defaults to `[]`, so `<Carousel />` is cleanly omitted with zero empty spacing.

### 3. Build-Time Pele SVG Rendering (`src/lib/pele-diagrams.ts`)
- All diagram labels use `\n` line breaks (never `<br/>` or HTML tags) so Pele renders clean `<text>` elements without escaped HTML entities (`&lt;br&gt;`).
- Styling uses the exact Catppuccin Frappé/Macchiato hex tokens established in `evolve.md` (`#303446`, `#444e6b`, `#8caaee`, `#81c8be`, `#ca9ee6`, `#a6d189`, `#ef9f76`, `#c6d0f5`).

---

## Quality Verification & Test Plan

1. **Extend `src/lib/__tests__/site-build.test.ts`**:
   - Add an `Alveron case study integrity & rebrand` `describe` block asserting:
     - `src/content/projects/alveron.md` exists with `title: 'Alveron'`.
     - Zero occurrences of `/aliveness\s+dev/i`, `/aliveness-dev/i`, `~/repos/`, or `/\bPES-\d+\b/` in `alveron.md` and `dist/projects/alveron/index.html`.
   - Add `'alveron'` to the `for (const slug of ['alveron', 'joyo', 'evolve', 'global-peace-yes', 'riiu'])` executive metadata & CTA loop.
   - Verify `dist/projects/alveron/index.html` contains `<figure class="mermaid-diagram pele"` with inline `<svg>`, zero client-side Mermaid/Pele scripts, and zero escaped HTML tag artifacts.
   - Verify `dist/llms.txt` and `dist/llms-full.txt` include `Alveron`.
2. **Full Maintenance Verification**:
   - Run `pnpm run maintain` (or `make maintain`: `astro check`, ESLint, Prettier, Vitest, `astro build`).
3. **ALV Quality Gates**:
   - Run `alv gate check dor alv/changes/2026-12-01-alveron-i-m-renaming-it-from-aliveness-dev-as`.
