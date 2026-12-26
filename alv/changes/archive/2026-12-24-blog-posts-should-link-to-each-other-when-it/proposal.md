---
id: "proposal:2026-12-24-blog-posts-should-link-to-each-other-when-it"
title: "Cross-Link Related Blog Posts to Build a Stronger Narrative"
status: "completed"
tier: "standard"
created: "2026-12-24"
owner: "keolo"
parent: "none"
related: []
archived_at: "2026-12-26"
---

# Proposal: Cross-Link Related Blog Posts to Build a Stronger Narrative

## Problem Statement

Across `keolo.com`, the 11 published blog posts in `src/content/posts/` form cohesive thematic arcs—most notably the **Agentic Engineering System** arc (Spec-Driven Development, unplanned work & progressive rigor, AI harnesses vs. guardrails, and meta-repo architecture), the **Regulated Clinical Systems** arc (clinical GraphRAG and the How to Build an EHR series), and **Engineering Leadership & Metrics** [F1, F2].

Today, however, **zero** standalone published blog posts contain inline links to any other blog post [F2]. Only the `how-to-build-an-ehr/` series links internally between its own sequential chapters [F3]. While `PostLayout.astro` renders a tag-based `PostCarousel` ("Recommended for you") at the bottom of each post [F4], readers encountering a key shared concept mid-article—such as *behavioral contracts*, *progressive rigor*, *state-machine agents*, *guardrails*, *cross-repo contracts*, or *DORA metrics*—have no direct inline path to the companion essay that develops that argument in depth [assumption: contextual inline links at the point a concept is introduced strengthen the overall narrative and increase reader depth more effectively than bottom-of-page card recommendations alone].

## Hypothesis & Target Outcomes

Weaving 17 surgical, context-driven inline Markdown links across 8 published blog posts (while intentionally excluding unrelated standalone tutorials and all `draft: true` posts) will:

- Connect the four Agentic Engineering essays (`planned-vs-unplanned-work-in-agentic-development`, `spec-driven-development`, `ai-harness-vs-guardrails`, `choosing-a-meta-repo-architecture`) into a unified, navigable intellectual arc [F2].
- Bridge the Healthcare/Clinical AI essay (`vector-math-cant-practice-medicine`) with both the EHR architecture series (`how-to-build-an-ehr`) and the AI harness essay (`ai-harness-vs-guardrails`), and connect `startup-engineering-metrics-simplified` with both agentic development and the EHR series [F2, F3].
- Preserve Keolo's existing prose, voice, Mermaid/Pele diagrams, frontmatter, and `PostCarousel` behavior with zero artificial "Related Reading" boilerplate [F4, F5, F6].
- Enforce canonical trailing-slash internal links (`/posts/<slug>/`), zero self-links, and zero broken or draft targets via automated source and `dist/` build tests in `src/lib/__tests__/site-build.test.ts` [F5, F7].

## Scope Tier & Boundaries

- **Tier**: `standard` (Full Mode — `proposal.md`, `spec.md`, `design.md`, `tasks.md`).
- **In Scope**:
  - Adding 17 curated inline Markdown cross-links across 8 published posts in `src/content/posts/`:
    1. `planned-vs-unplanned-work-in-agentic-development.md` (3 links)
    2. `spec-driven-development.md` (4 links)
    3. `ai-harness-vs-guardrails.md` (2 links)
    4. `choosing-a-meta-repo-architecture.md` (2 links)
    5. `vector-math-cant-practice-medicine.md` (2 links)
    6. `startup-engineering-metrics-simplified.md` (2 links)
    7. `how-to-build-an-ehr/introduction.md` (1 link)
    8. `how-to-build-an-ehr/discovery-and-planning.md` (1 link)
  - Adding automated source-Markdown and `hasDist` built-HTML verification tests in `src/lib/__tests__/site-build.test.ts` covering both general internal post-link integrity (trailing slashes, no self-links, no draft/broken targets) and the 17 curated narrative cross-links [F7].
- **Non-Goals**:
  - Modifying `composition-inheritance.md` (pure Go tutorial with no natural narrative link to the AI, healthcare, or metrics essays) or `how-to-build-an-ehr/system-design.md` (no forced clinical AI link needed).
  - Modifying or linking to any of the 6 `draft: true` posts (`how-to-hire-and-nurture-a-high-performing-team.md`, `how-to-build-an-ehr/ui-ux-design.md`, `frontend-implementation.md`, `backend-implementation.md`, `devsecops-implementation.md`, `launch-and-support.md`) [F2, F3].
  - Adding new UI components, modifying `PostLayout.astro` or `PostCarousel.astro`, altering frontmatter/tags, or inserting links inside Mermaid diagrams or code blocks [F4, F5].

