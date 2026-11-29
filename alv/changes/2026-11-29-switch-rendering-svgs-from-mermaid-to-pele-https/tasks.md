---
id: "tasks:2026-11-29-switch-rendering-svgs-from-mermaid-to-pele-https"
title: "Tasks: Switch Build-Time Diagram SVG Rendering from Mermaid to Pele"
status: "draft"
tier: "standard"
created: "2026-11-29"
owner: "keolo"
parent: "none"
related:
  - "proposal:2026-11-29-switch-rendering-svgs-from-mermaid-to-pele-https"
  - "spec:2026-11-29-switch-rendering-svgs-from-mermaid-to-pele-https"
  - "design:2026-11-29-switch-rendering-svgs-from-mermaid-to-pele-https"
---

# Execution Tasks: Switch Build-Time Diagram SVG Rendering from Mermaid to Pele

## Task T1: Swap Mermaid Dependency for Pele & Implement `remarkPeleDiagrams`
- status: PENDING
- blocked_by: []
- blocks: [T2, T3, T4, T5]
- **Spec Scenarios**: Scenario 1, Scenario 4, Scenario 5
- **Description**:
  Remove `mermaid` (`13.0.0-alpha.3`) and install `pele` via `pnpm` (`package.json` and `pnpm-lock.yaml`). Inspect the installed `pele` TypeScript types and runtime behavior for `render()` (including error handling on invalid syntax and unsupported diagram types like `zenuml`). Create `src/lib/pele-diagrams.ts` exporting `remarkPeleDiagrams` (default), `renderPeleSvg`, and `clearPeleCache` with SHA-256 caching and fail-fast error handling including the source file path. Update `astro.config.mjs` to use `remarkPeleDiagrams` and remove `src/lib/mermaid-v13.ts`.
### Acceptance Criteria
  - [x] `package.json` and `pnpm-lock.yaml` depend on `pele` and no longer depend on `mermaid`.
  - [x] `src/lib/pele-diagrams.ts` renders ```` ```mermaid ```` code blocks synchronously via `pele`'s `render()` into `<figure class="mermaid-diagram pele" role="img" aria-label="Mermaid diagram">${svg}</figure>`.
  - [x] `renderPeleSvg` throws a descriptive error including `filePath` on empty blocks, invalid syntax, or unsupported diagram types.
  - [x] `astro.config.mjs` uses `remarkPeleDiagrams` and `src/lib/mermaid-v13.ts` is deleted.

```yaml
status: COMPLETED
```
## Task T2: Configure Catppuccin Mocha Pele CSS Variables in `src/styles/global.css`
- status: PENDING
- blocked_by: [T1]
- blocks: [T3, T4, T5]
- **Spec Scenarios**: Scenario 2
- **Description**:
  Inspect the `--pele-*` CSS custom properties referenced in SVGs emitted by the installed `pele` version. Update `.mermaid-diagram` in `src/styles/global.css` to map all active `--pele-*` variables (`--pele-bg`, `--pele-fg`, `--pele-muted`, `--pele-line`, `--pele-surface`, `--pele-surface-alt`, `--pele-border`, `--pele-accent`, `--pele-error`, `--pele-font`, `--pele-radius`, and `--pele-series-1` through `--pele-series-8`) to the existing Catppuccin Mocha `@theme` tokens (`--color-mocha-*` and `--font-sans`).
### Acceptance Criteria
  - [x] `.mermaid-diagram` in `src/styles/global.css` defines Catppuccin Mocha mappings for all `--pele-*` variables consumed by Pele's SVG output.
  - [x] Flowcharts and multi-series timelines inherit Mocha Mantle/Surface0 surfaces, Mocha Text (`#cdd6f4`) labels, and Mocha pastel accents with WCAG AA readability.

