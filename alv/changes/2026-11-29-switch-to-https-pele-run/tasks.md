---
id: "tasks:2026-11-29-switch-to-https-pele-run"
title: "Tasks: Switch Site Domain to https://pele.run/"
status: "draft"
tier: "standard"
created: "2026-11-29"
owner: "keolo"
parent: "none"
related:
  - "proposal:2026-11-29-switch-to-https-pele-run"
  - "spec:2026-11-29-switch-to-https-pele-run"
  - "design:2026-11-29-switch-to-https-pele-run"
---

# Execution Tasks: Switch Site Domain to `https://pele.run/`

## Task T1: Update Astro Site Config, GitHub Pages CNAME & robots.txt
- status: PENDING
- blocked_by: []
- blocks: [T3]
- **Spec Scenarios**: Scenario 1, Scenario 2
- **Description**:
  Update `astro.config.mjs` to set `site: 'https://pele.run'`, update `public/CNAME` to `pele.run`, and update `public/robots.txt` header comment and `Sitemap:` directive to `https://pele.run/sitemap-index.xml`.
### Acceptance Criteria
  - [ ] `astro.config.mjs` configures `site: 'https://pele.run'`.
  - [ ] `public/CNAME` contains `pele.run`.
  - [ ] `public/robots.txt` references `pele.run` in its header comment and `Sitemap: https://pele.run/sitemap-index.xml`.

```yaml
status: PENDING
```

## Task T2: Update SEOHead, RSS, and LLM Discovery Endpoints to `https://pele.run`
- status: PENDING
- blocked_by: []
- blocks: [T3]
- **Spec Scenarios**: Scenario 3, Scenario 4
- **Description**:
  Refactor `src/components/SEOHead.astro` to compute a single normalized `siteOrigin = (Astro.site?.toString() ?? 'https://pele.run').replace(/\/$/, '')` and use it for `canonicalUrl`, `ogImage`, and all JSON-LD `Article` and `WebSite` URLs (`url`, `author.url`, `publisher.url`). Update fallback site origins in `src/pages/rss.xml.ts`, `src/pages/llms.txt.ts`, and `src/pages/llms-full.txt.ts` from `'https://keolo.com'` to `'https://pele.run'`. Update `README.md` and `Makefile` domain references from `keolo.com` to `pele.run`.
### Acceptance Criteria
  - [ ] `src/components/SEOHead.astro` derives canonical, OpenGraph, and JSON-LD URLs from `siteOrigin` with `'https://pele.run'` fallback and zero `keolo.com` references.
  - [ ] `src/pages/rss.xml.ts`, `src/pages/llms.txt.ts`, and `src/pages/llms-full.txt.ts` use `'https://pele.run'` as their fallback origin.
  - [ ] `README.md` and `Makefile` reference `pele.run` instead of `keolo.com`.
  - [ ] Author name (`Keolo`), `Aliveness Ventures` links, LinkedIn/GitHub links, and `package.json` remain unchanged.

```yaml
status: PENDING
```

## Task T3: Update Build Verification Tests & Run Full Maintenance Suite
- status: PENDING
- blocked_by: [T1, T2]
- blocks: []
- **Spec Scenarios**: Scenario 1, Scenario 2, Scenario 3, Scenario 4, Scenario 5
- **Description**:
  Update `src/lib/__tests__/site-build.test.ts` to assert `dist/CNAME` equals `'pele.run'` and `dist/robots.txt` contains `'https://pele.run/sitemap-index.xml'`, and add assertions verifying that `dist/sitemap-index.xml`, `dist/sitemap-0.xml`, `dist/rss.xml`, `dist/llms.txt`, `dist/llms-full.txt`, and built HTML pages use `https://pele.run` and contain zero `keolo.com` references. Run `pnpm run build` followed by `pnpm run check`, `pnpm run lint`, `pnpm run format:check`, and `pnpm run test` to verify end-to-end compliance.
### Acceptance Criteria
  - [ ] `src/lib/__tests__/site-build.test.ts` asserts `pele.run` / `https://pele.run` across `CNAME`, `robots.txt`, sitemap, RSS, LLM indexes, and HTML canonical/JSON-LD tags, and asserts zero `keolo.com` occurrences in built outputs.
  - [ ] `pnpm run build` succeeds and produces `dist/` with zero `keolo.com` references.
  - [ ] `pnpm run check`, `pnpm run lint`, `pnpm run format:check`, and `pnpm run test` all pass with exit code 0.

```yaml
status: PENDING
```
