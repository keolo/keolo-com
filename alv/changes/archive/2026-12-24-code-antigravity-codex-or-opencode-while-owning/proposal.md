---
id: "proposal:2026-12-24-code-antigravity-codex-or-opencode-while-owning"
title: "Link 'multi-repo' in Alveron Case Study to Meta-Repo Blog Post"
status: "completed"
tier: "standard"
created: "2026-12-24"
owner: "keolo"
parent: "none"
related: []
archived_at: "2026-12-26"
---

# Proposal: Link "multi-repo" in Alveron Case Study to Meta-Repo Blog Post

## Problem Statement

In the Alveron project case study (`src/content/projects/alveron.md`, line 80), the Control Plane positioning paragraph states that Alveron delegates non-deterministic reasoning and coding to Claude Code, Antigravity, Codex, or OpenCode while owning **"deterministic state, governance, sandboxing, and multi-repo lifecycle coordination"** [F1].

Although `keolo.com` already publishes a dedicated essay explaining why multi-repo isolation combined with meta-repo orchestration is critical for AI agent workflows and compliance (`src/content/posts/choosing-a-meta-repo-architecture.md`) [F3], the `"multi-repo"` phrase in `alveron.md` is currently plain bold text with no link to that post [F1, F2]. Technical founders reading the Alveron case study have no direct path to the deeper architectural rationale behind multi-repo lifecycle coordination [assumption: linking key architectural concepts in case studies to supporting essays increases reader comprehension and internal navigation depth].

## Hypothesis & Target Outcomes

Linking `"multi-repo"` in the Control Plane sentence of `src/content/projects/alveron.md` directly to `/posts/choosing-a-meta-repo-architecture/` [F2, F3, F4] will:

- Connect readers of `/projects/alveron/` directly to the canonical essay `'Choosing a meta-repo architecture'` at the exact moment multi-repo lifecycle coordination is introduced [F1, F3].
- Preserve existing visual emphasis (`**...**`), case-study voice, Pele SVG diagrams, and all tech-stack-free and sanitization invariants enforced by `src/lib/__tests__/site-build.test.ts` [F5, F6].
- Maintain strict consistency with `astro.config.mjs` (`trailingSlash: 'always'`) and sibling internal links across `src/content/` [F4].

## Scope Tier & Boundaries

- **Tier**: `standard` (Full Mode — `proposal.md`, `spec.md`, `design.md`, `tasks.md`).
- **In Scope**:
  - Updating line 80 of `src/content/projects/alveron.md` so `"multi-repo"` links to `/posts/choosing-a-meta-repo-architecture/` inside the existing bold span [F1, F2, F3, F4].
  - Extending `src/lib/__tests__/site-build.test.ts` to assert that `alveron.md` links `"multi-repo"` inside the line 80 bold phrase with an exact-once URL count, and adding a dedicated `hasDist` test verifying the rendered anchor inside `<strong>` in `dist/projects/alveron/index.html` and the existence of `dist/posts/choosing-a-meta-repo-architecture/index.html` [F5].
- **Non-Goals**:
  - Modifying the Mermaid diagram label (`S4["Multi-Repo Coordination"]`) or other occurrences of `"multi-repo"` in `src/content/projects/alveron.md` [F1, F2].
  - Editing `src/content/posts/choosing-a-meta-repo-architecture.md`, `ProjectLayout.astro`, `astro.config.mjs`, or any other case study [F3, F4].
  - Altering Alveron's frontmatter, tech-stack-free narrative, or Pele diagram definitions [F5].

## Domain Invariants & Constraints

- **Canonical Internal URL Invariant**: Internal links on `keolo.com` must use root-relative paths with trailing slashes (`/posts/choosing-a-meta-repo-architecture/`) matching `trailingSlash: 'always'` in `astro.config.mjs` [F4].
- **Tech-Stack-Free & Sanitization Invariant**: `src/content/projects/alveron.md` and `dist/projects/alveron/index.html` must continue to pass every sanitization and word-boundary tech-stack-free guardrail in `src/lib/__tests__/site-build.test.ts` [F5].
- **Diagram & Syndication Invariant**: Both inline Pele `<svg>` figures on `/projects/alveron/` and LLM syndication outputs (`dist/llms.txt`, `dist/llms-full.txt`) must remain intact and free of broken markup [F5, F6].

## Evidence & Findings

- **[F1]** `src/content/projects/alveron.md` (line 80) currently reads: `Alveron intentionally does **not** compete on LLM reasoning. It delegates non-deterministic reasoning and coding to Claude Code, Antigravity, Codex, or OpenCode, while owning **deterministic state, governance, sandboxing, and multi-repo lifecycle coordination**.`
- **[F2]** The change seed in `alv/changes/2026-12-24-code-antigravity-codex-or-opencode-while-owning/spec.md` quotes `"Code, Antigravity, Codex, or OpenCode, while owning deterministic state, governance, sandboxing, and multi-repo lifecycle coordination."` and instructs: `Link "multi-repo" to the meta-repo blog post.`
- **[F3]** `src/content/posts/choosing-a-meta-repo-architecture.md` is a published (`draft: false`) post titled `'Choosing a meta-repo architecture'` covering why monorepos and multi-repos break down under AI agent workflows and how a meta-repo solves it.
- **[F4]** `astro.config.mjs` configures `site: 'https://keolo.com'` and `trailingSlash: 'always'`; all internal post links in `src/content/` and `src/pages/` follow the `/posts/<slug>/` convention.
- **[F5]** `src/lib/__tests__/site-build.test.ts` already tests `src/content/projects/alveron.md` (lines 64–97), `dist/projects/alveron/index.html` (lines 223, 744, 850–882), and `choosing-a-meta-repo-architecture` (line 798).
- **[F6]** `src/pages/llms-full.txt.ts` syndicates raw Markdown from `src/content/projects/alveron.md`, so standard Markdown link syntax remains clean in both HTML and LLM syndication outputs.
- **[F7]** `src/layouts/ProjectLayout.astro` (line 97) styles prose links with `prose-a:text-ctp-text prose-a:underline-offset-4`, and `src/content/projects/alveron.md` already uses the `**[text](url)**` (`<strong><a>`) pattern on lines 25 and 134, confirming visual and CSS compatibility without layout changes.

## Success Metrics & Verification Plan

1. **Source & Rendered Link Verification**: `src/lib/__tests__/site-build.test.ts` confirms `[multi-repo](/posts/choosing-a-meta-repo-architecture/)` appears exactly once in `src/content/projects/alveron.md`, renders an attribute-tolerant `<a ... href="/posts/choosing-a-meta-repo-architecture/">multi-repo</a>` inside `<strong>` in `dist/projects/alveron/index.html`, and resolves to an existing `dist/posts/choosing-a-meta-repo-architecture/index.html`.
2. **Build, Type, Lint, and Test Suite**: `pnpm run check`, `pnpm run lint`, `pnpm run build`, and `pnpm run test` pass with zero errors.
3. **Regression Safety**: All existing Alveron sanitization, tech-stack-free word-boundary regexes, and 2-diagram inline Pele SVG checks pass unchanged.
4. **ALV Quality Gates**: Local Layer 1–3 checks in `alv gate check dor` pass cleanly.
