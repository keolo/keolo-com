---
id: "spec:2026-12-29-write-a-blog-post-on-mcp-vs-a2a"
title: "Behavioral Specification: MCP vs. A2A Blog Post"
status: "draft"
tier: "micro"
created: "2026-12-29"
owner: "keolo"
parent: "none"
related:
  - "tasks:2026-12-29-write-a-blog-post-on-mcp-vs-a2a"
---

# Behavioral Specification: MCP vs. A2A Blog Post

## Problem & Intent

Founders and engineering leaders building production agentic systems frequently treat **MCP (Model Context Protocol)** and **A2A (Agent2Agent Protocol)** as competing standards—asking *"Should we bet on MCP or A2A?"* That framing leads to costly architectural mistakes: either forcing peer-agent delegation through brittle tool wrappers, or prematurely spinning up multi-agent meshes when a single harnessed agent with clean tool access would ship faster and fail less.

This change publishes a flagship essay at `src/content/posts/mcp-vs-a2a.md` (`/posts/mcp-vs-a2a/`) in Keolo's direct, pragmatic CTO voice. The post reframes the debate from **"MCP vs. A2A"** to **"MCP + A2A"**:

- **MCP** standardizes **vertical integration** (agent-to-tools, data sources, and context inside a single agent's execution harness).
- **A2A** standardizes **horizontal coordination** (opaque agent-to-agent discovery, capability negotiation, and asynchronous task delegation across trust or organizational boundaries).

The article equips founders and engineering leaders with a clear mental model, side-by-side comparison table, build-time rendered Mermaid/Pele architecture diagrams, production failure-mode analysis, and a concrete adoption decision framework, integrated into the site's existing Agentic AI narrative via contextual cross-links and a matching cover image.

---

## Domain Invariants & Constraints

- **Astro Content Schema Compliance**: `src/content/posts/mcp-vs-a2a.md` MUST satisfy `src/content.config.ts` (`title`, `description` ≥ 50 characters and free of boilerplate fallbacks, `draft: false`, `weight: 1`, `tags` overlapping existing Agentic AI tags for `PostCarousel` recommendations, and `cover.image: 'images/covers/mcp-vs-a2a.webp'`).
- **Build-Time Pele SVG Rendering**: All diagrams MUST use fenced ` ```mermaid ` blocks styled in the site's Catppuccin Frappé palette (`#292c3c`, `#414559`, `#8caaee`, `#ef9f76`, `#a6d189`, `#c6d0f5`) and compile at build time into inline `<figure class="mermaid-diagram pele">` SVGs with zero client-side Mermaid/Pele scripts and zero unescaped `&lt;`/`&gt;` entities.
- **Canonical URL & Cross-Link Hygiene**: Every internal `/posts/...` link MUST use a root-relative path with a trailing slash (`/posts/<slug>/`), resolve to an existing `draft: false` post, never self-link, and link each target post at most once within `mcp-vs-a2a.md`. No `draft: true` posts may be edited or linked.
- **Cover Asset Presence**: `public/images/covers/mcp-vs-a2a.webp` MUST exist, render cleanly as the post's cover and OpenGraph image, and match the visual tone of existing covers in `public/images/covers/`.
- **Terminology & Confidentiality Guardrails**: The post MUST contain zero Hugo shortcodes (`{{<`), zero confidential client/internal identifiers enforced by `src/lib/__tests__/site-build.test.ts`, and MUST use **"Agent Platform"** rather than "Vertex AI" if referencing Google's platform (unless citing a specific legacy SDK/API name).
- **Editorial Voice & Anti-Slop Quality**: Prose MUST match the concise, opinionated, founder/CTO register of `ai-harness-vs-guardrails.md` and `spec-driven-development.md`—concrete analogies, short paragraphs, zero filler or AI-writing clichés.

---

## Requirements & Scenarios

### Scenario 1: Publish Flagship MCP vs. A2A Post with Required Structure and Frontmatter
- **Given** `src/content/posts/mcp-vs-a2a.md` is authored with `draft: false`, `weight: 1`, `cover.image: 'images/covers/mcp-vs-a2a.webp'`, a meta `description` of at least 50 characters, and Agentic AI `tags` (including `'AI'`, `'Agentic AI'`, `'System Architecture'`, `'Engineering Leadership'`)
- **When** the site builds via `pnpm run build`
- **Then** `dist/posts/mcp-vs-a2a/index.html` is generated with valid canonical (`https://keolo.com/posts/mcp-vs-a2a/`), OpenGraph, Twitter Card, and JSON-LD metadata
- **And** the post appears at the top of Latest Posts on `dist/index.html` and `dist/posts/index.html`, and is indexed in `dist/rss.xml`, `dist/sitemap-0.xml`, `dist/llms.txt`, and `dist/llms-full.txt`
- **And** the prose body inside `<div ... data-highlight-root>` covers:
  1. The core reframe (**MCP + A2A**, vertical tool/context integration vs. horizontal agent-to-agent delegation),
  2. A structured side-by-side comparison table,
  3. Concrete production failure modes (MCP tool sprawl/context bloat and permission creep; A2A cascading delegation loops, opaque state/debugging, and auth boundary leaks; premature multi-agent architecture),
  4. A pragmatic adoption decision framework for founders and engineering leaders (when to use plain APIs, when to adopt MCP, and when A2A actually earns its operational overhead).

### Scenario 2: Render Build-Time Pele Diagrams and Cover Image Asset
- **Given** `src/content/posts/mcp-vs-a2a.md` contains 2–3 Mermaid architecture diagrams (e.g., vertical MCP vs. horizontal A2A topology, and a production MCP + A2A combined workflow or adoption decision tree) and references `images/covers/mcp-vs-a2a.webp`
- **And** `public/images/covers/mcp-vs-a2a.webp` exists in the repository
- **When** `pnpm run build` executes
- **Then** `dist/posts/mcp-vs-a2a/index.html` contains at least two inline `<figure class="mermaid-diagram pele">` elements with embedded `<svg` markup, zero client-side Mermaid/Pele `<script>` tags, and zero escaped `&lt;`/`&gt;` text inside diagram figures
- **And** `dist/images/covers/mcp-vs-a2a.webp` is emitted and referenced by the post's cover and metadata.

### Scenario 3: Integrate Contextual Cross-Links into the Agentic AI Narrative
- **Given** the existing published Agentic AI posts in `src/content/posts/` (`ai-harness-vs-guardrails.md`, `spec-driven-development.md`, `choosing-a-meta-repo-architecture.md`, `planned-vs-unplanned-work-in-agentic-development.md`)
- **When** `mcp-vs-a2a.md` is authored and any reciprocal contextual links are added
- **Then** `mcp-vs-a2a.md` links contextually (at most once per target, using trailing-slash root-relative URLs) to `/posts/ai-harness-vs-guardrails/` and `/posts/spec-driven-development/` (and optionally `/posts/choosing-a-meta-repo-architecture/` where multi-boundary ownership is discussed)
- **And** every `/posts/...` link across all published posts resolves to a built `dist/posts/<slug>/index.html`, ends with `/`, never targets a `draft: true` post, and preserves all existing curated cross-link assertions in `src/lib/__tests__/site-build.test.ts`
- **And** `PostCarousel` on `/posts/mcp-vs-a2a/` recommends related published Agentic AI posts based on shared tags.

### Scenario 4: Automated Build, Content Integrity, and Quality Gate Verification
- **Given** `src/lib/__tests__/site-build.test.ts` guards site build output, SEO/indexing hygiene, Pele SVG rendering, and post link integrity
- **When** dedicated assertions for `mcp-vs-a2a` are added to `src/lib/__tests__/site-build.test.ts` and the full validation suite runs (`pnpm run check`, `pnpm run lint`, `pnpm run build`, `pnpm run test`, `alv docs check .`)
- **Then** all checks pass with zero errors and zero regressions across existing pages, feeds, and tests.

---

## Appendix A: Decision Log

| Branch | Decision Area | Choice Selected | Rationale & Trade-offs |
| :--- | :--- | :--- | :--- |
| **Branch 1 (Happy Path)** | Planning Mode & Editorial Angle | **Lite Mode (`tier: micro`)**; complementary protocols framing (**MCP + A2A**) targeted at founders & engineering leaders | Single content addition + cover asset + test assertions fits `tier: micro` without multi-file planning ceremony. Framing MCP and A2A as complementary layers (vertical tool integration vs. horizontal agent delegation) directly serves Keolo's CTO/founder readership and aligns with `ai-harness-vs-guardrails.md`. |
| **Branch 2 (Boundaries)** | Visuals, Cross-Linking & Naming | Full visual & narrative package: generate `public/images/covers/mcp-vs-a2a.webp`, include 2–3 Mermaid/Pele diagrams + comparison table, add contextual inline cross-links to existing Agentic AI posts, use "Agent Platform" instead of "Vertex AI" | Matches the visual polish and narrative cohesion of flagship posts on keolo.com while respecting repo tests (`site-build.test.ts`) and brand/terminology constraints. |
| **Branch 3 (Failure Modes)** | Protocol & Build Failure Modes | Address both production protocol pitfalls (MCP tool sprawl/context bloat, A2A cascading loops/opaque state/auth leaks, premature multi-agent complexity) and build-time regressions (Pele SVG rendering, trailing-slash links, meta description length, missing cover asset) | Grounds the essay in operational reality rather than protocol hype, and ensures automated Vitest coverage catches any Astro/Pele/SEO regressions before merge. |
| **Branch 4 (Rollout)** | Publication & Homepage Ordering | Publish immediately (`draft: false`, `weight: 1`, visible on homepage Latest Posts, RSS, sitemap, `llms.txt`, `llms-full.txt`) | Surfaces the new flagship post immediately at the top of the blog without requiring a follow-up publish PR; `weight: 1` with slug `mcp-vs-a2a` sorts first deterministically via `getPublishedPosts()`. |
