---
id: "tasks:2026-12-24-the-alveron-case-study"
title: "Tasks: Update Alveron Case Study"
status: "draft"
tier: "standard"
created: "2026-12-24"
owner: "keolo"
parent: "none"
related:
  - "proposal:2026-12-24-the-alveron-case-study"
  - "spec:2026-12-24-the-alveron-case-study"
  - "design:2026-12-24-the-alveron-case-study"
---

# Execution Tasks: Update Alveron Case Study

## Task T1: Rewrite Alveron Case Study Content & Diagrams (`src/content/projects/alveron.md`)

```yaml
status: COMPLETED
blocked_by: []
blocks: [T2, T3]
```

- **Spec Scenarios**: Scenario 1, Scenario 2, Scenario 3, Scenario 4, Scenario 5
- **Description**:
  Update `src/content/projects/alveron.md` frontmatter and Markdown body per `design.md` using a progressive-disclosure structure and grounded, human-authored portfolio voice:
  - Refine `description`, `stage`, `outcome`, and `tags` (removing `'Go'` and keeping action-anchored case-study voice) while preserving `title: 'Alveron'`, `draft: false`, `weight: 15`, `role`, `timeline`, and `cover.image: 'images/covers/alveron.webp'`.
  - Lead with **"People and agents, building together."** — *"A human-agentic foundry turning product ideas into dependable software"*, linking to `https://www.alveron.ai`, using **Alveron** consistently (no unexplained `ALV` shorthand), and highlighting **faster, safer, collaborative** and **secure, portable, agentic development**.
  - Present the five-step lifecycle first (**Express your intent & hypothesis → Review the plan → Build autonomously and safely → Review the code changes → Deploy and learn** with shared learning) accompanied by **Diagram 1** so non-technical founders grasp the workflow immediately.
  - Follow with the **Control Plane vs. Agent Harness** section + **Diagram 2**, explaining that Claude Code (+ plugins, MCP, hooks, apps) is an AI agent harness while Alveron is a deterministic Product Engineering Control Plane that sits above agent harnesses and delegates non-deterministic reasoning to Claude Code, Antigravity, Codex, or OpenCode while owning deterministic state, governance, sandboxing, and multi-repo lifecycle coordination.
  - Explicitly address both **Non-Technical Founders** and **Technical Founders** alongside core pillars (**Security & Privacy**, **Apache 2.0 Open Source**, **Portable — run locally or remote**).
  - Remove the `## Tech Stack` section and all internal implementation stack terms (`Go`, `TypeScript`, `Restate`, `Google CEL`, `Bubbletea`, `MicroVM`, `MicroVMs`, `Git Worktrees`, `Protobuf`, `gRPC`), and ensure Mermaid labels use plain `\n` with zero `<`/`>` characters.
### Acceptance Criteria
  - [x] `src/content/projects/alveron.md` passes `astro check` with zero schema or TypeScript errors.
  - [x] Case study includes `https://www.alveron.ai`, progressive-disclosure framing for both non-technical and technical founders, the Control Plane vs. Agent Harness distinction, the 5-step lifecycle with shared learning, and the Security & Privacy, Apache 2.0 Open Source, and local/remote portability pillars.
  - [x] `## Tech Stack` and all internal stack terms (`/\bGo\b/`, `TypeScript`, `Restate`, `Google CEL`, `/\bCEL\b/`, `Bubbletea`, `microVM`, `worktree`, `Protobuf`, `gRPC`) are completely removed from frontmatter, prose, and diagrams.
  - [x] Zero legacy or confidential strings (`Aliveness Dev`, `aliveness-dev`, `~/repos/`, `/Users/`, `PES-`) appear in the file.

## Task T2: Extend Automated Sanitization & Positioning Tests (`src/lib/__tests__/site-build.test.ts`)

```yaml
status: COMPLETED
blocked_by: [T1]
blocks: [T3]
```

- **Spec Scenarios**: Scenario 1, Scenario 2, Scenario 3, Scenario 4, Scenario 5
- **Description**:
  Update the `Alveron case study sanitization` suite in `src/lib/__tests__/site-build.test.ts` to assert:
  - Presence of `https://www.alveron.ai`, `Apache 2.0`, and `Product Engineering Control Plane`.
  - Absence of `## Tech Stack` and internal implementation stack terms via word-boundary regexes (`/\bGo\b/`, `/\bTypeScript\b/i`, `/\bRestate\b/i`, `/\bGoogle CEL\b|\bCEL\b/`, `/\bBubbletea\b/i`, `/\bmicroVMs?\b/i`, `/\bworktrees?\b/i`, `/\bProtobuf\b|\bgRPC\b/i`) to avoid false positives on words like `Governance`.
  - Exact 2-diagram inline Pele `<figure class="mermaid-diagram pele">` verification on `dist/projects/alveron/index.html`.
  - Continued enforcement of legacy-name and local-path sanitization (`Aliveness Dev`, `aliveness-dev`, `~/repos/`, `/Users/`, `PES-`).
### Acceptance Criteria
  - [x] New positive and negative assertions are added cleanly to `src/lib/__tests__/site-build.test.ts`.
  - [x] `pnpm run test` passes all unit and build-output assertions including Pele SVG rendering and executive metadata checks for `/projects/alveron/`.

## Task T3: Run Full Build, Diagram, Syndication & Quality Verification

```yaml
status: COMPLETED
blocked_by: [T1, T2]
blocks: []
```

- **Spec Scenarios**: Scenario 1, Scenario 4, Scenario 5
- **Description**:
  Run the full verification suite (`pnpm run check`, `pnpm run lint`, `pnpm run build`, `pnpm run test`) and inspect compiled outputs (`dist/projects/alveron/index.html`, `dist/llms.txt`, `dist/llms-full.txt`) to confirm Pele inline SVG compilation, zero escaped HTML artifacts, clean LLM syndication, and zero tech-stack or legacy-name leakage.
### Acceptance Criteria
  - [x] `pnpm run check`, `pnpm run lint`, `pnpm run build`, and `pnpm run test` all pass with zero errors.
  - [x] `dist/projects/alveron/index.html` contains inline Pele `<svg>` diagrams with zero client-side diagram scripts and zero tech-stack labels.
  - [x] `dist/llms.txt` and `dist/llms-full.txt` reflect the updated Alveron positioning with zero prohibited strings.
