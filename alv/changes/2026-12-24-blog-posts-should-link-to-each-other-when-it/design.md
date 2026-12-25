---
id: "design:2026-12-24-blog-posts-should-link-to-each-other-when-it"
title: "Technical Design: Cross-Link Related Blog Posts to Build a Stronger Narrative"
status: "draft"
tier: "standard"
created: "2026-12-24"
owner: "keolo"
parent: "none"
related:
  - "proposal:2026-12-24-blog-posts-should-link-to-each-other-when-it"
  - "spec:2026-12-24-blog-posts-should-link-to-each-other-when-it"
---

# Technical Design: Cross-Link Related Blog Posts to Build a Stronger Narrative

## Architecture & Narrative Link Graph

This change updates 8 published Markdown files in `src/content/posts/` with 17 surgical inline links and adds automated link-integrity and curated-graph tests in `src/lib/__tests__/site-build.test.ts`. No Astro layouts, components, Content Collection schemas, CSS rules, or diagram processors are modified.

```mermaid
flowchart LR
    UNPLANNED["planned-vs-unplanned-work"] -->|"behavioral contracts"| SDD["spec-driven-development"]
    UNPLANNED -->|"Cross-repo contracts"| META["choosing-a-meta-repo"]
    UNPLANNED -->|"guardrail"| HARNESS["ai-harness-vs-guardrails"]

    SDD -->|"product-engineering-qa harness"| HARNESS
    SDD -->|"progressive rigor"| UNPLANNED
    SDD -->|"multi-system changes"| META
    SDD -->|"metrics"| METRICS["startup-engineering-metrics"]

    HARNESS -->|"patient health data"| VECTOR["vector-math-cant-practice-medicine"]
    HARNESS -->|"evaluation test suites"| SDD

    META -->|"AI agent workflows"| HARNESS
    META -->|"behavioral specification"| SDD

    VECTOR -->|"syncs with an EHR"| EHR["how-to-build-an-ehr"]
    VECTOR -->|"State-Machine Agents"| HARNESS

    METRICS -->|"AI agents"| HARNESS
    METRICS -->|"AI coding assistants"| SDD

    EHR_INTRO["ehr/introduction"] -->|"DORA Metrics"| METRICS
    EHR_DISC["ehr/discovery-and-planning"] -->|"acceptance testing"| SDD
```

---

## Curated Markdown Edits (`src/content/posts/`)

Each edit wraps an existing phrase in standard Markdown link syntax `[anchor](/posts/<target>/)` without altering surrounding prose, frontmatter, or diagrams.

### 1. `src/content/posts/planned-vs-unplanned-work-in-agentic-development.md`
- **Line 21**: `Without behavioral contracts,` → `Without [behavioral contracts](/posts/spec-driven-development/),`
- **Line 61** (Major Tier table cell): `Cross-repo contracts, billing or auth overhauls` → `[Cross-repo contracts](/posts/choosing-a-meta-repo-architecture/), billing or auth overhauls`
- **Line 85**: `feels like a guardrail, not bureaucratic punishment.` → `feels like a [guardrail](/posts/ai-harness-vs-guardrails/), not bureaucratic punishment.`

### 2. `src/content/posts/spec-driven-development.md`
- **Line 15**: `need a product-engineering-qa harness:` → `need a [product-engineering-qa harness](/posts/ai-harness-vs-guardrails/):`
- **Line 82**: `Match ceremony to the risk (**progressive rigor**):` → `Match ceremony to the risk (**[progressive rigor](/posts/planned-vs-unplanned-work-in-agentic-development/)**):`
- **Line 85**: `For multi-system changes or architectural updates,` → `For [multi-system changes](/posts/choosing-a-meta-repo-architecture/) or architectural updates,`
- **Line 248**: `What you learn from metrics, bugs, and user feedback` → `What you learn from [metrics](/posts/startup-engineering-metrics-simplified/), bugs, and user feedback`

### 3. `src/content/posts/ai-harness-vs-guardrails.md`
- **Line 77** (Comparison table cell): `The model outputs patient health data or complies` → `The model outputs [patient health data](/posts/vector-math-cant-practice-medicine/) or complies`
- **Line 147**: `locally against evaluation test suites whenever` → `locally against [evaluation test suites](/posts/spec-driven-development/) whenever`

### 4. `src/content/posts/choosing-a-meta-repo-architecture.md`
- **Line 11**: `when you are coordinating AI agent workflows,` → `when you are coordinating [AI agent workflows](/posts/ai-harness-vs-guardrails/),`
- **Line 51**: `- _OpenSpec docs:_ Updating the behavioral specification` → `- _OpenSpec docs:_ Updating the [behavioral specification](/posts/spec-driven-development/)`

