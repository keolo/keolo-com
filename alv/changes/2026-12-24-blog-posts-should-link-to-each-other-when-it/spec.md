---
id: "spec:2026-12-24-blog-posts-should-link-to-each-other-when-it"
title: "Cross-Link Related Blog Posts to Build a Stronger Narrative"
status: "draft"
tier: "standard"
created: "2026-12-24"
owner: "keolo"
parent: "none"
related:
  - "proposal:2026-12-24-blog-posts-should-link-to-each-other-when-it"
---

# Behavioral Specification: Cross-Link Related Blog Posts to Build a Stronger Narrative

## Overview

This specification defines the curated inter-post link graph, editorial restraint invariants, canonical URL rules, and automated build verification requirements for cross-linking published blog posts in `src/content/posts/` so related essays reinforce one another as a cohesive story.

---

## Requirements & Scenarios

### Scenario 1: Agentic Engineering System Cross-Links
- **Given** the four published Agentic Engineering posts in `src/content/posts/`:
  - `planned-vs-unplanned-work-in-agentic-development.md`
  - `spec-driven-development.md`
  - `ai-harness-vs-guardrails.md`
  - `choosing-a-meta-repo-architecture.md`
- **When** the curated inline Markdown links are applied and the site builds (`pnpm run build`)
- **Then** each post renders the following contextual inline anchors inside its `<div ... data-highlight-root>` prose body:
  - `planned-vs-unplanned-work-in-agentic-development.md` links `behavioral contracts` → `/posts/spec-driven-development/`, `Cross-repo contracts` → `/posts/choosing-a-meta-repo-architecture/`, and `guardrail` → `/posts/ai-harness-vs-guardrails/`.
  - `spec-driven-development.md` links `product-engineering-qa harness` → `/posts/ai-harness-vs-guardrails/`, `progressive rigor` → `/posts/planned-vs-unplanned-work-in-agentic-development/`, `multi-system changes` → `/posts/choosing-a-meta-repo-architecture/`, and `metrics` → `/posts/startup-engineering-metrics-simplified/`.
  - `ai-harness-vs-guardrails.md` links `patient health data` → `/posts/vector-math-cant-practice-medicine/` and `evaluation test suites` → `/posts/spec-driven-development/`.
  - `choosing-a-meta-repo-architecture.md` links `AI agent workflows` → `/posts/ai-harness-vs-guardrails/` and `behavioral specification` → `/posts/spec-driven-development/`.

### Scenario 2: Healthcare, Clinical AI, and Engineering Metrics Cross-Links
- **Given** the published Healthcare, EHR series, and Engineering Metrics posts in `src/content/posts/`:
  - `vector-math-cant-practice-medicine.md`
  - `startup-engineering-metrics-simplified.md`
  - `how-to-build-an-ehr/introduction.md`
  - `how-to-build-an-ehr/discovery-and-planning.md`
- **When** the curated inline Markdown links are applied and the site builds (`pnpm run build`)
- **Then** each post renders the following contextual inline anchors inside its `<div ... data-highlight-root>` prose body:
  - `vector-math-cant-practice-medicine.md` links `syncs with an EHR` → `/posts/how-to-build-an-ehr/` and `State-Machine Agents` → `/posts/ai-harness-vs-guardrails/`.
  - `startup-engineering-metrics-simplified.md` links `AI agents` → `/posts/ai-harness-vs-guardrails/` and `AI coding assistants` → `/posts/spec-driven-development/`.
  - `how-to-build-an-ehr/introduction.md` links `DORA Metrics` → `/posts/startup-engineering-metrics-simplified/`.
  - `how-to-build-an-ehr/discovery-and-planning.md` links `acceptance testing` → `/posts/spec-driven-development/`.

