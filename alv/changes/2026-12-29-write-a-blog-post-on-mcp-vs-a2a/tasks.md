---
id: "tasks:2026-12-29-write-a-blog-post-on-mcp-vs-a2a"
title: "Execution Tasks: MCP vs. A2A Blog Post"
status: "draft"
tier: "micro"
created: "2026-12-29"
owner: "keolo"
parent: "none"
related:
  - "spec:2026-12-29-write-a-blog-post-on-mcp-vs-a2a"
---

# Execution Tasks: MCP vs. A2A Blog Post

## Task T1: Generate Cover Image Asset (`mcp-vs-a2a.webp`)

```yaml
status: COMPLETED
blocked_by: []
blocks: [T2]
```

- **Spec Scenarios**: Scenario 2
- **Scope & Technical Seams**:
  - `public/images/covers/mcp-vs-a2a.webp` (and optional source `public/images/covers/mcp-vs-a2a.png`)
- **Description**:
  Generate a dark-mode, Catppuccin Frappé-compatible editorial cover illustration visually contrasting MCP (an agent connecting to tools and data sources) and A2A (peer agents collaborating across boundaries). Export/convert to `public/images/covers/mcp-vs-a2a.webp` matching the aspect ratio and visual quality of existing flagship covers in `public/images/covers/` (e.g., `ai-harness-vs-guardrails.webp`, `spec-driven-development.webp`).
### Acceptance Criteria
  - [x] `public/images/covers/mcp-vs-a2a.webp` exists and is a valid WebP image matching the site's dark-mode editorial aesthetic.
  - [x] Image contains no illegible or garbled text and renders cleanly as both post hero cover and OpenGraph preview.

## Task T2: Author `mcp-vs-a2a.md` Post with Pele Diagrams & Contextual Cross-Links

```yaml
status: COMPLETED
blocked_by: [T1]
blocks: [T3]
```

- **Spec Scenarios**: Scenario 1, Scenario 2, Scenario 3
- **Scope & Technical Seams**:
  - `src/content/posts/mcp-vs-a2a.md`
- **Description**:
  Author `src/content/posts/mcp-vs-a2a.md` in Keolo's direct, opinionated CTO/founder voice (humanized, zero AI-writing clichés, zero Hugo shortcodes, and using "Agent Platform" if referencing Google's platform). Set frontmatter to `draft: false`, `weight: 1`, `description` (≥ 50 chars, non-boilerplate), Agentic AI `tags` (`['AI', 'Agentic AI', 'System Architecture', 'Engineering Leadership', 'Startups']`), and `cover.image: 'images/covers/mcp-vs-a2a.webp'`. Include:
  1. Clear definitions and mental models comparing **MCP** (agent-to-tool/context integration) and **A2A** (agent-to-agent task delegation),
  2. A structured **side-by-side comparison table** (purpose, interaction model, discovery/schemas, state & lifecycle, auth/trust boundaries, observability/debugging, operational overhead),
  3. 2–3 fenced ` ```mermaid ` diagrams styled with Catppuccin Frappé colors (`#292c3c`, `#414559`, `#8caaee`, `#ef9f76`, `#a6d189`, `#c6d0f5`) that render cleanly via Pele at build time (e.g., MCP vs. A2A interaction topology and a protocol selection decision tree),
  4. **When to use MCP** (concrete criteria, real-world use cases, and trade-offs such as tool sprawl, context bloat, and permission scoping),
  5. **When to use A2A** (concrete criteria, real-world use cases, and trade-offs such as opaque state/debugging, cascading delegation loops, and cross-boundary auth),
  6. A concise **decision guide** summarizing when to choose MCP, when to choose A2A, when combining both makes sense, and when plain APIs are enough,
  7. Contextual inline cross-links (root-relative with trailing slashes, at most once per target) to `/posts/ai-harness-vs-guardrails/` and `/posts/spec-driven-development/` (and `/posts/choosing-a-meta-repo-architecture/` where multi-boundary ownership fits naturally).
### Acceptance Criteria
  - [x] `src/content/posts/mcp-vs-a2a.md` validates cleanly against `src/content.config.ts` with `draft: false`, `weight: 1`, description ≥ 50 chars, and valid cover path.
  - [x] Post includes clear MCP vs. A2A definitions, a side-by-side comparison table, ≥2 Catppuccin-styled Mermaid/Pele diagrams, dedicated "When to use MCP" and "When to use A2A" sections with practical trade-offs, and a concise decision guide.
  - [x] All internal `/posts/...` links end with `/`, resolve to published (`draft: false`) posts, occur at most once per target, and preserve all existing cross-link invariants.
  - [x] `pnpm run build` succeeds and emits `dist/posts/mcp-vs-a2a/index.html` with inline `<figure class="mermaid-diagram pele">` SVGs (zero `&lt;`/`&gt;` entities, zero client-side Mermaid/Pele scripts) and `dist/images/covers/mcp-vs-a2a.webp`.

## Task T3: Add Automated Build Verification Tests & Run Full Quality Gates

```yaml
status: COMPLETED
blocked_by: [T2]
blocks: []
```

- **Spec Scenarios**: Scenario 1, Scenario 2, Scenario 3, Scenario 4
- **Scope & Technical Seams**:
  - `src/lib/__tests__/site-build.test.ts`
  - Verification commands: `pnpm run check`, `pnpm run lint`, `pnpm run build`, `pnpm run test`, `alv docs check .`
- **Description**:
  Add dedicated test coverage in `src/lib/__tests__/site-build.test.ts` verifying `dist/posts/mcp-vs-a2a/index.html` metadata (canonical, OG, Twitter, JSON-LD), homepage/posts top ordering, RSS/sitemap/`llms.txt`/`llms-full.txt` indexing, cover image emission (`dist/images/covers/mcp-vs-a2a.webp`), ≥2 inline Pele SVG figures with zero client scripts or escaped angle brackets, and prose-scoped contextual inline cross-links inside `<div ... data-highlight-root>`. Execute the complete verification suite and confirm zero errors or regressions.
### Acceptance Criteria
  - [x] `src/lib/__tests__/site-build.test.ts` includes passing assertions for `mcp-vs-a2a` route, feeds/indexes, cover asset, inline Pele SVGs, and prose-scoped inline cross-links.
  - [x] `pnpm run check`, `pnpm run lint`, `pnpm run build`, `pnpm run test`, and `alv docs check .` all pass with 0 errors.
