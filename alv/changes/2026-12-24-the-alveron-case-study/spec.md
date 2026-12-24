---
id: "spec:2026-12-24-the-alveron-case-study"
title: "Update Alveron Case Study: Control Plane Positioning & Tech-Stack-Free Narrative"
status: "draft"
tier: "standard"
created: "2026-12-24"
owner: "keolo"
parent: "none"
related:
  - "proposal:2026-12-24-the-alveron-case-study"
---

# Behavioral Specification: Update Alveron Case Study

## Overview

This specification defines the observable content, positioning, diagram rendering, sanitization, and automated verification requirements for updating the **Alveron** project case study (`src/content/projects/alveron.md`) on `keolo.com`.

The updated case study speaks clearly to both **non-technical founders** and **technical founders**, positioning Alveron (`https://www.alveron.ai`) as a deterministic **Product Engineering Control Plane** that sits above AI agent harnesses—orchestrating specialized AI agents with expert human oversight for faster, safer, collaborative software delivery—while removing all internal tech-stack-specific language.

---

## Requirements & Scenarios

### Scenario 1: Dual-Founder Positioning, Portfolio Voice & Canonical Link
- **Given** `src/content/projects/alveron.md` is updated with valid `projects` Content Collection frontmatter (`title: 'Alveron'`, `draft: false`, `weight: 15`, `role`, `stage`, `timeline`, `outcome`, `cover`, `tags`)
- **When** the Astro site builds (`pnpm run build`) and a visitor loads `/projects/alveron/` or views the Alveron card on `/projects/` and `/`
- **Then** the card `description` and `outcome` maintain portfolio case-study voice (matching sibling case studies) while highlighting Alveron as a human-agentic foundry and Product Engineering Control Plane,
- **And** `/projects/alveron/` renders through `ProjectLayout.astro` with the complete `Executive project summary` (`Role`, `Stage / Domain`, `Timeline`, `Key Outcome`),
- **And** the opening narrative presents Alveron with the positioning **"People and agents, building together."** — *"A human-agentic foundry turning product ideas into dependable software"* — emphasizing **faster, safer, collaborative** and **secure, portable, agentic development**,
- **And** the prose refers to the platform consistently as **Alveron** (avoiding unexplained `ALV` acronyms), includes a clickable link to `https://www.alveron.ai`, and uses progressive disclosure so both **non-technical founders** and **technical founders** immediately see how Alveron serves them.

### Scenario 2: Control Plane vs. Agent Harness Distinction
- **Given** technical founders frequently compare Alveron to AI coding assistants and agent harnesses
- **When** a visitor reads the updated Alveron case study at `/projects/alveron/`
- **Then** the case study explicitly distinguishes between an **AI agent harness** (such as Claude Code with plugins, MCP, hooks, and apps) and a **deterministic Product Engineering Control Plane** (Alveron),
- **And** it explains that Alveron intentionally does not compete on LLM reasoning, instead sitting *above* agent harnesses and delegating non-deterministic work to **Claude Code, Antigravity, Codex, or OpenCode** while owning deterministic state, governance, sandboxing, and multi-repo lifecycle coordination.

### Scenario 3: Five-Step Human-Agentic Lifecycle & Core Product Pillars
- **Given** founders need to understand how humans and agents collaborate end-to-end
- **When** a visitor reads the workflow and pillars sections of `/projects/alveron/`
- **Then** the case study presents the five-step lifecycle:
  1. **Express your intent & hypothesis**
  2. **Review the plan**
  3. **Build autonomously and safely**
  4. **Review the code changes**
  5. **Deploy and learn** — capturing **shared learning** that makes each iteration smarter,
- **And** it highlights Alveron's three foundational product pillars:
  - **Security & Privacy**
  - **Apache 2.0 Open Source**
  - **Portable** — run locally or remote.

### Scenario 4: Complete Removal of Internal Tech-Stack Language & Sanitization Enforcement
- **Given** the previous version of `src/content/projects/alveron.md` included a `## Tech Stack` section, a `'Go'` tag, and references to Go, TypeScript, Restate, Google CEL, Bubbletea, MicroVMs, and Git Worktrees
- **When** `src/content/projects/alveron.md`, `dist/projects/alveron/index.html`, `dist/llms.txt`, and `dist/llms-full.txt` are inspected via word-boundary regex assertions
- **Then** the `## Tech Stack` section is removed and zero internal implementation stack terms (`/\bGo\b/`, `TypeScript`, `Restate`, `Google CEL`, `/\bCEL\b/`, `Bubbletea`, `microVM`/`MicroVMs`, `Git Worktrees`/`worktree`, `Protobuf`, `gRPC`) appear in frontmatter, prose, or diagrams,
- **And** zero legacy or confidential strings (`Aliveness Dev`, `aliveness-dev`, `~/repos/`, `/Users/`, `PES-`) appear anywhere in the case study or compiled output.