## Domain Invariants & Constraints

- **Canonical Internal URL Invariant**: All internal post links on `keolo.com` must use root-relative paths with trailing slashes (`/posts/<slug>/`) matching `trailingSlash: 'always'` in `astro.config.mjs` [F5].
- **Published-Only Target Invariant**: Every `/posts/<slug>/` link in a published post must resolve to a published (`draft: false`) post and a built `dist/posts/<slug>/index.html` page; published posts must never link to `draft: true` posts or to themselves [F5, F8].
- **Editorial Restraint & Voice Preservation Invariant**: Links are placed directly on existing natural phrases without rewriting sentences, inflating word count, or adding link clutter inside Mermaid diagrams, headings, or code fences.
- **Syndication & Rendering Invariant**: Standard Markdown link syntax preserves clean prose styling (`prose-a:text-ctp-text prose-a:underline-offset-4` in `PostLayout.astro`) and clean raw-Markdown syndication in `dist/llms-full.txt` [F4, F6].

## Evidence & Findings

- **[F1]** Change seed in `alv/changes/2026-12-24-blog-posts-should-link-to-each-other-when-it/spec.md` states: *"Blog posts should link to each other when it makes sense to build a stronger story."*
- **[F2]** Audit of all 17 files in `src/content/posts/` identifies 11 published posts (7 standalone + 4 EHR series chapters) and 6 `draft: true` posts. Zero of the 7 standalone published posts currently link to any other `/posts/...` route.
- **[F3]** Within `src/content/posts/how-to-build-an-ehr/`, `index.md`, `introduction.md`, and `discovery-and-planning.md` link only to sibling EHR chapters; `how-to-build-an-ehr/discovery-and-planning.md` references `/posts/how-to-build-an-ehr/system-design/` twice (lines 74 and 216), which must be respected when scoping uniqueness assertions.
- **[F4]** `src/layouts/PostLayout.astro` (line 101) styles prose links with `prose-a:text-ctp-text prose-a:underline-offset-4` inside `<div class="prose ..." data-highlight-root>` and renders `PostCarousel` below the article body, so inline Markdown links work cleanly with existing typography and without interfering with `PostCarousel` self-link tests.
- **[F5]** `astro.config.mjs` sets `site: 'https://keolo.com'` and `trailingSlash: 'always'`, and `src/lib/content.ts` maps `post.slug = post.id` (`getPublishedPosts()`).
- **[F6]** `src/pages/llms-full.txt.ts` syndicates raw Markdown (`post.body`) for every published post, so standard Markdown links remain readable and valid in both HTML and LLM syndication outputs.
- **[F7]** `src/lib/__tests__/site-build.test.ts` already enforces source Markdown and `hasDist` HTML assertions for content integrity, `PostCarousel`, and internal case-study links (e.g., Alveron → meta-repo post), establishing the exact testing pattern to extend.
- **[F8]** `src/content.config.ts` validates all post frontmatter via Zod, with `draft: z.boolean().default(false)`. Draft posts are excluded in production builds (`import.meta.env.PROD` in `src/lib/content.ts`).

## Success Metrics & Verification Plan

1. **Source & Rendered Cross-Link Verification**: `src/lib/__tests__/site-build.test.ts` verifies all 17 curated cross-links exist in source Markdown (exact-once per target within each updated post), render as attribute-tolerant `<a ... href="/posts/<target>/">...</a>` anchors inside the prose body (`data-highlight-root`) of each built `dist/posts/<source>/index.html`, and resolve to existing `dist/posts/<target>/index.html` pages.
2. **Site-Wide Post Link Integrity**: Automated tests confirm every `/posts/...` link across all published posts uses a trailing slash, never self-links, and never targets a `draft: true` or nonexistent post.
3. **Build, Type, Lint, and Test Suite**: `pnpm run check`, `pnpm run lint`, `pnpm run build`, and `pnpm run test` pass with zero errors.
4. **ALV Quality Gates**: Local Layer 1–3 checks in `alv gate check dor` pass cleanly.
