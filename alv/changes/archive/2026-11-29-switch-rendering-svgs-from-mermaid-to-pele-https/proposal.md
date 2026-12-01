---
id: "proposal:2026-11-29-switch-rendering-svgs-from-mermaid-to-pele-https"
title: "Switch Build-Time Diagram SVG Rendering from Mermaid v13 Alpha to Pele"
status: "completed"
tier: "standard"
created: "2026-11-29"
owner: "keolo"
parent: "none"
related:
  - "spec:2026-11-29-switch-rendering-svgs-from-mermaid-to-pele-https"
  - "design:2026-11-29-switch-rendering-svgs-from-mermaid-to-pele-https"
  - "tasks:2026-11-29-switch-rendering-svgs-from-mermaid-to-pele-https"
archived_at: "2026-12-01"
---

# Proposal: Switch Build-Time Diagram SVG Rendering from Mermaid v13 Alpha to Pele

## Problem Statement

`keolo.com` currently renders all 21 fenced ```` ```mermaid ```` diagrams across 8 Markdown content files (`src/content/pages/about.md`, 3 posts, and 4 project case studies) into inline `<svg>` elements at build time using `mermaid@13.0.0-alpha.3` via a custom remark plugin (`src/lib/mermaid-v13.ts`) [F1, F2].

Relying on `mermaid@13.0.0-alpha.3` introduces several drawbacks:

1. **Pre-release alpha dependency**: `mermaid` is pinned to an unstable alpha release (`13.0.0-alpha.3`) solely to get DOM-free Node.js SVG rendering without Puppeteer/JSDOM, bringing a heavy dependency tree and alpha breakage risk [F1, F2].
2. **JS-coupled theming instead of native CSS tokens**: Mermaid v13 requires maintaining a JavaScript `MOCHA_MERMAID_THEME` configuration object (`themeVariables` + 12-step `cScale*` arrays) in `src/lib/mermaid-v13.ts` rather than consuming the site's Catppuccin Mocha CSS design tokens directly from `src/styles/global.css` [F2, F3].
3. **Slower async build-time rendering**: `mermaid.render()` is asynchronous and heavier per diagram compared to Pele (`https://pele.run/`, `obsidianmd/pele`), a zero-dependency, synchronous Mermaid-to-SVG renderer built by the Obsidian team that natively themes SVGs via `--pele-*` CSS custom properties [F4].

## Hypothesis & Target Outcomes

Replacing `mermaid@13.0.0-alpha.3` with `pele` (`https://pele.run/`) in the build-time remark pipeline while preserving zero-client-JS inline `<svg>` output and Catppuccin Mocha visual cohesion will:

