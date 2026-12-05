---
id: "proposal:2026-12-01-alveron-i-m-renaming-it-from-aliveness-dev-as"
title: "Project Case Study: Alveron (AI-Native Product Engineering System)"
status: "completed"
tier: "standard"
created: "2026-12-01"
owner: "keolo"
parent: "none"
related: []
archived_at: "2026-12-04"
---

# Proposal: Project Case Study: Alveron (AI-Native Product Engineering System)

## Problem Statement

`keolo.com` currently showcases four project case studies (`evolve.md`, `joyo.md`, `global-peace-yes.md`, and `riiu.md`) spanning deep-tech biosensing/VR advisory, 0→1 AI coaching, global civic tech, and livestream commerce [F1]. While these engagements demonstrate Fractional CTO execution across venture-backed products, the portfolio currently lacks a dedicated showcase for Keolo's flagship internal developer platform and AI-native engineering infrastructure—**Alveron** (formerly developed internally as Aliveness Dev) [F2, F3]:

1. **Missing AI-native engineering platform proof point**: Engineering leaders and founders evaluating Keolo for AI-native engineering strategy, developer productivity, and autonomous agent governance need concrete proof of production-grade orchestration systems—not just theoretical essays [F1, F4].
2. **Brand transition from legacy internal naming**: The underlying workspace (`~/repos/aliveness-dev/workspace/`) still carries the legacy working title "Aliveness Dev" across its README, CLI docs, and Homebrew tap references [F2, F3]. Publishing the case study requires consistently presenting the platform under its new public identity, **Alveron**, while keeping internal workspace paths, private ticket IDs, and unreleased operational details out of public copy [F2].
3. **Portfolio layout balance for five case studies**: Adding a fifth project to the portfolio introduces an odd card count if rendered unchecked across two-column grids [F5]. To maintain visual symmetry, the homepage Selected Work section will feature the top 4 weight-sorted projects (`Alveron`, `Evolve`, `JOYO`, `Global Peace Yes`) in a crisp 2×2 grid, while `/projects/` indexes the complete 5-project catalog.

## Hypothesis & Target Outcomes

Authoring and publishing an executive-grade project case study (`src/content/projects/alveron.md`) presenting **Alveron** as an AI-Native Product Engineering System (PES) architected and built by Keolo will:

- Establish unmistakable technical authority in AI-native software delivery, multi-repo orchestration, declarative policy gates, and hardware-isolated autonomous agent execution [assumption: founders and VP Engineering buyers seeking AI-native transformation strongly prefer leaders who have architected and operated production agentic engineering platforms].
- Complete the public brand introduction of **Alveron** cleanly, with zero leakage of the legacy "Aliveness Dev" name, local filesystem paths, or private internal references [F2, F3].
- Conform strictly to the Astro Content Collection schema (`src/content.config.ts`), executive metadata summary (`role`, `stage`, `timeline`, `outcome`), and build-time Pele SVG diagram pipeline (`src/lib/pele-diagrams.ts`) with zero client-side JavaScript [F1, F6].
- Automatically syndicate across `/projects/`, `/` (Selected Work top 4 featured projects), `/llms.txt`, `/llms-full.txt`, `/sitemap-index.xml`, and JSON-LD/OpenGraph metadata while keeping the homepage 4-card grid balanced [F1, F5].

## Scope Tier & Boundaries

- **Tier**: `standard` (Full Mode — `proposal.md`, `spec.md`, `design.md`, `tasks.md`).
- **In Scope**:
  - Authoring `src/content/projects/alveron.md` conforming to the `projects` Content Collection schema (`title: 'Alveron'`, `draft: false`, `weight: 10`, executive metadata, tags, and cover image reference).
  - Documenting Alveron's real architecture grounded in the workspace: 5-layer knowledge-grounded lifecycle (Intent → Spec → Execution → Knowledge → Evidence), Go CLI & Bubbletea TUI with Git worktree isolation, Google CEL declarative policy & bifurcated DoR/DoD gate engine, Restate durable workflow orchestration, Microsandbox hardware microVM isolation (`msb`) with air-gapped credentials, and Buf/AIP-compliant Protobuf contracts + modular agent skills [F3, F4].
  - Authoring build-time ` ```mermaid ` diagrams compiled via Pele (`src/lib/pele-diagrams.ts`) styled with the site's Catppuccin palette (system architecture overview + 5-layer lifecycle & bifurcated gate flow) [F6].
  - Creating or wiring a matching cover image asset (`public/images/covers/alveron.webp`) with graceful monogram fallback resilience [F5].
  - Updating `src/pages/projects/index.astro` meta description to include Alveron and ensuring a balanced 4-card featured grid on `/` (top 4 projects by weight) with the full 5-project catalog on `/projects/` [F5].
  - Extending automated verification in `src/lib/__tests__/site-build.test.ts` to cover `/projects/alveron/`, executive metadata, Pele inline SVGs, and strict legacy-name/sanitization checks [F6].
- **Non-Goals / Sanitization Boundary**:
  - Renaming repositories, Go modules, Homebrew taps, or internal code inside `~/repos/aliveness-dev/workspace/` (out of scope; this change only adds the project to `keolo.com`).
  - Publishing local machine paths (`~/repos/aliveness-dev/workspace/`), private Linear issue identifiers (e.g., `PES-33`, `PES-124`), internal credentials, or proprietary client engagements.
  - Shipping client-side diagram JavaScript or introducing new runtime dependencies.

## Domain Invariants & Constraints

- **Brand & Sanitization Invariant**: The published case study and compiled HTML/LLM outputs must refer to the platform exclusively as **Alveron** and contain zero occurrences of `"Aliveness Dev"`, local workspace paths, or private Linear ticket IDs [F2, F3].
- **Astro Content Schema Invariant**: `src/content/projects/alveron.md` must pass `astro check` and satisfy all `projects` collection fields in `src/content.config.ts` [F1].
- **Build-Time Pele SVG Invariant**: All fenced ` ```mermaid ` blocks must compile cleanly at build time via `src/lib/pele-diagrams.ts` into inline `<svg>` elements inside `<figure class="mermaid-diagram pele">` with zero client-side Mermaid/Pele scripts [F6].
- **Executive Metadata & CTA Invariant**: `/projects/alveron/` must render the full `Executive project summary` (`Role`, `Stage / Domain`, `Timeline`, `Key Outcome`) and contextual CTA (`Navigating a similar technical inflection point?` → `Talk Through Your Priorities`) via `ProjectLayout.astro` [F5, F6].
- **Canonical Title Invariant**: All site surfaces must continue enforcing Keolo's canonical title (`Fractional CTO & Partner`) validated by `site-build.test.ts` [F6].

