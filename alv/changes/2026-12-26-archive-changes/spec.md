---
id: "spec:2026-12-26-archive-changes"
title: "Behavioral Specification: Archive Completed Changes in alv/changes"
status: "draft"
tier: "micro"
created: "2026-12-26"
owner: "keolo"
parent: "none"
related:
  - "tasks:2026-12-26-archive-changes"
---

# Behavioral Specification: Archive Completed Changes in `alv/changes`

## Problem & Intent

Four completed `standard`-tier changes currently remain in `alv/changes/` alongside `archive/` and the active `2026-12-26-archive-changes/` directory:

- `2026-12-09-archive-old-changes` (4/4 tasks `COMPLETED`)
- `2026-12-24-blog-posts-should-link-to-each-other-when-it` (4/4 tasks `COMPLETED`)
- `2026-12-24-code-antigravity-codex-or-opencode-while-owning` (3/3 tasks `COMPLETED`)
- `2026-12-24-the-alveron-case-study` (3/3 tasks `COMPLETED`)

Each of these four changes still has `status: "draft"` and no `archived_at` field in its `proposal.md`, and all four continue to appear as active initiatives in `alv task list --all`. Moving them into `alv/changes/archive/` with uniform completion metadata keeps `alv/changes/` and `alv task list --all` focused exclusively on active work.

---

## Domain Invariants & Constraints

- **Primary-Artifact Metadata Convention**: Every archived directory in `alv/changes/archive/` MUST declare `status: "completed"` and `archived_at: "YYYY-MM-DD"` in its primary artifact (`proposal.md` for `standard`/`major` changes, or `spec.md` for `micro` changes without a `proposal.md`).
- **Zero Content Loss & Clean Rename History**: Each completed change directory MUST be moved via `git mv` with all 4 artifacts (`proposal.md`, `spec.md`, `design.md`, `tasks.md`) preserved intact; only `proposal.md` frontmatter is updated (`status: "completed"` and `archived_at: "2026-12-26"`), while `spec.md`, `design.md`, and `tasks.md` remain byte-for-byte identical.
- **Pre-Flight Safety Guards**: No change with incomplete (`PENDING` or `IN_PROGRESS`) tasks or an existing destination directory in `alv/changes/archive/` may be moved or overwritten.
- **Existing Archive Immutability**: None of the 14 previously archived directories in `alv/changes/archive/` may be modified, overwritten, or deleted.
- **Active Change Preservation**: `alv/changes/2026-12-26-archive-changes/` MUST remain in `alv/changes/` untouched by the move operation.
- **Zero Site Regressions**: Documentation validation (`alv docs check .`), active task discovery (`alv task list --all`), and site quality checks (`pnpm run check`, `pnpm run lint`, `pnpm run build`, `pnpm run test`) MUST pass with zero errors.

---

## Requirements & Scenarios

### Scenario 1: Update Frontmatter and Archive All Four Completed Changes
- **Given** the four completed `standard`-tier change directories exist in `alv/changes/` with 100% of tasks marked `COMPLETED`, zero unchecked `- [ ]` criteria, and `status: "draft"` in `proposal.md`:
  - `2026-12-09-archive-old-changes`
  - `2026-12-24-blog-posts-should-link-to-each-other-when-it`
  - `2026-12-24-code-antigravity-codex-or-opencode-while-owning`
  - `2026-12-24-the-alveron-case-study`
- **And** none of these four directory names exist in `alv/changes/archive/`
- **When** the archive operation executes
- **Then** each change's `proposal.md` frontmatter is updated from `status: "draft"` to `status: "completed"` and includes `archived_at: "2026-12-26"`
- **And** each change's `spec.md`, `design.md`, and `tasks.md` remain byte-for-byte unmodified
- **And** all four directories are moved intact into `alv/changes/archive/` via `git mv`
- **And** none of the four directories remain in `alv/changes/`.

### Scenario 2: Guard Against Incomplete Changes and Archive Destination Collisions
- **Given** a directory in `alv/changes/` either has any task not marked `COMPLETED` (such as `2026-12-26-archive-changes`) or has a matching directory name already present in `alv/changes/archive/`
- **When** pre-flight archive checks execute before moving directories
- **Then** that directory is NOT moved, its files remain unmodified in `alv/changes/`, and no existing directory in `alv/changes/archive/` is overwritten or deleted.

### Scenario 3: Preserve Active Directory and Verify Complete Archive & Repo Integrity
- **Given** all four completed changes have been moved into `alv/changes/archive/`
- **When** `alv/changes/`, `alv/changes/archive/`, `alv` CLI checks, and the site verification suite are audited
- **Then** `alv/changes/` contains only `archive/` and `2026-12-26-archive-changes/`
- **And** `alv/changes/archive/` contains exactly 18 change directories (14 existing unmodified + 4 newly archived) with zero name overlap with `alv/changes/`
- **And** every one of the 18 directories in `alv/changes/archive/` has `status: "completed"` and a valid `archived_at: "YYYY-MM-DD"` field in its primary artifact (`proposal.md`, or `spec.md` when no `proposal.md` exists)
- **And** `alv task list --all` lists only `2026-12-26-archive-changes`
- **And** `alv docs check .`, `pnpm run check`, `pnpm run lint`, `pnpm run build`, and `pnpm run test` all pass with zero errors.

---

## Appendix A: Decision Log

| Branch | Decision Area | Choice Selected | Rationale & Trade-offs |
| :--- | :--- | :--- | :--- |
| **Branch 1 (Happy Path)** | Planning Mode & Archive Target | **Lite Mode (`tier: micro`)**; archive all 4 completed changes via `git mv` into `alv/changes/archive/` | Focused filesystem and frontmatter housekeeping with no runtime code or architectural changes; `git mv` preserves rename history cleanly while single `spec.md` + `tasks.md` avoids unnecessary ceremony. |
| **Branch 2 (Boundaries)** | Metadata Scope | Update only `proposal.md` frontmatter (`status: "completed"`, `archived_at: "2026-12-26"`); leave `spec.md`, `design.md`, and `tasks.md` byte-for-byte untouched | Matches the established convention across all 14 previously archived changes in `alv/changes/archive/` and minimizes diff noise. |
| **Branch 3 (Failure Modes)** | Collision & Incomplete-Change Safety | Run pre-flight checks verifying 100% `COMPLETED` tasks and zero destination collisions in `alv/changes/archive/` before moving; preserve all 14 existing archive directories untouched | Prevents accidentally archiving active work or overwriting historical archive records; failure at any guard halts cleanly before mutating `alv/changes/archive/`. |
| **Branch 4 (Rollout)** | Verification & Release | Direct merge with no feature flag; verify via filesystem audit, `alv task list --all`, `alv docs check .`, `pnpm run check`, `pnpm run lint`, `pnpm run build`, and `pnpm run test` | Pure documentation/artifact housekeeping has zero runtime blast radius, so deterministic audit + full CI verification is sufficient. |
