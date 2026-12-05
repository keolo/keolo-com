---
id: "tasks:2026-12-01-alveron-i-m-renaming-it-from-aliveness-dev-as"
title: "Tasks: Project Case Study: Alveron (AI-Native Product Engineering System)"
status: "draft"
tier: "standard"
created: "2026-12-01"
owner: "keolo"
parent: "none"
related: []
---

# Execution Tasks: Project Case Study: Alveron

## Task T1: Create Alveron Cover Asset (`public/images/covers/alveron.webp`)

```yaml
status: COMPLETED
blocked_by: []
blocks: [T2, T3]
```

- **Spec Scenarios**: Scenario 1, Scenario 4
- **Description**:
  Create a dark-mode 16:10 cover image at `public/images/covers/alveron.webp` matching the Catppuccin Macchiato/Frappé visual aesthetic of `evolve.webp` and `joyo.webp`, representing Alveron's AI-native product engineering & multi-layer orchestration theme. Optimize file size (< 120KB WebP) for fast page loads and OpenGraph previews.
### Acceptance Criteria
  - [x] `public/images/covers/alveron.webp` exists and renders cleanly at 16:10 aspect ratio.
  - [x] Visual palette harmonizes with Catppuccin Macchiato/Frappé dark surfaces used across `keolo.com`.
  - [x] Asset loads with zero broken links in `ProjectLayout.astro`, `/projects/`, and `/`.

## Task T2: Author Alveron Project Case Study (`src/content/projects/alveron.md`)

```yaml
status: COMPLETED
blocked_by: [T1]
blocks: [T3, T4, T5]
```

- **Spec Scenarios**: Scenario 1, Scenario 2, Scenario 3, Scenario 5
- **Description**:
  Create `src/content/projects/alveron.md` conforming to `src/content.config.ts` (`title: 'Alveron'`, `draft: false`, `weight: 10`, `role`, `stage`, `timeline`, `outcome`, `cover`, `tags`). Write an executive-grade narrative covering the problem, 5-layer knowledge-grounded lifecycle, Go CLI/TUI & Git worktree isolation, Google CEL bifurcated policy gates, Restate durable workflows, Microsandbox hardware microVM isolation, Protobuf/gRPC contracts, modular agent skills, stack, and outcomes. Embed two Pele-compatible ` ```mermaid ` diagrams using plain `\n` labels and Catppuccin styling. Enforce strict rebrand sanitization (zero `"Aliveness Dev"`, `aliveness-dev`, local paths, or private Linear IDs).
### Acceptance Criteria
  - [x] `src/content/projects/alveron.md` passes `astro check` with zero schema errors.
  - [x] Executive metadata (`role`, `stage`, `timeline`, `outcome`) populates `Executive project summary` in `ProjectLayout.astro`.
  - [x] Both ` ```mermaid ` blocks compile via Pele into inline `<svg>` elements with zero escaped HTML tags and zero client-side JS.
  - [x] Zero occurrences of `"Aliveness Dev"`, `aliveness-dev`, `~/repos/`, or internal Linear IDs (`PES-*`) appear in the file.

## Task T3: Configure 4-Card Featured Homepage Grid & Update Projects Metadata

```yaml
status: COMPLETED
blocked_by: [T2]
blocks: [T4, T5]
```

- **Spec Scenarios**: Scenario 4, Scenario 5
- **Description**:
  Update `src/pages/index.astro` so the featured Selected Work section remains 4 cards (`projects.slice(0, 4)`), displaying the top 4 weight-sorted projects (`Alveron`, `Evolve`, `JOYO`, `Global Peace Yes`) in a symmetrical 2×2 grid with the "All projects →" link pointing to `/projects/`. Update `src/pages/projects/index.astro` to display the full 5-project catalog and update `<BaseLayout description="...">` to include `Alveron`.
### Acceptance Criteria
  - [x] Homepage `/` Selected Work displays exactly 4 featured cards (`Alveron`, `Evolve`, `JOYO`, `Global Peace Yes`) in a balanced 2×2 grid.
  - [x] `/projects/` displays all 5 projects with executive role and outcome badges.
  - [x] `src/pages/projects/index.astro` meta description lists `Alveron` alongside the other four case studies.
  - [x] Hover transitions, typography, and WCAG AA contrast remain consistent with existing project cards.

## Task T4: Verify SEO, Sitemap, and LLM Index Syndication

```yaml
status: COMPLETED
blocked_by: [T2, T3]
blocks: [T5]
```

- **Spec Scenarios**: Scenario 5
- **Description**:
  Run a production build (`pnpm run build`) and verify `/projects/alveron/` is emitted to `dist/projects/alveron/index.html`, indexed in `dist/sitemap-0.xml`, summarized in `dist/llms.txt`, and embedded in full in `dist/llms-full.txt`, with valid OpenGraph/Twitter tags and the contextual conversion CTA.
### Acceptance Criteria
  - [x] `dist/projects/alveron/index.html` renders cleanly with full executive summary, inline Pele SVGs, and `Talk Through Your Priorities` CTA.
  - [x] `dist/llms.txt` and `dist/llms-full.txt` include Alveron with zero `"Aliveness Dev"` leakage.
  - [x] `dist/sitemap-0.xml` includes `https://keolo.com/projects/alveron/`.

## Task T5: Add Automated Tests & Run Full Maintenance & Gate Verification

```yaml
status: COMPLETED
blocked_by: [T2, T3, T4]
blocks: []
```

- **Spec Scenarios**: Scenario 2, Scenario 3, Scenario 6
- **Description**:
  Extend `src/lib/__tests__/site-build.test.ts` to add `'alveron'` to the project executive metadata/CTA test loop, add a dedicated Alveron rebrand & sanitization test suite, and assert inline Pele SVG rendering on `/projects/alveron/`. Run the full maintenance suite (`pnpm run maintain` or `make maintain`) and confirm all checks pass.
### Acceptance Criteria
  - [x] `src/lib/__tests__/site-build.test.ts` verifies `/projects/alveron/` metadata, Pele SVGs, LLM syndication, and absence of `"Aliveness Dev"` / internal paths / `PES-*` IDs.
  - [x] `astro check`, ESLint, Prettier, Vitest, and `astro build` all pass with zero errors.
  - [x] Local ALV quality gates pass cleanly.
