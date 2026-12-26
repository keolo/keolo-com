---
id: "proposal:2026-12-09-archive-old-changes"
title: "Archive Completed & Duplicate Changes in alv/changes"
status: "completed"
tier: "standard"
created: "2026-12-09"
owner: "keolo"
parent: "none"
related:
  - "spec:2026-12-09-archive-old-changes"
  - "design:2026-12-09-archive-old-changes"
  - "tasks:2026-12-09-archive-old-changes"
archived_at: "2026-12-26"
---

# Proposal: Archive Completed & Duplicate Changes in `alv/changes`

## Problem Statement

The active changes directory (`alv/changes/`) currently contains **8 completed historical change directories** alongside the newly created `2026-12-09-archive-old-changes/` [F1]. Leaving completed changes in `alv/changes/` obscures which work is genuinely in flight, creates duplicate artifacts, and leaves archive metadata inconsistent across the repository:

1. **Stale Duplicates of Already-Archived Changes**: Two directories (`2026-12-01-alveron-i-m-renaming-it-from-aliveness-dev-as` and `2026-12-02-simplify-hero-animations`) already exist in `alv/changes/archive/` with `status: "completed"` and `archived_at: "2026-12-04"`, yet stale copies with `status: "draft"` still remain in `alv/changes/` [F2, F3].
2. **Metadata-Archived Changes Never Moved**: Two directories (`2026-12-03-a-case-study-for-whisperguide-ensure-it-lacks` and `2026-12-04-recommended-posts-at-the-bottom-of-the-post`) have 100% completed tasks and `proposal.md` frontmatter already set to `status: "completed"` and `archived_at: "2026-12-05"`, but the directories were never moved into `alv/changes/archive/` [F1, F4].
3. **Completed Changes Still Marked Draft in Active Directory**: Four additional changes (`2026-11-28-the-color-theme-of-the-site-feedback-is-that-the`, `2026-11-30-change-from-the-mocha-to-macchiato-color-scheme`, `2026-12-01-completely-rethink-critique-pressure-test-and`, and `2026-12-08-linkedin-and-github-icons-links-in-the-hero-text`) have all tasks marked `COMPLETED`, yet still reside in `alv/changes/` with `status: "draft"` and no `archived_at` date [F1, F5].

## Hypothesis & Target Outcomes

Consolidating all 8 completed historical changes into `alv/changes/archive/` with normalized archive frontmatter and removing the 2 stale duplicates from `alv/changes/` will:

- Restore `alv/changes/` as a clean, accurate view of active work (containing only `archive/` and `2026-12-09-archive-old-changes/`).
- Eliminate duplicate change directories between `alv/changes/` and `alv/changes/archive/`.
- Ensure every directory in `alv/changes/archive/` (all 14 total after archiving) follows the established repository convention: primary artifact frontmatter has `status: "completed"` and `archived_at: "YYYY-MM-DD"` [F3].
- Preserve 100% of historical change documentation (`proposal.md`, `spec.md`, `design.md`, `tasks.md`, and auxiliary files like `design-system.html` and `external-profiles-copy.md`) with zero impact on the Astro site build or test suite [F6].

## Scope Tier & Boundaries

- **Tier**: `standard` (`proposal.md`, `spec.md`, `design.md`, `tasks.md`).
- **In Scope**:
  - Removing the 2 stale duplicate directories in `alv/changes/` that are already canonically archived in `alv/changes/archive/`:
    - `2026-12-01-alveron-i-m-renaming-it-from-aliveness-dev-as`
    - `2026-12-02-simplify-hero-animations`
  - Moving the 2 pre-marked completed changes from `alv/changes/` to `alv/changes/archive/` while preserving their existing `status: "completed"` and `archived_at: "2026-12-05"` frontmatter:
    - `2026-12-03-a-case-study-for-whisperguide-ensure-it-lacks`
    - `2026-12-04-recommended-posts-at-the-bottom-of-the-post`
  - Updating primary artifact frontmatter (`status: "completed"`, `archived_at: "2026-12-09"`) and moving the remaining 4 completed changes from `alv/changes/` to `alv/changes/archive/`:
    - `2026-11-28-the-color-theme-of-the-site-feedback-is-that-the` (update `proposal.md`)
    - `2026-11-30-change-from-the-mocha-to-macchiato-color-scheme` (`tier: "micro"`, no `proposal.md`; update `spec.md`)
    - `2026-12-01-completely-rethink-critique-pressure-test-and` (update `proposal.md`)
    - `2026-12-08-linkedin-and-github-icons-links-in-the-hero-text` (update `proposal.md`)
  - Verifying zero broken references, clean archive frontmatter across all 14 archived changes, and green site check/build/test gates.