- **Eliminate the alpha Mermaid dependency**: Replace `mermaid@13.0.0-alpha.3` with the zero-dependency `pele` npm package in `package.json` and `pnpm-lock.yaml` [F1, F4].
- **Simplify & speed up build-time rendering**: Render all fenced ```` ```mermaid ```` blocks synchronously via `pele`'s `render()` API inside a dedicated remark plugin (`src/lib/pele-diagrams.ts`), retaining SHA-256 caching and fail-fast error reporting with source file paths [F2, F4].
- **Unify diagram theming with CSS tokens**: Drive diagram colors, borders, typography, and multi-series timeline palettes natively through `--pele-*` CSS variables mapped to the site's Catppuccin Mocha `@theme` tokens in `src/styles/global.css` [F3, F4].
- **Ensure 100% compatibility across all 21 site diagrams**: Audit and verify all 18 flowcharts/graphs and 3 `timeline` diagrams (including inline `style` declarations, subgraphs, escaped newlines, and HTML formatting tags like `<br/>`, `<b>`, `<small>`, `<code>`) so every diagram renders cleanly with high contrast and zero syntax artifacts [F5].
- **Maintain zero client-side diagram JS and full test coverage**: Preserve `<figure class="mermaid-diagram" ...><svg>...</svg></figure>` semantics, zero `<script>` tags for diagram rendering, and full passing status across unit tests, build integration tests, typecheck, lint, and formatting [F6].

## Scope Tier & Boundaries

- **Tier**: `standard` (Full Mode across Layers 1–3)
- **In Scope**:
  - Installing `pele` and removing `mermaid` (`13.0.0-alpha.3`) from `package.json` and lockfiles.
  - Replacing `src/lib/mermaid-v13.ts` with `src/lib/pele-diagrams.ts` and wiring it into `astro.config.mjs`.
  - Mapping Catppuccin Mocha tokens to `--pele-*` CSS custom properties in `src/styles/global.css`.
  - Auditing and, if needed, adjusting any of the 21 Markdown diagram blocks in `src/content/` for Pele rendering compatibility (e.g., HTML tags or inline style handling).
  - Updating unit tests (`src/lib/__tests__/pele-diagrams.test.ts`), build integration tests (`src/lib/__tests__/site-build.test.ts`), `package.json` description, and `README.md`.
- **Out of Scope**:
  - Changing the Markdown fence language away from ```` ```mermaid ```` (authors continue writing standard ```` ```mermaid ```` blocks).
  - Adding client-side interactive pan/zoom scripts (`pele.mount()` in the browser); diagrams remain 100% static build-time inline SVGs.
  - Redesigning the overall Catppuccin Mocha site palette or non-diagram components.

## Domain Invariants & Constraints

1. **Zero Client-Side Diagram JavaScript**: No Pele or Mermaid runtime script may be shipped to the browser; all diagrams must compile to inline `<svg>` during `astro build` / `astro dev`.
2. **Fail-Fast Build Errors**: Invalid Mermaid syntax or unsupported diagram types must fail the build immediately with an error message identifying the offending source file path.
3. **Catppuccin Mocha Visual Fidelity & WCAG AA Contrast**: Rendered flowcharts and timelines must visually integrate with the Mocha Mantle (`#181825`) diagram frame and Mocha Text (`#cdd6f4`) foreground with readable labels, edges, and borders.
4. **Authoring Compatibility**: All existing ```` ```mermaid ```` code fences in `src/content/` continue using `mermaid` as the fence info string.

## Evidence & References

- **[F1]** `package.json`: Currently depends on `"mermaid": "13.0.0-alpha.3"` and describes the site as using "Mermaid v13 Alpha".
- **[F2]** `src/lib/mermaid-v13.ts` & `astro.config.mjs`: Remark plugin (`remarkMermaidV13`) intercepts `node.lang === 'mermaid'`, caches renders by SHA-256, and wraps output in `<figure class="mermaid-diagram" role="img" aria-label="Mermaid diagram">${svg}</figure>`.
- **[F3]** `src/styles/global.css`: Defines 26 official Catppuccin Mocha `@theme` tokens (`--color-mocha-*`) and `.mermaid-diagram` container styles (`border: 1px solid var(--color-mocha-surface1)`, `background-color: var(--color-mocha-mantle)`).
- **[F4]** Pele (`https://pele.run/`, `https://github.com/obsidianmd/pele`, npm package `pele`): Zero-dependency, synchronous Mermaid-to-SVG renderer supporting Mermaid 12.1 syntax (including flowcharts and timelines) and native CSS variable theming (`--pele-bg`, `--pele-fg`, `--pele-muted`, `--pele-line`, `--pele-surface`, `--pele-surface-alt`, `--pele-border`, `--pele-accent`, `--pele-font`, `--pele-radius`, `--pele-series-1..8`).
- **[F5]** Content inventory across `src/content/`: 21 diagrams across 8 files — 18 `flowchart`/`graph` diagrams (14 with Mocha inline `style` rules, 10 with `<br>`/`<b>`/`<small>`/`<code>` tags, 1 with `\n`) and 3 `timeline` diagrams (`evolve.md`, `joyo.md`, `riiu.md`).
- **[F6]** `src/lib/__tests__/mermaid-v13.test.ts` & `src/lib/__tests__/site-build.test.ts`: Existing Vitest unit and build-output assertions for inline SVG rendering, Mocha theming, error reporting, and zero client-side scripts.

## Success Metrics & Verification Plan

- `pnpm run build` completes cleanly with all 21 diagrams rendered as valid inline `<svg>` elements in `dist/`.
- `pnpm run test` passes all unit tests for `remarkPeleDiagrams` and build integration tests in `site-build.test.ts`.
- `pnpm run check`, `pnpm run lint`, and `pnpm run format:check` pass with zero errors.
- Zero references to `mermaid@13.0.0-alpha.3` or the `mermaid` npm package remain in `package.json`, lockfiles, or `src/lib/`.
