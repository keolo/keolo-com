---
id: "spec:2026-12-09-archive-old-changes"
title: "Behavioral Specification: Archive Completed & Duplicate Changes in alv/changes"
status: "draft"
tier: "standard"
created: "2026-12-09"
owner: "keolo"
parent: "proposal:2026-12-09-archive-old-changes"
related:
  - "proposal:2026-12-09-archive-old-changes"
  - "design:2026-12-09-archive-old-changes"
  - "tasks:2026-12-09-archive-old-changes"
---

# Behavioral Specification: Archive Completed & Duplicate Changes in `alv/changes`

## Overview

This specification defines the observable filesystem state, frontmatter metadata updates, duplicate resolution rules, and verification checks required to archive all 8 completed historical change directories currently sitting in `alv/changes/` into `alv/changes/archive/`, leaving `alv/changes/` clean with only `archive/` and the active `2026-12-09-archive-old-changes/` directory.

---

## Requirements & Behavioral Scenarios

### Scenario 1: Remove Stale Duplicate Directories Already Present in Archive
- **Given** `alv/changes/2026-12-01-alveron-i-m-renaming-it-from-aliveness-dev-as/` and `alv/changes/2026-12-02-simplify-hero-animations/` exist in both `alv/changes/` and `alv/changes/archive/`
- **And** the `alv/changes/archive/` copies are byte-for-byte identical except for having `status: "completed"` and `archived_at: "2026-12-04"` in `proposal.md`
- **When** duplicate cleanup executes
- **Then** both stale directories are removed from `alv/changes/`
- **And** the canonical archived copies in `alv/changes/archive/` remain intact and unmodified.

### Scenario 2: Move Pre-Marked Completed Changes into Archive
- **Given** `alv/changes/2026-12-03-a-case-study-for-whisperguide-ensure-it-lacks/` and `alv/changes/2026-12-04-recommended-posts-at-the-bottom-of-the-post/` have 100% completed tasks
- **And** their `proposal.md` files already contain `status: "completed"` and `archived_at: "2026-12-05"`
- **When** archiving executes
- **Then** both directories are moved into `alv/changes/archive/` with all files preserved
- **And** their existing `status: "completed"` and `archived_at: "2026-12-05"` frontmatter values are preserved unchanged.

### Scenario 3: Update Frontmatter and Move Remaining Completed Standard Changes
- **Given** the three completed `standard`-tier changes remain in `alv/changes/` with `status: "draft"` in `proposal.md`:
  - `2026-11-28-the-color-theme-of-the-site-feedback-is-that-the`
  - `2026-12-01-completely-rethink-critique-pressure-test-and`
  - `2026-12-08-linkedin-and-github-icons-links-in-the-hero-text`
- **When** archiving executes
- **Then** each change's `proposal.md` frontmatter is updated to `status: "completed"` and includes `archived_at: "2026-12-09"`
- **And** each directory (including all auxiliary files such as `design-system.html` and `external-profiles-copy.md`) is moved intact into `alv/changes/archive/`
- **And** none of the three directories remain in `alv/changes/`.

### Scenario 4: Update Frontmatter and Move Completed Micro-Tier Change
- **Given** `alv/changes/2026-11-30-change-from-the-mocha-to-macchiato-color-scheme/` is a completed `tier: "micro"` change containing `spec.md` and `tasks.md` (with no `proposal.md`)
- **When** archiving executes
- **Then** its primary artifact `spec.md` frontmatter is updated from `status: "draft"` to `status: "completed"` and includes `archived_at: "2026-12-09"`
- **And** the directory is moved intact into `alv/changes/archive/`
- **And** it no longer exists in `alv/changes/`.

### Scenario 5: Clean Active Directory & Complete Archive Integrity Verification
- **Given** all archive operations have completed
- **When** `alv/changes/` and `alv/changes/archive/` are audited and the project verification suite runs
- **Then** `alv/changes/` contains only `archive/` and `2026-12-09-archive-old-changes/`
- **And** `alv/changes/archive/` contains exactly 14 change directories with zero overlap with `alv/changes/`
- **And** every single directory in `alv/changes/archive/` has `status: "completed"` and a valid `archived_at: "YYYY-MM-DD"` field in its primary artifact (`proposal.md`, or `spec.md` if no `proposal.md` exists)
- **And** `pnpm run check`, `pnpm run build`, and `pnpm run test` pass with zero errors.

---

## Appendix A: Decision Log

| Decision Branch | Context & Problem | Selected Option & Decision | Consequences & Rationale |
| :--- | :--- | :--- | :--- |
| **D1: Handling Duplicate Directories** | Two changes (`2026-12-01-alveron-*` and `2026-12-02-simplify-hero-animations`) exist in both `alv/changes/` and `alv/changes/archive/`. | Delete the stale `status: "draft"` copies in `alv/changes/` and keep the canonical `alv/changes/archive/` copies untouched. | Diffs confirm zero content loss; keeps the original `archived_at: "2026-12-04"` history intact and avoids overwriting archived copies with stale drafts. |
| **D2: Preserving Existing `archived_at` Dates** | Two unmoved changes (`2026-12-03-a-case-study-for-whisperguide-*` and `2026-12-04-recommended-posts-*`) already have `archived_at: "2026-12-05"` in `proposal.md`. | Preserve `archived_at: "2026-12-05"` when moving them into `alv/changes/archive/`. | Retains the original completion/archive timestamp already authored in those proposals instead of needlessly churning historical metadata. |
| **D3: Archiving `tier: "micro"` Change Without `proposal.md`** | `2026-11-30-change-from-the-mocha-to-macchiato-color-scheme` only has `spec.md` and `tasks.md`. | Update `status: "completed"` and add `archived_at: "2026-12-09"` in `spec.md` (its primary artifact) rather than fabricating a synthetic `proposal.md`. | Respects the `tier: "micro"` schema where `spec.md` is the root artifact, while ensuring every archived change carries uniform completion metadata. |
| **D4: Scope of `update_tasks.py` at Repo Root** | `update_tasks.py` references `alv/changes/2026-12-02-simplify-hero-animations/tasks.md`. | Leave `update_tasks.py` out of scope for this change. | Keeps the diff strictly focused on `alv/changes/` housekeeping without unexpectedly deleting files outside `alv/`. |