### Scenario 5: Build-Time Pele SVG Diagrams & Automated Verification
- **Given** `src/content/projects/alveron.md` contains two fenced ` ```mermaid ` diagrams in progressive-disclosure order: (1) the five-step human-agentic closed loop with shared learning and (2) the Alveron Control Plane sitting above pluggable AI agent harnesses
- **When** `pnpm run build` and `pnpm run test` execute
- **Then** exactly two diagrams compile at build time via `src/lib/pele-diagrams.ts` into inline `<svg>` elements inside `<figure class="mermaid-diagram pele">` with Catppuccin styling, zero escaped HTML artifacts (`&lt;`/`&gt;`), and zero client-side diagram `<script>` tags,
- **And** `src/lib/__tests__/site-build.test.ts` passes all sanitization, word-boundary tech-stack-free, positioning, executive metadata, and Pele SVG assertions,
- **And** `pnpm run check` (`astro check`), ESLint, Prettier, and `pnpm run build` complete with zero errors.

---

## Appendix A: Decision Log

| Decision Branch | Context & Problem | Selected Option & Decision | Consequences & Rationale |
| :--- | :--- | :--- | :--- |
| **Branch 1 (External Agent Harnesses vs. Internal Tech Stack)** | The change requires removing tech-stack-specific language while explicitly explaining how Alveron delegates to Claude Code, Antigravity, Codex, and OpenCode. | Remove all *internal implementation stack* terms (Go, TypeScript, Restate, Google CEL, Bubbletea, MicroVMs, Git Worktrees, Protobuf/gRPC, `## Tech Stack`), while retaining the *external AI agent harness names* (`Claude Code`, `Antigravity`, `Codex`, `OpenCode`) specifically to anchor the Control Plane vs. Agent Harness distinction. | Preserves the exact category positioning requested for technical founders without cluttering the case study with implementation trivia that distracts non-technical founders. |
| **Branch 2 (Progressive Disclosure & Diagram Ordering for Dual Personas)** | Leading with Control Plane terminology alienates non-technical founders, while omitting it leaves technical founders wondering how Alveron differs from Claude Code. | Order the narrative and diagrams from universal to architectural: open with *"People and agents, building together"* and the **5-step workflow + Diagram 1** (accessible to non-technical founders), then introduce **Control Plane vs. Agent Harness + Diagram 2** (answering technical founders' primary architectural question), followed by explicit value takeaways for both personas and core trust/portability pillars. | Serves both personas cleanly without dumbing down the architecture or overwhelming non-technical readers above the fold. |
| **Branch 3 (Case-Study Voice & Canonical URL Placement)** | `src/content.config.ts` and `ProjectLayout.astro` have no `website` frontmatter field, and `/projects/` cards expect action-anchored case-study descriptions rather than pure ad copy. | Keep card `description` and `outcome` anchored in portfolio case-study voice (`Built Alveron—...`), use **Alveron** consistently (avoiding unexplained `ALV` shorthand), and link `https://www.alveron.ai` prominently in the opening and closing Markdown prose. | Matches sibling case studies (`evolve.md`, `whisperguide.md`), avoids unnecessary schema/layout churn, and syndicates cleanly to `llms-full.txt`. |
| **Branch 4 (Word-Boundary Regex Guardrails)** | Naive substring checks like `.not.toContain('Go')` cause false positives on legitimate words like `Governance` or `Goals`, while only checking `'Go'` misses prose like `Go CLI`. | Extend `src/lib/__tests__/site-build.test.ts` with word-boundary regex assertions (`/\bGo\b/`, `/\bRestate\b/i`, `/\bGoogle CEL\b\|\bCEL\b/`, `/\bBubbletea\b/i`, `/\bmicroVMs?\b/i`, `/\bworktrees?\b/i`, `/##\s+Tech Stack/i`) alongside positive assertions for `https://www.alveron.ai`, `Apache 2.0`, `Product Engineering Control Plane`, and exact 2-diagram Pele SVG verification. | Prevents false positives while deterministically blocking any reintroduction of internal tech-stack jargon in source Markdown or compiled HTML. |