- **Out of Scope**:
  - Archiving `alv/changes/2026-12-09-archive-old-changes/` itself (remains active during execution).
  - Modifying already-archived changes in `alv/changes/archive/` (the 8 existing archived directories remain untouched).
  - Modifying or deleting unrelated repository root files such as `update_tasks.py` (a leftover one-off helper script from `2026-12-02-simplify-hero-animations`) or any `src/` / `public/` site code.
  - Rewriting body content or `spec.md`/`design.md`/`tasks.md` statuses of historical changes beyond the established archive frontmatter convention [F3].

## Evidence & Citations

- **[F1]** Directory listing and `tasks.md` audit of `alv/changes/` show 8 pre-existing change directories, all with 100% of tasks marked `COMPLETED`:
  - `2026-11-28-the-color-theme-of-the-site-feedback-is-that-the` (7/7 COMPLETED)
  - `2026-11-30-change-from-the-mocha-to-macchiato-color-scheme` (4/4 COMPLETED)
  - `2026-12-01-alveron-i-m-renaming-it-from-aliveness-dev-as` (5/5 COMPLETED)
  - `2026-12-01-completely-rethink-critique-pressure-test-and` (6/6 COMPLETED)
  - `2026-12-02-simplify-hero-animations` (4/4 COMPLETED)
  - `2026-12-03-a-case-study-for-whisperguide-ensure-it-lacks` (4/4 COMPLETED)
  - `2026-12-04-recommended-posts-at-the-bottom-of-the-post` (4/4 COMPLETED)
  - `2026-12-08-linkedin-and-github-icons-links-in-the-hero-text` (3/3 COMPLETED)
- **[F2]** `diff -rq` confirms that `alv/changes/2026-12-01-alveron-i-m-renaming-it-from-aliveness-dev-as` and `alv/changes/2026-12-02-simplify-hero-animations` are byte-for-byte identical to their `alv/changes/archive/` counterparts except for `proposal.md` frontmatter (`status: "draft"` vs `status: "completed"` + `archived_at: "2026-12-04"`).
- **[F3]** Frontmatter inspection of all 8 existing directories in `alv/changes/archive/` confirms the established convention: only the primary change artifact (`proposal.md`) has `status: "completed"` and `archived_at: "YYYY-MM-DD"`, while `spec.md`, `design.md`, and `tasks.md` retain their original frontmatter.
- **[F4]** Frontmatter inspection of `2026-12-03-a-case-study-for-whisperguide-ensure-it-lacks/proposal.md` and `2026-12-04-recommended-posts-at-the-bottom-of-the-post/proposal.md` shows both already contain `status: "completed"` and `archived_at: "2026-12-05"`.
- **[F5]** `2026-11-30-change-from-the-mocha-to-macchiato-color-scheme/` is a `tier: "micro"` change containing only `spec.md` and `tasks.md` (no `proposal.md`), making `spec.md` its primary artifact.
- **[F6]** Repository-wide `grep` confirms zero references to `alv/changes` in `src/`, `scripts/`, `Makefile`, or `package.json` (only the standalone root helper `update_tasks.py` references `alv/changes/2026-12-02-simplify-hero-animations/tasks.md`).

## Domain Invariants & Constraints

- **Zero Data Loss Invariant**: Every unique file from all 8 completed changes (including auxiliary artifacts `design-system.html` and `external-profiles-copy.md`) MUST exist intact inside `alv/changes/archive/` after execution.
- **No Duplicate Changes Invariant**: No change directory slug may exist in both `alv/changes/` and `alv/changes/archive/`.
- **Active Change Preservation Invariant**: `alv/changes/2026-12-09-archive-old-changes/` MUST remain in `alv/changes/` untouched by the move/delete operations.
- **Metadata Consistency Invariant**: Every directory in `alv/changes/archive/` MUST have `status: "completed"` and `archived_at: "YYYY-MM-DD"` in its primary artifact (`proposal.md`, or `spec.md` for `tier: "micro"` changes without `proposal.md`).
- **Site Integrity Invariant**: Archiving change artifacts MUST NOT break `pnpm run check`, `pnpm run build`, or `pnpm run test`.

## Success Metrics & Verification Plan

| Metric | Baseline | Target | Verification |
|---|---|---|---|
| Active `alv/changes/` directories (excl. `archive/`) | 9 (8 completed + 1 active) [F1] | 1 (`2026-12-09-archive-old-changes`) | `ls -1 alv/changes/` |
| Duplicate directories across active & archive | 2 [F2] | 0 | Directory intersection check |
| Archived directories in `alv/changes/archive/` | 8 | 14 (8 existing + 6 newly moved) | `ls -1 alv/changes/archive/` |
| Archive frontmatter compliance | 10/14 (8 archived + 2 unmoved) [F3, F4] | 14/14 with `status: "completed"` & `archived_at` | Frontmatter audit script |
| Build & test health | Passing | `pnpm run check`, `pnpm run build`, `pnpm run test` pass | CLI verification |
