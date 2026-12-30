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

Founders and engineering leaders building production agentic systems frequently encounter **MCP (Model Context Protocol)** and **A2A (Agent2Agent Protocol)** in the same conversations, but it is rarely clear how the two protocols actually differ or which one fits a given problem. Choosing the wrong one leads to avoidable complexity: either forcing agent delegation through brittle tool wrappers, or standing up multi-agent infrastructure when a single agent with structured tool access is all you need.

This change publishes a flagship essay at `src/content/posts/mcp-vs-a2a.md` (`/posts/mcp-vs-a2a/`) in Keolo's direct, pragmatic CTO voice. The post is a head-to-head **comparison between MCP and A2A, and when you would use each**:

- **MCP** connects an agent to **tools, data sources, and context**—standardizing structured, schema-driven access to APIs, databases, and resources inside an agent's execution harness.
- **A2A** connects **agents to other agents**—standardizing capability discovery, negotiation, and asynchronous task delegation across separate agents, teams, or trust boundaries.

The article equips founders and engineering leaders with clear mental models, a structured side-by-side comparison table, build-time rendered Mermaid/Pele architecture and decision diagrams, concrete "When to use MCP" and "When to use A2A" guidance (along with practical trade-offs and when to use both or stick to plain APIs), integrated into the site's existing Agentic AI narrative via contextual cross-links and a matching cover image.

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
  1. Clear definitions and mental models comparing **MCP** (agent-to-tool/context integration) and **A2A** (agent-to-agent task delegation),
  2. A structured **side-by-side comparison table** (purpose, interaction model, discovery/schemas, state & lifecycle, auth/trust boundaries, observability/debugging, operational overhead),
  3. **When to use MCP**—concrete criteria, real-world use cases, and practical trade-offs to watch for (tool sprawl, context bloat, permission scoping),
  4. **When to use A2A**—concrete criteria, real-world use cases, and practical trade-offs to watch for (opaque state/debugging, cascading delegation loops, cross-boundary auth),
  5. A concise **decision guide** summarizing when to choose MCP, when to choose A2A, when combining both makes sense, and when plain APIs are enough.

### Scenario 2: Render Build-Time Pele Diagrams and Cover Image Asset
- **Given** `src/content/posts/mcp-vs-a2a.md` contains 2–3 Mermaid architecture diagrams (e.g., side-by-side MCP vs. A2A interaction topology, and a decision tree for choosing MCP, A2A, both, or plain APIs) and references `images/covers/mcp-vs-a2a.webp`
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
| **Branch 1 (Happy Path)** | Planning Mode & Editorial Angle | **Lite Mode (`tier: micro`)**; direct head-to-head comparison (**MCP vs. A2A**) and practical **"when to use each"** guide targeted at founders & engineering leaders | Single content addition + cover asset + test assertions fits `tier: micro` without multi-file planning ceremony. Centering the essay on how MCP and A2A compare and when to choose each gives readers an immediately actionable decision guide while still noting where they can be combined. |
| **Branch 2 (Boundaries)** | Visuals, Cross-Linking & Naming | Full visual & narrative package: generate `public/images/covers/mcp-vs-a2a.webp`, include 2–3 Mermaid/Pele diagrams + comparison table, add contextual inline cross-links to existing Agentic AI posts, use "Agent Platform" instead of "Vertex AI" | Matches the visual polish and narrative cohesion of flagship posts on keolo.com while respecting repo tests (`site-build.test.ts`) and brand/terminology constraints. |
| **Branch 3 (Failure Modes)** | Protocol Trade-offs & Build Checks | Pair each protocol's "when to use" guidance with its real production trade-offs (MCP tool sprawl/context bloat/permissions; A2A cascading loops/opaque state/auth boundaries; premature multi-agent complexity) and guard build-time regressions (Pele SVG rendering, trailing-slash links, meta description length, missing cover asset) | Grounds the comparison in operational reality rather than protocol hype, and ensures automated Vitest coverage catches any Astro/Pele/SEO regressions before merge. |
| **Branch 4 (Rollout)** | Publication & Homepage Ordering | Publish immediately (`draft: false`, `weight: 1`, visible on homepage Latest Posts, RSS, sitemap, `llms.txt`, `llms-full.txt`) | Surfaces the new flagship post immediately at the top of the blog without requiring a follow-up publish PR; `weight: 1` with slug `mcp-vs-a2a` sorts first deterministically via `getPublishedPosts()`. |
