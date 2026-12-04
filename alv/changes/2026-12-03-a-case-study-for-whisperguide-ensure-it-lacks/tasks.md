---
id: "tasks:2026-12-03-a-case-study-for-whisperguide-ensure-it-lacks"
title: "Tasks: Project Case Study: WhisperGuide"
status: "draft"
tier: "standard"
created: "2026-12-03"
owner: "keolo"
parent: "none"
related: []
---

# Execution Tasks: Project Case Study: WhisperGuide

## Task T1: Author Public-Safe and Jargon-Free Case Study (`src/content/projects/whisperguide.md`)

```yaml
status: COMPLETED
blocked_by: []
blocks: [T2, T3, T4]
```

- **Spec Scenarios**: Scenario 1, Scenario 2, Scenario 3, Scenario 4
- **Description**:
  Create `src/content/projects/whisperguide.md` adhering to the `projects` Content Collection schema in `src/content.config.ts`. Position Keolo as Fractional CTO & Systems Architect leading a clean-room architectural turnaround. Articulate the human problem (participants resting with closed eyes, unable to interact with screens; facilitators needing quiet 1:1 communication without breaking music immersion). Explain the technical solution in plain, engaging English (two independent audio lanes, sub-100ms server-side private whispering, and zero-touch screen-sleep survivability). Include build-time Pele SVG diagrams. Strictly sanitize all contractor names, billing specifics, and local filesystem paths.
### Acceptance Criteria
  - [x] `src/content/projects/whisperguide.md` exists with valid Astro Content Collection frontmatter (`title: 'WhisperGuide'`, `role`, `stage`, `timeline: '8 Weeks'`, `outcome`, `weight: 25`, `draft: false`, `gallery: []`).
  - [x] Narrative is free of dense telecommunications jargon (no unexplained SDP renegotiation, ICE candidates, RTP packets, AEC/NS filters).
  - [x] Zero confidential employee names, private doc URLs, local repository paths, or billing numbers appear in prose or diagrams.
  - [x] All Mermaid code blocks compile to static inline SVGs via Pele with zero build errors.

## Task T2: Update Confidentiality & Site Build Tests (`src/lib/__tests__/site-build.test.ts`)

```yaml
status: COMPLETED
blocked_by: [T1]
blocks: [T3, T4]
```

- **Spec Scenarios**: Scenario 2, Scenario 6
- **Description**:
  Update `src/lib/__tests__/site-build.test.ts` to add explicit test coverage for the WhisperGuide case study (verifying schema conformance, presence of executive metadata, and absence of sensitive contractor names, financial figures, or local paths). Adjust the global forbidden patterns to recognize the newly published WhisperGuide case study while maintaining strict confidentiality boundaries for personal identities, pricing terms, and other private client projects.
### Acceptance Criteria
  - [x] Dedicated test block asserts `whisperguide.md` exists and contains required frontmatter.
  - [x] Test verifies zero occurrences of private contractor names, billing figures, or local filesystem paths.
  - [x] Global confidentiality test passes cleanly without false positives on the approved WhisperGuide case study.

## Task T3: Verify Catalog Grid, Homepage, and AI Index Syndication

```yaml
status: COMPLETED
blocked_by: [T1, T2]
blocks: [T4]
```

- **Spec Scenarios**: Scenario 1, Scenario 5
- **Description**:
  Verify that the case study seamlessly integrates into the site's catalog grids and machine-readable feeds. Ensure the project appears in `/projects/`, the homepage featured grid, `/llms.txt`, and `/llms-full.txt`.
### Acceptance Criteria
  - [x] `/projects/` displays WhisperGuide card with summary and metadata.
  - [x] Homepage featured projects section displays WhisperGuide cleanly.
  - [x] `/llms.txt` and `/llms-full.txt` discover and index WhisperGuide's summary and body content.

## Task T4: Execute Build Validation and Gate Verification

```yaml
status: COMPLETED
blocked_by: [T1, T2, T3]
blocks: []
```

- **Spec Scenarios**: Scenario 6
- **Description**:
  Run full static analysis, test suites, and production build checks (`pnpm run check`, `pnpm run test`, `pnpm run build`). Execute `alv gate check dor` to confirm all local Definition of Ready gates pass cleanly.
### Acceptance Criteria
  - [x] `pnpm run check` passes with 0 TypeScript and Astro errors.
  - [x] `pnpm run test` passes all Vitest test suites.
  - [x] `pnpm run build` completes successfully and emits valid production static HTML and inline Pele SVGs.
  - [x] `alv gate check dor alv/changes/2026-12-03-a-case-study-for-whisperguide-ensure-it-lacks` passes all local criteria.
