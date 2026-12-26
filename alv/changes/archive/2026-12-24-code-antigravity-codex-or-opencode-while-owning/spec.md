---
id: "spec:2026-12-24-code-antigravity-codex-or-opencode-while-owning"
title: "Link 'multi-repo' in Alveron Case Study to Meta-Repo Blog Post"
status: "draft"
tier: "standard"
created: "2026-12-24"
owner: "keolo"
parent: "none"
related:
  - "proposal:2026-12-24-code-antigravity-codex-or-opencode-while-owning"
---

# Behavioral Specification: Link "multi-repo" in Alveron Case Study to Meta-Repo Blog Post

## Overview

This specification defines the observable link behavior, scoped copy preservation, and automated verification requirements for linking the `"multi-repo"` phrase in `src/content/projects/alveron.md` (line 80) to the published meta-repo blog post at `/posts/choosing-a-meta-repo-architecture/`.

---

## Requirements & Scenarios

### Scenario 1: Internal Link from "multi-repo" to the Meta-Repo Blog Post
- **Given** `src/content/projects/alveron.md` line 80 contains the sentence:
  `Alveron intentionally does **not** compete on LLM reasoning. It delegates non-deterministic reasoning and coding to Claude Code, Antigravity, Codex, or OpenCode, while owning **deterministic state, governance, sandboxing, and multi-repo lifecycle coordination**.`
- **When** `"multi-repo"` in that sentence is updated to `[multi-repo](/posts/choosing-a-meta-repo-architecture/)` and the Astro site builds (`pnpm run build`)
- **Then** `dist/projects/alveron/index.html` renders `<a href="/posts/choosing-a-meta-repo-architecture/">multi-repo</a>` inside the bolded `<strong>` element for `"deterministic state, governance, sandboxing, and multi-repo lifecycle coordination"`,
- **And** the target URL `/posts/choosing-a-meta-repo-architecture/` resolves directly to the built `'Choosing a meta-repo architecture'` post (`dist/posts/choosing-a-meta-repo-architecture/index.html`) with trailing-slash compliance (`trailingSlash: 'always'`).

### Scenario 2: Scoped Link Placement & Preservation of Surrounding Copy and Diagrams
- **Given** `src/content/projects/alveron.md` also contains `Multi-Repo Coordination` inside the second Mermaid diagram (line 94) and `multi-repo coordination` in the Technical Founders bullet (line 125)
- **When** the change is applied to `src/content/projects/alveron.md`
- **Then** only the `"multi-repo"` token in the quoted Control Plane sentence on line 80 is converted into a hyperlink,
- **And** the surrounding bold emphasis (`**...**`), the Mermaid diagram syntax, the Technical Founders bullet, frontmatter metadata, and all existing Alveron positioning and tech-stack-free invariants remain intact.

### Scenario 3: Automated Build, Link, and Regression Verification
- **Given** `src/lib/__tests__/site-build.test.ts` enforces Alveron case study sanitization, positioning, Pele diagram compilation, and site-build checks
- **When** `pnpm run check`, `pnpm run lint`, `pnpm run build`, and `pnpm run test` execute
- **Then** `src/lib/__tests__/site-build.test.ts` verifies that:
  - `src/content/projects/alveron.md` contains `**deterministic state, governance, sandboxing, and [multi-repo](/posts/choosing-a-meta-repo-architecture/) lifecycle coordination**` and references `/posts/choosing-a-meta-repo-architecture/` **exactly once** (enforcing Scenario 2's exact placement and single-occurrence scope),
  - a dedicated `hasDist` test verifies `dist/projects/alveron/index.html` matches `/<strong\b[^>]*>[^<]*<a\b[^>]*href="\/posts\/choosing-a-meta-repo-architecture\/"[^>]*>multi-repo<\/a>[^<]*<\/strong>/`, and
  - `dist/posts/choosing-a-meta-repo-architecture/index.html` exists in the compiled site output,
- **And** all existing sanitization, word-boundary tech-stack-free, executive metadata, and 2-diagram inline Pele SVG tests continue to pass with zero errors.

---

## Appendix A: Decision Log

| Decision Branch | Context & Problem | Selected Option & Decision | Consequences & Rationale |
| :--- | :--- | :--- | :--- |
| **Branch 1 (Internal URL Format)** | Links to posts on `keolo.com` could be written as root-relative with trailing slash (`/posts/choosing-a-meta-repo-architecture/`), without trailing slash, or as full absolute URLs (`https://keolo.com/...`). | Use root-relative path with trailing slash: `/posts/choosing-a-meta-repo-architecture/`. | Matches `trailingSlash: 'always'` in `astro.config.mjs` and every internal post link across `src/content/` and `src/pages/`, works identically in local dev, preview, and production, and avoids unnecessary redirects. |
| **Branch 2 (Link Scope Within `alveron.md`)** | `"multi-repo"` appears in prose on line 80, in the second Mermaid diagram on line 94 (`Multi-Repo Coordination`), and again in the Technical Founders bullet on line 125. | Link only the quoted occurrence on line 80 inside `## A Control Plane Above Agent Harnesses`, and enforce exact-once link count in `site-build.test.ts`. | Follows the exact quote in the change seed, avoids redundant back-to-back links to the same post, keeps Pele Mermaid diagram node labels plain text without hyperlink markup, and prevents accidental drift via automated count checks. |
| **Branch 3 (Bold Span Formatting & Prose Typography)** | On line 80, `"multi-repo"` sits inside an existing `**deterministic state, governance, sandboxing, and multi-repo lifecycle coordination**` bold span, and `ProjectLayout.astro` applies `prose-a:text-ctp-text prose-a:underline-offset-4`. | Place the Markdown link inside the existing bold span: `**deterministic state, governance, sandboxing, and [multi-repo](/posts/choosing-a-meta-repo-architecture/) lifecycle coordination**`. | Preserves continuous bold emphasis across all four Control Plane responsibilities and matches the existing `**[text](url)**` (`<strong><a>`) convention already used on lines 25 and 134 of `alveron.md`, relying on the prose underline for clear link affordance without CSS changes. |
| **Branch 4 (Automated Verification Scope & Resilience)** | A typo in the slug, an extra link, or a future rehype attribute change could either silently break the link or cause brittle exact-string test failures. | Add a source Markdown exact-once assertion in `Alveron case study sanitization` plus a dedicated `hasDist` test using an attribute-tolerant anchor regex and checking `dist/posts/choosing-a-meta-repo-architecture/index.html` existence. | Keeps diagram and link tests cohesive, resists harmless HTML attribute changes, and deterministically guarantees both Markdown authoring intent and built-site target resolution on every CI/test run. |
