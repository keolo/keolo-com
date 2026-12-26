---
id: "design:2026-12-09-archive-old-changes"
title: "Technical Design: Archive Completed & Duplicate Changes in alv/changes"
status: "draft"
tier: "standard"
created: "2026-12-09"
owner: "keolo"
parent: "proposal:2026-12-09-archive-old-changes"
related:
  - "proposal:2026-12-09-archive-old-changes"
  - "spec:2026-12-09-archive-old-changes"
  - "tasks:2026-12-09-archive-old-changes"
---

# Technical Design: Archive Completed & Duplicate Changes in `alv/changes`

## Architecture Overview

This change is a deterministic filesystem and YAML-frontmatter housekeeping operation within `alv/changes/`. It transitions all 8 completed historical change directories out of `alv/changes/` using three distinct paths based on each directory's current state, leaving `alv/changes/2026-12-09-archive-old-changes/` as the sole active change.

```mermaid
flowchart LR
    subgraph ACTIVE["alv/changes/ (Before: 9 dirs)"]
        DUP["2 Stale Duplicates\n(2026-12-01-alveron, 2026-12-02-simplify-hero)"]
        PRE["2 Pre-Marked Completed\n(2026-12-03-whisperguide, 2026-12-04-recommended-posts)"]
        STD["3 Completed Standard Drafts\n(2026-11-28, 2026-12-01-rethink, 2026-12-08)"]
        MIC["1 Completed Micro Draft\n(2026-11-30-mocha-to-macchiato)"]
        CUR["1 Active Change\n(2026-12-09-archive-old-changes)"]
    end

    DUP -->|"rm -rf (verified identical to archive)"| TRASH["Removed"]
    PRE -->|"git mv (preserve archived_at: 2026-12-05)"| ARCH["alv/changes/archive/\n(After: 14 dirs)"]
    STD -->|"update proposal.md + git mv"| ARCH
    MIC -->|"update spec.md + git mv"| ARCH
    CUR -->|"unchanged"| KEEP["alv/changes/\n(After: 1 active dir + archive/)"]
```

---

## 1. Change Inventory & Action Matrix

| Change Directory Slug | Tier | Tasks Done | Current Primary Artifact Frontmatter | Action | Target Primary Artifact Frontmatter |
|---|---|---|---|---|---|
| `2026-12-01-alveron-i-m-renaming-it-from-aliveness-dev-as` | `standard` | 5/5 | `proposal.md`: `draft` (duplicate of archive) | Remove stale copy from `alv/changes/` | Keep archive copy (`completed`, `archived_at: "2026-12-04"`) |
| `2026-12-02-simplify-hero-animations` | `standard` | 4/4 | `proposal.md`: `draft` (duplicate of archive) | Remove stale copy from `alv/changes/` | Keep archive copy (`completed`, `archived_at: "2026-12-04"`) |
| `2026-12-03-a-case-study-for-whisperguide-ensure-it-lacks` | `standard` | 4/4 | `proposal.md`: `completed`, `archived_at: "2026-12-05"` | Move to `alv/changes/archive/` | Unchanged (`completed`, `archived_at: "2026-12-05"`) |
| `2026-12-04-recommended-posts-at-the-bottom-of-the-post` | `standard` | 4/4 | `proposal.md`: `completed`, `archived_at: "2026-12-05"` | Move to `alv/changes/archive/` | Unchanged (`completed`, `archived_at: "2026-12-05"`) |
| `2026-11-28-the-color-theme-of-the-site-feedback-is-that-the` | `standard` | 7/7 | `proposal.md`: `draft` | Update `proposal.md` + move to `alv/changes/archive/` | `completed`, `archived_at: "2026-12-09"` |
| `2026-11-30-change-from-the-mocha-to-macchiato-color-scheme` | `micro` | 4/4 | `spec.md`: `draft` (no `proposal.md`) | Update `spec.md` + move to `alv/changes/archive/` | `completed`, `archived_at: "2026-12-09"` |
| `2026-12-01-completely-rethink-critique-pressure-test-and` | `standard` | 6/6 | `proposal.md`: `draft` | Update `proposal.md` + move to `alv/changes/archive/` | `completed`, `archived_at: "2026-12-09"` |
| `2026-12-08-linkedin-and-github-icons-links-in-the-hero-text` | `standard` | 3/3 | `proposal.md`: `draft` | Update `proposal.md` + move to `alv/changes/archive/` | `completed`, `archived_at: "2026-12-09"` |
| `2026-12-09-archive-old-changes` | `standard` | Active | `proposal.md`: `draft` | Keep in `alv/changes/` | Unchanged |

---

## 2. Frontmatter Normalization Convention

Matches the exact YAML frontmatter convention observed across all 8 existing archived changes in `alv/changes/archive/`:

```yaml
status: "completed"
# ... existing fields (tier, created, owner, parent, related) ...
archived_at: "2026-12-09"
```

- Only the primary artifact (`proposal.md` for `standard`-tier changes, `spec.md` for `micro`-tier changes without a `proposal.md`) is updated.
- Companion artifacts (`spec.md`, `design.md`, `tasks.md`) and auxiliary files (`design-system.html`, `external-profiles-copy.md`) are moved untouched without altering their contents.

---

## 3. Verification Strategy

1. **Duplicate & Directory Count Check**:
   - Confirm `alv/changes/` contains only `archive` and `2026-12-09-archive-old-changes`.
   - Confirm `alv/changes/archive/` contains exactly 14 directories (8 pre-existing + 6 newly moved).
   - Confirm zero directory names appear in both `alv/changes/` and `alv/changes/archive/`.
2. **Auxiliary File Preservation Check**:
   - Confirm `alv/changes/archive/2026-11-28-the-color-theme-of-the-site-feedback-is-that-the/design-system.html` and `alv/changes/archive/2026-12-01-completely-rethink-critique-pressure-test-and/external-profiles-copy.md` are present.
3. **Frontmatter Compliance Check**:
   - Iterate over all 14 directories in `alv/changes/archive/` and verify each primary artifact (`proposal.md`, or `spec.md` fallback) contains `status: "completed"` and `archived_at: "YYYY-MM-DD"`.
4. **Site Quality Gates**:
   - Run `pnpm run check`, `pnpm run build`, and `pnpm run test` to confirm zero regressions.
