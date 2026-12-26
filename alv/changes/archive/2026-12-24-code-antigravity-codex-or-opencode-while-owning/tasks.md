---
id: "tasks:2026-12-24-code-antigravity-codex-or-opencode-while-owning"
title: "Tasks: Link 'multi-repo' in Alveron Case Study to Meta-Repo Blog Post"
status: "draft"
tier: "standard"
created: "2026-12-24"
owner: "keolo"
parent: "none"
related:
  - "proposal:2026-12-24-code-antigravity-codex-or-opencode-while-owning"
  - "spec:2026-12-24-code-antigravity-codex-or-opencode-while-owning"
  - "design:2026-12-24-code-antigravity-codex-or-opencode-while-owning"
---

# Execution Tasks: Link "multi-repo" in Alveron Case Study to Meta-Repo Blog Post

## Task T1: Link "multi-repo" to the Meta-Repo Blog Post (`src/content/projects/alveron.md`)

```yaml
status: COMPLETED
blocked_by: []
blocks: [T2, T3]
```

- **Spec Scenarios**: Scenario 1, Scenario 2
- **Description**:
  Update line 80 of `src/content/projects/alveron.md` inside `## A Control Plane Above Agent Harnesses` to convert `"multi-repo"` into `[multi-repo](/posts/choosing-a-meta-repo-architecture/)` while preserving the surrounding bold span (`**deterministic state, governance, sandboxing, and [multi-repo](/posts/choosing-a-meta-repo-architecture/) lifecycle coordination**`). Leave the Mermaid diagram label (line 94), the Technical Founders bullet (line 125), frontmatter, and all other sections unchanged.
### Acceptance Criteria
  - [x] Line 80 of `src/content/projects/alveron.md` contains `**deterministic state, governance, sandboxing, and [multi-repo](/posts/choosing-a-meta-repo-architecture/) lifecycle coordination**`.
  - [x] No other lines in `src/content/projects/alveron.md` are modified.

## Task T2: Add Source & Built-HTML Link Assertions (`src/lib/__tests__/site-build.test.ts`)

```yaml
status: COMPLETED
blocked_by: [T1]
blocks: [T3]
```

- **Spec Scenarios**: Scenario 1, Scenario 2, Scenario 3
- **Description**:
  Extend `src/lib/__tests__/site-build.test.ts` to verify the new internal link in both source Markdown and compiled build output:
  - In `Alveron case study sanitization`, assert `content` contains `**deterministic state, governance, sandboxing, and [multi-repo](/posts/choosing-a-meta-repo-architecture/) lifecycle coordination**` and that `/posts/choosing-a-meta-repo-architecture/` occurs **exactly once**.
  - Add a dedicated `it.skipIf(!hasDist)` test (`verifies Alveron case study links "multi-repo" to the meta-repo blog post`) asserting that `dist/projects/alveron/index.html` matches `/<strong\b[^>]*>[^<]*<a\b[^>]*href="\/posts\/choosing-a-meta-repo-architecture\/"[^>]*>multi-repo<\/a>[^<]*<\/strong>/` and that `dist/posts/choosing-a-meta-repo-architecture/index.html` exists.
### Acceptance Criteria
  - [x] Source Markdown phrase-level link placement and exact-once occurrence assertions are added to `Alveron case study sanitization` in `src/lib/__tests__/site-build.test.ts`.
  - [x] Dedicated `hasDist` test verifies the attribute-tolerant anchor inside `<strong\b[^>]*>` in `dist/projects/alveron/index.html` and the existence of `dist/posts/choosing-a-meta-repo-architecture/index.html`.

## Task T3: Run Full Build, Check, Lint, and Test Verification

```yaml
status: COMPLETED
blocked_by: [T1, T2]
blocks: []
```

- **Spec Scenarios**: Scenario 1, Scenario 2, Scenario 3
- **Description**:
  Run the full verification suite (`pnpm run check`, `pnpm run lint`, `pnpm run build`, `pnpm run test`) to confirm Astro schema/type safety, clean linting, inline Pele SVG compilation, clean `dist/llms-full.txt` syndication, and passing link and sanitization assertions.
### Acceptance Criteria
  - [x] `pnpm run check` completes with zero errors.
  - [x] `pnpm run lint` completes with zero errors.
  - [x] `pnpm run build` completes with zero errors, renders the `multi-repo` anchor inside `<strong>` in `dist/projects/alveron/index.html`, and preserves the Markdown link in `dist/llms-full.txt`.
  - [x] `pnpm run test` passes all unit and build-output assertions.