## Evidence & Findings

- **[F1]** `src/content.config.ts` defines the `projects` collection (`src/content/projects/*.md`) with fields `title`, `description`, `draft`, `weight`, `tags`, `cover`, `gallery`, `showtoc`, `role`, `stage`, `timeline`, and `outcome`. Existing projects are `evolve.md` (15), `joyo.md` (15), `global-peace-yes.md` (20), and `riiu.md` (30).
- **[F2]** The change seed in `alv/changes/2026-12-01-alveron-i-m-renaming-it-from-aliveness-dev-as/spec.md` states: `"Add Alveron (I'm renaming it from Aliveness Dev) as another project. ~/repos/aliveness-dev/workspace/"`.
- **[F3]** Inspection of `~/repos/aliveness-dev/workspace/README.md`, `app-cli/README.md`, and `ops-agent-skills/README.md` confirms the platform is an AI-Native Product Engineering System (PES) comprising a Go CLI (`alv`) with Git worktree isolation, a 19+ skill agent catalog implementing interactive decision-tree loops, Buf/AIP Protobuf contracts (`shared-protos/`), and multi-repo manifest sync (`alv.yaml`).
- **[F4]** Inspection of `~/repos/aliveness-dev/workspace/docs/architecture/system-overview.md` and `docs/decisions/` confirms the core architecture: 5-layer artifact model (Intent, Specification, Execution, Knowledge, Evidence), Google CEL declarative policy & bifurcated gate engine, Restate durable virtual-object workflow engine, Bubbletea TUI with client-daemon IPC and zero-poll event sync, and sub-100ms Microsandbox (`msb`) hardware microVM isolation with pluggable runtimes (Microsandbox, Cloud Run, Kagent).
- **[F5]** `src/pages/projects/index.astro` and `src/pages/index.astro` render `getPublishedProjects()` in a `sm:grid-cols-2` grid, and `src/pages/projects/index.astro` currently hardcodes the page meta description listing only the four existing projects (`JOYO, Evolve, Global Peace Yes, and Riiu`). All four existing projects have `.webp` covers in `public/images/covers/`.
- **[F6]** `src/lib/pele-diagrams.ts` compiles ` ```mermaid ` blocks at build time via Pele, and `src/lib/__tests__/site-build.test.ts` enforces inline Pele SVGs, executive metadata on every project slug, canonical title consistency, and site-wide confidentiality boundaries.

## Success Metrics & Verification Plan

1. **Build & Type Safety**: `pnpm run check` (`astro check`), `pnpm run lint`, and `pnpm run build` (`astro build`) complete with zero errors.
2. **Brand & Sanitization Audit**: Automated tests in `src/lib/__tests__/site-build.test.ts` confirm `alveron.md` and `dist/projects/alveron/index.html` contain zero occurrences of `"Aliveness Dev"`, `~/repos/`, or internal Linear ticket IDs.
3. **Diagram Compilation**: All ` ```mermaid ` blocks in `alveron.md` compile via Pele into inline `<svg>` elements with zero client-side diagram scripts and zero escaped HTML tag artifacts.
4. **Catalog, Grid & Syndication**: `/projects/alveron/` renders with full executive metadata, `/` features the top 4 projects in a clean 2×2 grid, `/projects/` displays all 5 projects, and `/llms.txt` and `/llms-full.txt` dynamically index Alveron.
5. **ALV Quality Gates**: Local Layer 1–3 checks in `alv gate check dor` pass cleanly.