### Scenario 3: Editorial Restraint, Non-Goals, and Draft Exclusion
- **Given** `src/content/posts/` also contains `composition-inheritance.md`, `how-to-build-an-ehr/system-design.md`, and 6 `draft: true` posts
- **When** the change is applied
- **Then** `composition-inheritance.md`, `how-to-build-an-ehr/system-design.md`, and all 6 `draft: true` posts remain completely unmodified,
- **And** no published post links to any `draft: true` post, links to itself, or introduces links inside Mermaid diagrams, headings, or fenced code blocks,
- **And** existing prose phrasing, frontmatter, inline Pele diagrams, and `PostCarousel` rendering remain intact.

### Scenario 4: Canonical URL Compliance & Automated Build Verification
- **Given** `astro.config.mjs` enforces `trailingSlash: 'always'` and `src/lib/__tests__/site-build.test.ts` guards content and build integrity
- **When** `pnpm run check`, `pnpm run lint`, `pnpm run build`, and `pnpm run test` execute
- **Then** `src/lib/__tests__/site-build.test.ts` verifies:
  - Every `/posts/...` Markdown link in every published (`draft: false`) post ends with a trailing slash (`/`), does not self-link, and resolves to an existing published (`draft: false`) post in `src/content/posts/`.
  - Every one of the 17 curated cross-links appears in its source Markdown file with the target URL occurring **exactly once** in that file.
  - In `hasDist` tests, each updated `dist/posts/<source>/index.html` contains the expected attribute-tolerant `<a\b[^>]*href="/posts/<target>/"[^>]*>...</a>` inside the `<div ... data-highlight-root>` prose container (distinct from `PostCarousel`), and every `dist/posts/<target>/index.html` exists.
- **And** `pnpm run check`, `pnpm run lint`, `pnpm run build`, and `pnpm run test` pass with zero errors.

---

## Appendix A: Decision Log

| Decision Branch | Context & Problem | Selected Option & Decision | Consequences & Rationale |
| :--- | :--- | :--- | :--- |
| **Branch 1 (Inline Prose Links vs. "Related Reading" Blocks)** | Posts could link to each other via inline links on existing concepts, appended "Related Reading" lists at the bottom of each post, or both. | Use inline Markdown links placed directly on existing concepts in prose and tables; do not add bottom-of-post "Related Reading" sections. | `PostLayout.astro` already renders `PostCarousel` ("Recommended for you") at the bottom of every post. Inline links build a stronger story at the exact moment a concept is argued while keeping Keolo's voice untouched. |
| **Branch 2 (Editorial Scope & Exclusions)** | Some published posts (`composition-inheritance.md`, `how-to-build-an-ehr/system-design.md`) have weak or tangential overlap with other essays, and 6 posts are `draft: true`. | Exclude `composition-inheritance.md`, `how-to-build-an-ehr/system-design.md`, and all `draft: true` posts from edits and link targets. | Honors *"when it makes sense to build a stronger story"* by avoiding forced links and prevents broken links in production builds where `draft: true` posts are omitted. |
| **Branch 3 (Canonical URL Format & Link Density)** | Internal links could omit trailing slashes, use absolute URLs, or link the same target post multiple times in one article. | Use root-relative paths with trailing slashes (`/posts/<slug>/`) and link each target post at most once per curated source post. | Matches `trailingSlash: 'always'` in `astro.config.mjs`, works consistently across dev/preview/prod and `llms-full.txt`, and avoids repetitive link clutter. |
| **Branch 4 (Prose-Scoped HTML Verification)** | `PostLayout.astro` also renders `/posts/<slug>/` links inside `PostCarousel` below the article body, so a naive whole-file HTML regex could false-pass on a carousel card instead of the inline prose link. | Scope `hasDist` anchor assertions to the `<div ... data-highlight-root>` prose section (excluding `PostCarousel`) and pair with source-Markdown exact-once checks plus site-wide published-post link integrity checks. | Guarantees tests verify actual inline editorial links rather than tag-based carousel cards, while preventing future broken, draft, or non-trailing-slash post links across the entire blog. |
