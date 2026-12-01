---
id: "design:2026-11-29-switch-rendering-svgs-from-mermaid-to-pele-https"
title: "Technical Design: Switch Build-Time Diagram SVG Rendering from Mermaid to Pele"
status: "draft"
tier: "standard"
created: "2026-11-29"
owner: "keolo"
parent: "none"
related:
  - "proposal:2026-11-29-switch-rendering-svgs-from-mermaid-to-pele-https"
  - "spec:2026-11-29-switch-rendering-svgs-from-mermaid-to-pele-https"
  - "tasks:2026-11-29-switch-rendering-svgs-from-mermaid-to-pele-https"
---

# Technical Design: Switch Build-Time Diagram SVG Rendering from Mermaid to Pele

## 1. Architecture Overview

The site's Astro Markdown pipeline currently uses `remarkMermaidV13` (`src/lib/mermaid-v13.ts`) backed by `mermaid@13.0.0-alpha.3`. This change swaps the underlying rendering engine to **Pele** (`pele`) while keeping the build-time remark architecture, static inline `<svg>` output, and Catppuccin Mocha aesthetic intact:

```
Markdown (```mermaid ...```)
  │
  ▼
astro.config.mjs (unified remarkPlugins: [remarkPeleDiagrams])
  │
  ▼
src/lib/pele-diagrams.ts
  ├── SHA-256 cache lookup (svgCache)
  ├── pele.render(code)  ──► synchronous SVG generation
  ├── Validation & fail-fast error handling (with filePath)
  └── Wrap in <figure class="mermaid-diagram pele" role="img" aria-label="Mermaid diagram">{svg}</figure>
  │
  ▼
src/styles/global.css
  └── .mermaid-diagram / .pele sets --pele-* CSS variables mapped to Catppuccin Mocha @theme tokens
```

---

## 2. Dependency Migration

