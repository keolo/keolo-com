---
id: "spec:2026-12-01-alveron-i-m-renaming-it-from-aliveness-dev-as"
title: "Project Case Study: Alveron (AI-Native Product Engineering System)"
status: "draft"
tier: "standard"
created: "2026-12-01"
owner: "keolo"
parent: "none"
related: []
---

# Behavioral Specification: Project Case Study: Alveron (AI-Native Product Engineering System)

## Overview

This specification defines the observable behavior, content architecture, brand transition rules, and automated verification requirements for adding **Alveron** (formerly developed internally as Aliveness Dev) as a featured project case study on `keolo.com`.

Alveron is an **AI-Native Product Engineering System (PES)**—a multi-repository orchestration platform, Go CLI/TUI, declarative policy & gate engine, and hardware-isolated autonomous agent runtime where product leaders, engineers, and AI coding agents collaborate from intent to production. The case study lives in `src/content/projects/alveron.md`, adheres to `src/content.config.ts`, renders build-time Pele SVG architecture diagrams, and integrates cleanly into the 5-project portfolio grid and LLM/SEO syndication pipelines.

---

## Requirements & Scenarios

### Scenario 1: Case Study Content Rendering & Executive Metadata
- **Given** `src/content/projects/alveron.md` exists with valid `projects` Content Collection frontmatter (`title: 'Alveron'`, `draft: false`, `weight: 10`, `role`, `stage`, `timeline`, `outcome`, `tags`, `cover`, `showtoc: false`)
- **When** the Astro site builds (`pnpm run build`) or runs in local development
- **Then** the route `/projects/alveron/` is generated and rendered through `src/layouts/ProjectLayout.astro`,
- **And** the page displays the `Executive project summary` metadata grid (`Role`, `Stage / Domain`, `Timeline`, `Key Outcome`),
- **And** the prose articulates the Problem, 5-Layer Product Engineering Architecture, Core Technical Subsystems (Go CLI/TUI & Git worktrees, Google CEL bifurcated gates, Restate durable workflows, Microsandbox microVM isolation, Protobuf/gRPC contracts & agent skills), Stack, and Measurable Outcomes,
- **And** `pnpm run check` (`astro check`) passes with zero schema or TypeScript errors.

### Scenario 2: Rebrand Enforcement & Confidentiality Sanitization
- **Given** the underlying source workspace (`~/repos/aliveness-dev/workspace/`) contains legacy "Aliveness Dev" naming, local filesystem paths, and internal Linear issue IDs
- **When** `src/content/projects/alveron.md` and the compiled production output (`dist/projects/alveron/index.html`, `dist/llms.txt`, `dist/llms-full.txt`) are inspected
- **Then** the platform is referred to exclusively as **Alveron** across titles, headings, prose, diagrams, and metadata,
- **And** zero occurrences of `"Aliveness Dev"`, `aliveness-dev`, local paths (`~/repos/` or `/Users/`), or internal Linear ticket IDs (`PES-33`, `PES-124`, etc.) appear in the case study or its compiled HTML output,
- **And** all site-wide confidentiality boundaries in `src/lib/__tests__/site-build.test.ts` continue to pass.