```yaml
status: COMPLETED
```
## Task T3: Audit & Normalize All 21 Content Diagrams for Pele Compatibility
- status: PENDING
- blocked_by: [T1, T2]
- blocks: [T4, T5]
- **Spec Scenarios**: Scenario 3
- **Description**:
  Run `pnpm run build` and inspect the rendered `<svg>` markup for all 21 ```` ```mermaid ```` diagrams across the 8 files in `src/content/` (`about.md`, `ai-harness-vs-guardrails.md`, `planned-vs-unplanned-work-in-agentic-development.md`, `spec-driven-development.md`, `evolve.md`, `global-peace-yes.md`, `joyo.md`, `riiu.md`). Verify there are no escaped raw HTML tag artifacts (`&lt;b&gt;`, `&lt;small&gt;`, `&lt;code&gt;`, `&lt;br/&gt;`), literal `\n` characters, broken inline `style` rules, or malformed `timeline` SVGs. Normalize any incompatible label syntax in `src/content/` while preserving diagram meaning and Mocha visual hierarchy.
### Acceptance Criteria
  - [x] All 21 diagrams across all 8 content files render to valid, non-empty inline `<svg>` elements during `pnpm run build`.
  - [x] Zero escaped literal HTML tag artifacts (`&lt;b&gt;`, `&lt;small&gt;`, `&lt;code&gt;`) or broken `\n` sequences appear inside rendered diagram SVGs in `dist/`.
  - [x] All 3 `timeline` diagrams (`evolve.md`, `joyo.md`, `riiu.md`) and all 18 flowcharts/graphs render cleanly with readable Mocha styling.

```yaml
status: COMPLETED
```
## Task T4: Update Unit Tests, Build Integration Tests & Documentation
- status: PENDING
- blocked_by: [T1, T2, T3]
- blocks: [T5]
- **Spec Scenarios**: Scenario 1, Scenario 2, Scenario 3, Scenario 4, Scenario 5
- **Description**:
  Replace `src/lib/__tests__/mermaid-v13.test.ts` with `src/lib/__tests__/pele-diagrams.test.ts` covering flowchart rendering, timeline rendering, Pele CSS variable presence, cache behavior, zero `<script>` tags, and fail-fast errors on empty/invalid/unsupported (`zenuml`) diagrams with file paths. Update `src/lib/__tests__/site-build.test.ts` to assert zero `<script>` references to `mermaid` or `pele`, valid inline `<svg>` figures on diagram pages, and no escaped raw HTML tag artifacts in rendered diagrams. Update `package.json` `description` and `README.md` to document Pele (`https://pele.run/`) instead of Mermaid v13 Alpha.
### Acceptance Criteria
  - [x] `src/lib/__tests__/mermaid-v13.test.ts` is removed and replaced by `src/lib/__tests__/pele-diagrams.test.ts`.
  - [x] `src/lib/__tests__/site-build.test.ts` verifies Pele-rendered inline SVGs and zero client-side diagram scripts across built pages.
  - [x] `package.json` and `README.md` accurately describe Pele build-time SVG rendering.

```yaml
status: COMPLETED
```
## Task T5: Run Full Verification Gate (`make maintain`)
- status: PENDING
- blocked_by: [T1, T2, T3, T4]
- blocks: []
- **Spec Scenarios**: Scenario 1, Scenario 2, Scenario 3, Scenario 4, Scenario 5
- **Description**:
  Execute the full maintenance and build verification pipeline (`pnpm run check`, `pnpm run lint`, `pnpm run format:check`, `pnpm run build`, and `pnpm run test`) to confirm zero TypeScript, ESLint, Prettier, unit test, or build integration regressions.
### Acceptance Criteria
  - [x] `pnpm run check` passes with zero errors.
  - [x] `pnpm run lint` and `pnpm run format:check` pass with zero errors.
  - [x] `pnpm run build` and `pnpm run test` pass completely with all 21 diagrams rendered cleanly as inline SVGs.

```yaml
status: COMPLETED
```