- **Remove**: `mermaid` (`13.0.0-alpha.3`) from `package.json` `dependencies`.
- **Add**: `pele` (latest stable v1 release) to `package.json` `dependencies` via `pnpm remove mermaid && pnpm add pele`.
- **Lockfile**: Update `pnpm-lock.yaml` (the project's primary lockfile per `Makefile`). Remove or avoid stale `mermaid` entries.
- **Metadata**: Update `package.json` `description` and `README.md` to reference Pele (`https://pele.run/`) instead of Mermaid v13 Alpha.

---

## 3. Remark Plugin Design (`src/lib/pele-diagrams.ts`)

Replace `src/lib/mermaid-v13.ts` with `src/lib/pele-diagrams.ts`:

### 3.1 Exports
- `clearPeleCache(): void` — clears the in-memory `Map<string, string>` cache (useful for isolated unit tests).
- `renderPeleSvg(code: string, filePath = 'unknown file'): string` — synchronous helper that hashes `code` with SHA-256, checks `svgCache`, invokes `render(code)` from `pele`, validates the output, caches, and returns the `<svg>` string.
- `default function remarkPeleDiagrams()` — remark plugin visiting all `code` mdast nodes where `node.lang === 'mermaid'` and replacing each with an `html` node:
  ```html
  <figure class="mermaid-diagram pele" role="img" aria-label="Mermaid diagram">${svg}</figure>
  ```

### 3.2 Fail-Fast Validation Strategy
During implementation, inspect the installed `pele` package's TypeScript definitions (`.d.ts`) to confirm the exact signature and error behavior of `render(code)`:
1. Reject empty/whitespace-only `code` immediately.
2. Wrap `render(code)` in `try / catch`.
3. Validate the returned result:
   - Ensure `result?.svg` is a non-empty string containing `<svg` and `</svg>`.
   - If `pele` returns an error property (e.g., `result.error`) or renders an error SVG (e.g., containing `pele-error` or a syntax error message rather than throwing), treat it as a failure and throw `new Error(\`Failed to render Mermaid diagram in \${filePath}: ...\`)`.
4. Ensure `astro.config.mjs` imports `remarkPeleDiagrams` from `./src/lib/pele-diagrams`.

---

## 4. Catppuccin Mocha CSS Variable Mapping (`src/styles/global.css`)

Pele styles its generated SVGs via `--pele-*` CSS custom properties inherited from the container. In `src/styles/global.css`, extend `.mermaid-diagram` with Catppuccin Mocha mappings derived directly from our existing `@theme` variables:

```css
.mermaid-diagram {
  margin: 2rem 0;
  padding: 1.5rem;
  border-radius: 0.75rem;
  border: 1px solid var(--color-mocha-surface1);
  background-color: var(--color-mocha-mantle);
  overflow-x: auto;
  display: flex;
  justify-content: center;

  /* Pele native CSS theming — Catppuccin Mocha */
  --pele-bg: var(--color-mocha-mantle);
  --pele-fg: var(--color-mocha-text);
  --pele-muted: var(--color-mocha-subtext0);
  --pele-line: var(--color-mocha-overlay2);
  --pele-surface: var(--color-mocha-surface0);
  --pele-surface-alt: var(--color-mocha-base);
  --pele-border: var(--color-mocha-surface2);
  --pele-accent: var(--color-mocha-blue);
  --pele-error: var(--color-mocha-red);
  --pele-font: var(--font-sans);
  --pele-radius: 8px;

  /* Multi-series palette (timelines, charts, clusters) */
  --pele-series-1: var(--color-mocha-blue);
  --pele-series-2: var(--color-mocha-teal);
  --pele-series-3: var(--color-mocha-mauve);
  --pele-series-4: var(--color-mocha-peach);
  --pele-series-5: var(--color-mocha-green);
  --pele-series-6: var(--color-mocha-pink);
  --pele-series-7: var(--color-mocha-sapphire);
  --pele-series-8: var(--color-mocha-yellow);
}

.mermaid-diagram svg {
  max-width: 100%;
  height: auto;
}
```

> **Implementation note**: Verify the exact `--pele-*` variable names emitted in `pele`'s generated SVG `<style>` / `var(...)` attributes once `pele` is installed, and adjust any variable names (e.g., `--pele-line` vs `--pele-line-color`, font-mono variables, etc.) to match Pele's actual CSS contract 1:1.

---

## 5. Content Diagram Audit & Compatibility Strategy

The repository contains **21 diagrams across 8 files**:

| File | Count | Diagram Types | Notable Syntax Features |
| :--- | :---: | :--- | :--- |
| `src/content/pages/about.md` | 2 | `graph TD` (×2) | Inline `style`, `<br/>`, HTML tags |
| `src/content/posts/ai-harness-vs-guardrails.md` | 3 | `flowchart TD` (×2), `flowchart TB` | Nested `subgraph`, `direction`, inline `style`, `<br>`, `<small>` |
| `src/content/posts/planned-vs-unplanned-work-in-agentic-development.md` | 1 | `flowchart TD` | Inline `style`, `<br/>`, `<b>`, emoji |
| `src/content/posts/spec-driven-development.md` | 4 | `flowchart LR`, `flowchart TD` (×3) | `<br/>`, `<code>`, dashed `-.->`, emojis |
| `src/content/projects/evolve.md` | 2 | `flowchart TD`, `timeline` | `subgraph`, `\n` escaped newlines, inline `style`, `timeline` |
| `src/content/projects/global-peace-yes.md` | 3 | `graph TB`, `graph LR` (×2) | `subgraph`, `&` multi-node edges, inline `style` |
| `src/content/projects/joyo.md` | 3 | `graph TB`, `timeline`, `graph LR` | `subgraph`, inline `style`, `timeline`, emojis |
| `src/content/projects/riiu.md` | 3 | `graph TB`, `timeline`, `graph LR` | `subgraph`, inline `style`, `timeline` |

### Audit Procedure
1. After wiring `remarkPeleDiagrams`, run a build and inspect the rendered `<svg>` output for all 21 diagrams.
2. Check specifically for:
   - Escaped literal HTML tags (e.g., `&lt;small&gt;`, `&lt;code&gt;`, `&lt;b&gt;`, `&lt;br/&gt;`) in SVG `<text>` / `<tspan>` nodes.
   - Literal `\n` appearing in `evolve.md` diagram #1.
   - Inline `style ... fill:#...,stroke:#...,color:#...` declarations working properly alongside `--pele-*` variables.
   - Multi-column `timeline` rendering in `evolve.md`, `joyo.md`, and `riiu.md`.
3. Normalize any incompatible label markup in `src/content/` so every diagram renders cleanly without literal tag artifacts.

---

## 6. Testing & Verification Strategy

1. **Unit Tests (`src/lib/__tests__/pele-diagrams.test.ts`)**:
   - Flowchart renders to `<figure class="mermaid-diagram pele"...><svg ...>...</svg></figure>` with zero `<script>` tags and Pele CSS variable references (`--pele-`).
   - Timeline renders to valid inline `<svg>` with zero `<script>` tags.
   - Cache returns identical SVG on repeated calls (`clearPeleCache()` resets state).
   - Invalid syntax throws `/Failed to render Mermaid diagram in <filePath>/`.
   - Unsupported diagram type (`zenuml`) throws `/Failed to render Mermaid diagram in <filePath>/`.
   - Empty diagram block throws `/Failed to render Mermaid diagram in <filePath>/`.
2. **Build Integration Tests (`src/lib/__tests__/site-build.test.ts`)**:
   - Verify rendered pages containing diagrams (`about/index.html`, `posts/spec-driven-development/index.html`, `projects/evolve/index.html`) contain `<figure class="mermaid-diagram"` and `<svg`, contain zero `<script>` tags for `mermaid` or `pele`, and contain zero escaped literal HTML tag artifacts (`&lt;small&gt;`, `&lt;code&gt;`, `&lt;b&gt;`) inside diagram figures.
3. **Full Maintenance Gate**:
   - `pnpm run check`
   - `pnpm run lint`
   - `pnpm run format:check`
   - `pnpm run test`
   - `pnpm run build`

---

## 7. Risks & Mitigations

| Risk | Likelihood | Impact | Mitigation |
| :--- | :---: | :---: | :--- |
| Pele escapes `<b>`, `<small>`, `<code>` as literal text in SVG labels | High | Medium | Explicitly inspect all 21 rendered SVGs in Task T3 and convert unsupported HTML tags to clean plain text / Pele-supported syntax; add regression check in `site-build.test.ts`. |
| Pele `render()` returns an error SVG instead of throwing on invalid syntax | Medium | High | Inspect `pele` `.d.ts` and runtime behavior in Task T1; enforce explicit error detection in `renderPeleSvg()` so invalid syntax always fails the build. |
| CSS variable names in installed `pele` version differ slightly from docs | Low | Medium | Inspect actual `var(--pele-*)` references emitted in rendered SVGs during Task T2 and align `src/styles/global.css` 1:1. |
| `evolve.md` `\n` line breaks or `timeline` 3-column syntax differs in Pele | Medium | Medium | Verify `evolve.md`, `joyo.md`, and `riiu.md` outputs in Task T3 and adjust syntax if needed. |
