---
id: "tasks:2026-12-09-archive-old-changes"
title: "Execution Tasks: Archive Completed & Duplicate Changes in alv/changes"
status: "draft"
tier: "standard"
created: "2026-12-09"
owner: "keolo"
parent: "proposal:2026-12-09-archive-old-changes"
related:
  - "proposal:2026-12-09-archive-old-changes"
  - "spec:2026-12-09-archive-old-changes"
  - "design:2026-12-09-archive-old-changes"
---

# Execution Tasks: Archive Completed & Duplicate Changes in `alv/changes`

## Task T1: Remove Stale Duplicate Directories Already Archived

```yaml
status: IN PROGRESS
blocked_by: []
blocks: [T4]
```

- **Spec Scenarios**: Scenario 1
- **Description**:
  Verify once more via `diff -rq` that `alv/changes/2026-12-01-alveron-i-m-renaming-it-from-aliveness-dev-as` and `alv/changes/2026-12-02-simplify-hero-animations` have no unique content compared to their `alv/changes/archive/` counterparts, then remove both stale duplicate directories from `alv/changes/`. Leave the canonical archived copies in `alv/changes/archive/` untouched.
### Acceptance Criteria
  - [ ] `alv/changes/2026-12-01-alveron-i-m-renaming-it-from-aliveness-dev-as` no longer exists in `alv/changes/`.
  - [ ] `alv/changes/2026-12-02-simplify-hero-animations` no longer exists in `alv/changes/`.
  - [ ] Both canonical copies in `alv/changes/archive/` remain intact with `status: "completed"` and `archived_at: "2026-12-04"`.

## Task T2: Move Pre-Marked Completed Changes into Archive

```yaml
status: IN PROGRESS
blocked_by: []
blocks: [T4]
```

- **Spec Scenarios**: Scenario 2
- **Description**:
  Move `alv/changes/2026-12-03-a-case-study-for-whisperguide-ensure-it-lacks` and `alv/changes/2026-12-04-recommended-posts-at-the-bottom-of-the-post` into `alv/changes/archive/`, preserving all files and their existing `proposal.md` frontmatter (`status: "completed"`, `archived_at: "2026-12-05"`).
### Acceptance Criteria
  - [ ] `alv/changes/archive/2026-12-03-a-case-study-for-whisperguide-ensure-it-lacks/` exists with all 4 artifacts and `archived_at: "2026-12-05"`.
  - [ ] `alv/changes/archive/2026-12-04-recommended-posts-at-the-bottom-of-the-post/` exists with all 4 artifacts and `archived_at: "2026-12-05"`.
  - [ ] Neither directory remains in `alv/changes/`.

## Task T3: Update Archive Metadata & Move Remaining Completed Changes

```yaml
status: IN PROGRESS
blocked_by: []
blocks: [T4]
```

- **Spec Scenarios**: Scenario 3, Scenario 4
- **Description**:
  Update primary artifact YAML frontmatter to `status: "completed"` and add `archived_at: "2026-12-09"` for the 4 remaining completed changes, then move each directory intact into `alv/changes/archive/`:
  - `2026-11-28-the-color-theme-of-the-site-feedback-is-that-the` (update `proposal.md`; preserve `design-system.html`)
  - `2026-11-30-change-from-the-mocha-to-macchiato-color-scheme` (`tier: "micro"`; update `spec.md`)
  - `2026-12-01-completely-rethink-critique-pressure-test-and` (update `proposal.md`; preserve `external-profiles-copy.md`)
  - `2026-12-08-linkedin-and-github-icons-links-in-the-hero-text` (update `proposal.md`)
### Acceptance Criteria
  - [ ] All 4 directories exist in `alv/changes/archive/` with all original files preserved (including `design-system.html` and `external-profiles-copy.md`).
  - [ ] Each change's primary artifact (`proposal.md`, or `spec.md` for `2026-11-30-*`) has `status: "completed"` and `archived_at: "2026-12-09"`.
  - [ ] None of the 4 directories remain in `alv/changes/`.

## Task T4: Verify Archive Integrity & Run Site Quality Gates

```yaml
status: PENDING
blocked_by: [T1, T2, T3]
blocks: []
```

- **Spec Scenarios**: Scenario 5
- **Description**:
  Audit `alv/changes/` and `alv/changes/archive/` to confirm directory counts, zero duplicates, active change preservation (`2026-12-09-archive-old-changes`), and 14/14 archive frontmatter compliance. Run `pnpm run check`, `pnpm run build`, and `pnpm run test` to confirm zero regressions.
### Acceptance Criteria
  - [ ] `alv/changes/` contains only `archive/` and `2026-12-09-archive-old-changes/`.
  - [ ] `alv/changes/archive/` contains exactly 14 directories with zero overlap with `alv/changes/`.
  - [ ] All 14 archived changes have `status: "completed"` and a valid `archived_at: "YYYY-MM-DD"` in their primary artifact.
  - [ ] `pnpm run check`, `pnpm run build`, and `pnpm run test` pass with 0 errors.