### Scenario 3: Build-Time Pele SVG Architecture Diagrams
- **Given** `src/content/projects/alveron.md` contains fenced ` ```mermaid ` code blocks depicting Alveron's 5-layer Product Engineering System & sandbox isolation architecture and its bifurcated human-agent lifecycle
- **When** `pnpm run build` runs the Astro + Pele pipeline (`src/lib/pele-diagrams.ts`)
- **Then** every diagram compiles at build time into an inline `<svg>` inside `<figure class="mermaid-diagram pele">`,
- **And** zero client-side Mermaid or Pele `<script>` tags are emitted in the HTML,
- **And** zero raw escaped HTML artifacts (`&lt;b&gt;`, `&lt;br&gt;`, etc.) appear inside rendered SVG figures,
- **And** diagrams use the site's Catppuccin palette and remain readable across mobile (375px) and desktop viewports.

### Scenario 4: Balanced Portfolio Grids (4 Featured on Homepage & 5 on Projects Index)
- **Given** five published projects exist (`Alveron`, `Evolve`, `JOYO`, `Global Peace Yes`, `Riiu`) with `Alveron` weighted first (`weight: 10`)
- **When** a visitor loads the homepage `/` Selected Work section
- **Then** the grid displays the top 4 featured projects sorted by weight (`Alveron`, `Evolve`, `JOYO`, `Global Peace Yes`) in a symmetrical 2×2 card grid (`projects.slice(0, 4)`),
- **And** the "All projects →" link navigates to `/projects/`
- **When** a visitor loads `/projects/`
- **Then** all five projects render in weight-sorted order with Alveron appearing first,
- **And** the Alveron card displays its cover image (`public/images/covers/alveron.webp`) or gracefully falls back to the typographic monogram without broken image links,
- **And** `/projects/` page metadata description includes `Alveron` alongside `JOYO, Evolve, Global Peace Yes, and Riiu`.

### Scenario 5: SEO, RSS, and LLM Index Syndication & Conversion CTA
- **Given** `alveron.md` is published with `draft: false`
- **When** the production build completes
- **Then** `/projects/alveron/` is included in `dist/sitemap-0.xml` (referenced by `sitemap-index.xml`),
- **And** `dist/llms.txt` lists Alveron with its executive description and URL,
- **And** `dist/llms-full.txt` embeds the complete Markdown body of the Alveron case study,
- **And** `/projects/alveron/` includes valid OpenGraph, Twitter card, canonical URL, and the contextual conversion CTA (`Navigating a similar technical inflection point?` → `Talk Through Your Priorities`).

### Scenario 6: Automated Verification & ALV Gate Conformance
- **Given** the implementation and test updates in `src/lib/__tests__/site-build.test.ts` are complete
- **When** an engineer runs `pnpm run maintain` (or `astro check`, ESLint, Prettier, Vitest, and `astro build`) and `alv gate check dor`
- **Then** all unit and build-output assertions—including the Alveron slug in the executive metadata check and the legacy-name sanitization test—pass with zero failures,
- **And** all local Layer 1–3 ALV DoR gates report `[PASS]`.

---

## Appendix A: Decision Log

| Decision Branch | Context & Problem | Selected Option & Decision | Consequences & Rationale |
| :--- | :--- | :--- | :--- |
| **Branch 1 (Brand Positioning & Renaming)** | The source workspace (`~/repos/aliveness-dev/workspace/`) uses the legacy name "Aliveness Dev", while the user is renaming the platform to **Alveron**. | Publish exclusively under **Alveron** (`/projects/alveron/`, `title: 'Alveron'`) and enforce automated test guards preventing `"Aliveness Dev"`, `aliveness-dev`, or local path leakage. | Establishes clean brand equity for Alveron from day one on `keolo.com` and prevents confusion for prospective buyers and LLM crawlers. |
| **Branch 2 (Portfolio Weight & 4-Card Featured Homepage Grid)** | Adding a 5th project to the catalog creates an odd card count if rendered unchecked on the homepage's 2-column grid. | Assign Alveron `weight: 10` (first in sort order) and feature the top 4 projects (`projects.slice(0, 4)`) in a symmetrical 2×2 grid on `/`, while presenting the complete 5-project catalog on `/projects/`. | Highlights Alveron alongside top case studies while maintaining visual symmetry and 4 cards on the homepage with zero orphan whitespace. |
| **Branch 3 (Architecture Storytelling & Diagrams)** | Alveron spans 5 engineering layers, a Go CLI/TUI, Google CEL bifurcated gates, Restate workflows, and Microsandbox microVMs; prose alone undersells the systems depth. | Embed two build-time Pele-compiled ` ```mermaid ` diagrams (System Architecture + 5-Layer Lifecycle & Bifurcated Gate Loop) styled in Catppuccin Macchiato/Frappé tokens, using plain newline labels (`\n`) rather than HTML tags. | Delivers crisp visual architecture proof with zero client-side JavaScript and guarantees Pele rendering compatibility without escaped HTML artifacts. |
| **Branch 4 (Cover Asset & Gallery Strategy)** | All four existing projects display `.webp` covers in `public/images/covers/`, whereas Alveron is a CLI/platform without a marketing screenshot gallery yet. | Include a dedicated `public/images/covers/alveron.webp` cover asset matching the site's dark Catppuccin aesthetic, leave `gallery: []` (cleanly omitted by `ProjectLayout.astro`), and preserve the monogram fallback. | Maintains visual parity across all five cards on `/` and `/projects/` without fabricating fake UI screenshots or leaving empty carousel containers. |
