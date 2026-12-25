---
id: "tasks:2026-12-24-blog-posts-should-link-to-each-other-when-it"
title: "Tasks: Cross-Link Related Blog Posts to Build a Stronger Narrative"
status: "draft"
tier: "standard"
created: "2026-12-24"
owner: "keolo"
parent: "none"
related:
  - "proposal:2026-12-24-blog-posts-should-link-to-each-other-when-it"
  - "spec:2026-12-24-blog-posts-should-link-to-each-other-when-it"
  - "design:2026-12-24-blog-posts-should-link-to-each-other-when-it"
---

# Execution Tasks: Cross-Link Related Blog Posts to Build a Stronger Narrative

## Task T1: Add Cross-Links Across the Agentic Engineering System Posts

```yaml
status: COMPLETED
blocked_by: []
blocks: [T3, T4]
```

- **Spec Scenarios**: Scenario 1, Scenario 3
- **Description**:
  Add the 11 curated inline Markdown links across the four published Agentic Engineering posts, preserving all surrounding prose, frontmatter, and Mermaid diagrams:
  - `src/content/posts/planned-vs-unplanned-work-in-agentic-development.md`: link `behavioral contracts` → `/posts/spec-driven-development/`, `Cross-repo contracts` → `/posts/choosing-a-meta-repo-architecture/`, and `guardrail` → `/posts/ai-harness-vs-guardrails/`.
  - `src/content/posts/spec-driven-development.md`: link `product-engineering-qa harness` → `/posts/ai-harness-vs-guardrails/`, `progressive rigor` → `/posts/planned-vs-unplanned-work-in-agentic-development/`, `multi-system changes` → `/posts/choosing-a-meta-repo-architecture/`, and `metrics` → `/posts/startup-engineering-metrics-simplified/`.
  - `src/content/posts/ai-harness-vs-guardrails.md`: link `patient health data` → `/posts/vector-math-cant-practice-medicine/` and `evaluation test suites` → `/posts/spec-driven-development/`.
  - `src/content/posts/choosing-a-meta-repo-architecture.md`: link `AI agent workflows` → `/posts/ai-harness-vs-guardrails/` and `behavioral specification` → `/posts/spec-driven-development/`.
### Acceptance Criteria
  - [x] All 11 curated inline links are added to the four Agentic Engineering posts with canonical `/posts/<slug>/` trailing-slash URLs.
  - [x] No Mermaid diagrams, headings, code blocks, or frontmatter fields are modified.

## Task T2: Add Cross-Links Across Healthcare, EHR Series, and Metrics Posts

```yaml
status: COMPLETED
blocked_by: []
blocks: [T3, T4]
```

- **Spec Scenarios**: Scenario 2, Scenario 3
- **Description**:
  Add the 6 curated inline Markdown links across the Healthcare, EHR series, and Engineering Metrics posts while leaving `composition-inheritance.md`, `how-to-build-an-ehr/system-design.md`, and all `draft: true` posts untouched:
  - `src/content/posts/vector-math-cant-practice-medicine.md`: link `syncs with an EHR` → `/posts/how-to-build-an-ehr/` and `State-Machine Agents` → `/posts/ai-harness-vs-guardrails/`.
  - `src/content/posts/startup-engineering-metrics-simplified.md`: link `AI agents` → `/posts/ai-harness-vs-guardrails/` and `AI coding assistants` → `/posts/spec-driven-development/`.
  - `src/content/posts/how-to-build-an-ehr/introduction.md`: link `DORA Metrics` → `/posts/startup-engineering-metrics-simplified/`.
  - `src/content/posts/how-to-build-an-ehr/discovery-and-planning.md`: link `acceptance testing` → `/posts/spec-driven-development/`.
### Acceptance Criteria
  - [x] All 6 curated inline links are added with canonical `/posts/<slug>/` trailing-slash URLs.
  - [x] `composition-inheritance.md`, `how-to-build-an-ehr/system-design.md`, and all 6 `draft: true` posts remain completely unmodified.

## Task T3: Add Source & Built-HTML Blog Cross-Link Integrity Tests (`src/lib/__tests__/site-build.test.ts`)

```yaml
status: COMPLETED
blocked_by: [T1, T2]
blocks: [T4]
```

- **Spec Scenarios**: Scenario 1, Scenario 2, Scenario 3, Scenario 4
- **Description**:
  Add a `describe('blog post cross-linking integrity', ...)` suite in `src/lib/__tests__/site-build.test.ts` that:
  - Validates every `/posts/...` Markdown link in every published (`draft: false`) post uses a trailing slash, never self-links, and resolves to a published (`draft: false`) post.
  - Asserts all 17 curated `{ source, target, anchor }` cross-links exist in source Markdown with exact-once occurrence of `/posts/<target>/` in each source file.
  - Adds a `hasDist` test verifying each built `dist/posts/<source>/index.html` renders an attribute-tolerant `<a ... href="/posts/<target>/">...</a>` inside `<div ... data-highlight-root>` (excluding `PostCarousel`) and that `dist/posts/<target>/index.html` exists.
### Acceptance Criteria
  - [x] Site-wide published post link integrity test verifies trailing slashes, no self-links, and no broken or draft targets.
  - [x] Source-Markdown test asserts all 17 curated cross-links with exact-once target URL counts.
  - [x] `hasDist` test verifies rendered anchors inside `data-highlight-root` prose and target HTML file existence for all 17 links.

## Task T4: Run Full Check, Lint, Format, Build, and Test Verification

```yaml
status: COMPLETED
blocked_by: [T1, T2, T3]
blocks: []
```

- **Spec Scenarios**: Scenario 1, Scenario 2, Scenario 3, Scenario 4
- **Description**:
  Run the full verification suite (`pnpm run check`, `pnpm run lint`, `pnpm run format:check`, `pnpm run build`, and `pnpm run test`) to verify Astro/TypeScript safety, Markdown table formatting, Pele inline SVG rendering, clean `dist/llms-full.txt` syndication, and passing link integrity and cross-link tests.
### Acceptance Criteria
  - [x] `pnpm run check` completes with zero errors.
  - [x] `pnpm run lint` and `pnpm run format:check` complete with zero errors.
  - [x] `pnpm run build` completes with zero errors.
  - [x] `pnpm run test` passes all unit and `dist/` build-output assertions.