### 5. `src/content/posts/vector-math-cant-practice-medicine.md`
- **Line 21**: `touches HIPAA data, syncs with an EHR, or risks` → `touches HIPAA data, [syncs with an EHR](/posts/how-to-build-an-ehr/), or risks`
- **Line 71**: `You build "State-Machine Agents."` → `You build "[State-Machine Agents](/posts/ai-harness-vs-guardrails/)."`

### 6. `src/content/posts/startup-engineering-metrics-simplified.md`
- **Line 107** (Business Impact table): `Invoice processing, document automation, RPA, AI agents` → `Invoice processing, document automation, RPA, [AI agents](/posts/ai-harness-vs-guardrails/)`
- **Line 115** (Business Impact table): `CI/CD, internal platforms, AI coding assistants` → `CI/CD, internal platforms, [AI coding assistants](/posts/spec-driven-development/)`

### 7. `src/content/posts/how-to-build-an-ehr/introduction.md`
- **Line 37**: `- **DORA Metrics**: Measuring and optimizing` → `- **[DORA Metrics](/posts/startup-engineering-metrics-simplified/)**: Measuring and optimizing`

### 8. `src/content/posts/how-to-build-an-ehr/discovery-and-planning.md`
- **Line 113**: `manual testing, automated testing, and acceptance testing.` → `manual testing, automated testing, and [acceptance testing](/posts/spec-driven-development/).`

---

## Rendering & Compatibility Notes

- `src/layouts/PostLayout.astro` renders post Markdown inside `<div class="prose prose-invert ... prose-a:text-ctp-text prose-a:underline-offset-4" data-highlight-root>`. Both standard links and bold links (`**[text](url)**` → `<strong><a>...</a></strong>`) inherit consistent underline styling and hover/focus states with no CSS changes.
- `src/pages/llms-full.txt.ts` outputs raw `post.body` Markdown for published posts; standard Markdown links remain clean and human/LLM-readable.
- Markdown tables in `planned-vs-unplanned-work-in-agentic-development.md`, `ai-harness-vs-guardrails.md`, and `startup-engineering-metrics-simplified.md` remain valid GFM tables (`pnpm run format:check` / Prettier compatible).
- None of the 17 links modify Mermaid code blocks, so Pele inline SVG compilation (`src/lib/pele-diagrams.ts`) is completely unaffected.

---

## Automated Verification Design (`src/lib/__tests__/site-build.test.ts`)

Add a cohesive `describe('blog post cross-linking integrity', ...)` block in `src/lib/__tests__/site-build.test.ts`:

1. **Site-Wide Published Post Internal Link Integrity (source Markdown)**:
   - Walk all `.md` files in `src/content/posts/`, parse `draft:` frontmatter (`draft: true` vs published), and build the set of valid published slugs (mapping `how-to-build-an-ehr/index.md` → `how-to-build-an-ehr`, matching Astro's `glob` loader ID convention).
   - For every published post, extract all Markdown links targeting `/posts/...` (ignoring fenced code blocks).
   - Assert every link:
     - Uses canonical trailing-slash format (`/^\/posts\/[a-z0-9-/]+\/$/`).
     - Does not self-link (`targetSlug !== sourceSlug`).
     - Resolves to a published (`draft: false`) post in `publishedSlugs`.

2. **Curated Cross-Link Manifest Check (source Markdown)**:
   - Define the typed manifest of all 17 `{ source, target, anchor }` entries.
   - For each entry, assert the source Markdown file contains `[${anchor}](/posts/${target}/)` and that `/posts/${target}/` occurs **exactly once** in that source file.

3. **Built HTML Prose & Target Resolution Check (`it.skipIf(!hasDist)`)**:
   - For each entry in the 17-link manifest:
     - Read `dist/posts/<source>/index.html` and extract the `<div ... data-highlight-root>[\s\S]*?</div>` prose section (strictly excluding `PostCarousel` cards below the article body).
     - Assert the extracted prose HTML matches an attribute-tolerant anchor regex for `href="/posts/<target>/"` containing the expected anchor text.
     - Assert `dist/posts/<target>/index.html` exists.

---

## Verification Commands

- `pnpm run check` — Astro & TypeScript diagnostics
- `pnpm run lint` — ESLint checks
- `pnpm run format:check` — Prettier formatting validation (especially Markdown tables)
- `pnpm run build` — Production build including Pele inline SVGs and `dist/` outputs
- `pnpm run test` — Vitest unit and `dist/` build-output verification suite
