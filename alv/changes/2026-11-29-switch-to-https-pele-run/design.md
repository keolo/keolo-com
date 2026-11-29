---
id: "design:2026-11-29-switch-to-https-pele-run"
title: "Technical Design: Switch Site Domain to https://pele.run/"
status: "draft"
tier: "standard"
created: "2026-11-29"
owner: "keolo"
parent: "none"
related:
  - "proposal:2026-11-29-switch-to-https-pele-run"
  - "spec:2026-11-29-switch-to-https-pele-run"
  - "tasks:2026-11-29-switch-to-https-pele-run"
---

# Technical Design: Switch Site Domain to `https://pele.run/`

## 1. Architecture & Data Flow

In Astro, `site` in `astro.config.mjs` is the primary origin source of truth that flows into `@astrojs/sitemap`, `Astro.site` in components, and `context.site` in API endpoints. Static files in `public/` (`CNAME`, `robots.txt`) bypass Astro's `site` config and must be updated directly.

```mermaid
flowchart LR
  Config["astro.config.mjs\nsite: 'https://pele.run'"] --> Sitemap["@astrojs/sitemap\ndist/sitemap-*.xml"]
  Config --> SEO["src/components/SEOHead.astro\nsiteOrigin -> canonical, OG, JSON-LD"]
  Config --> RSS["src/pages/rss.xml.ts\ndist/rss.xml"]
  Config --> LLMs["src/pages/llms*.txt.ts\ndist/llms.txt & llms-full.txt"]
  Public["public/CNAME (pele.run)\npublic/robots.txt"] --> Dist["dist/ static bundle\nGitHub Pages deploy"]
  Sitemap --> Dist
  SEO --> Dist
  RSS --> Dist
  LLMs --> Dist
```

---

## 2. File-by-File Implementation Plan

### 2.1 Core Site & Deployment Configuration
| File | Current Value | Target Value |
| --- | --- | --- |
| `astro.config.mjs` | `site: 'https://keolo.com'` | `site: 'https://pele.run'` |
| `public/CNAME` | `keolo.com` | `pele.run` |
| `public/robots.txt` | `# robots.txt for keolo.com`<br>`Sitemap: https://keolo.com/sitemap-index.xml` | `# robots.txt for pele.run`<br>`Sitemap: https://pele.run/sitemap-index.xml` |

### 2.2 `src/components/SEOHead.astro` (DRY `siteOrigin` Refactor)
Currently `SEOHead.astro` repeats `'https://keolo.com'` six times—twice as `Astro.site` fallbacks and four times as hardcoded JSON-LD strings.

Instead, compute a single normalized `siteOrigin` at the top of the frontmatter:

```ts
const siteOrigin = (Astro.site?.toString() ?? 'https://pele.run').replace(/\/$/, '');
```

Use `siteOrigin` consistently for:
- `canonicalUrl = new URL(Astro.url.pathname, siteOrigin).toString()`
- `ogImage` resolution (`new URL(image.startsWith('/') ? image : `/${image}`, siteOrigin).toString()`)
- `Article` JSON-LD:
  - `author.url`: `${siteOrigin}/about/`
  - `publisher.url`: `siteOrigin`
- `WebSite` JSON-LD:
  - `url`: `siteOrigin`
  - `author.url`: `${siteOrigin}/about/`

This eliminates hardcoded domain duplication inside JSON-LD while guaranteeing the fallback is `'https://pele.run'`.

### 2.3 Feed & LLM Discovery Endpoints
Update the fallback origin when `context.site` is undefined:
- `src/pages/llms.txt.ts`: `const baseUrl = (context.site?.toString() ?? 'https://pele.run').replace(/\/$/, '');`
- `src/pages/llms-full.txt.ts`: `const baseUrl = (context.site?.toString() ?? 'https://pele.run').replace(/\/$/, '');`
- `src/pages/rss.xml.ts`: `site: context.site ?? 'https://pele.run',`

### 2.4 Integration Tests (`src/lib/__tests__/site-build.test.ts`)
1. Update existing assertions in `'emits required SEO, CNAME, RSS, sitemap, and LLM artifacts'`:
   - `CNAME` trimmed content equals `'pele.run'`.
   - `robots.txt` contains `'https://pele.run/sitemap-index.xml'`.
2. Add domain integrity assertions covering built artifacts:
   - `dist/sitemap-index.xml` and `dist/sitemap-0.xml` contain `https://pele.run` and do not contain `keolo.com`.
   - `dist/rss.xml`, `dist/llms.txt`, and `dist/llms-full.txt` contain `https://pele.run` and do not contain `keolo.com`.
   - Built HTML pages (`dist/**/*.html`) have canonical/JSON-LD URLs using `https://pele.run` and contain zero `keolo.com` references.

### 2.5 Repository Documentation
- `README.md`:
  - Update heading `# keolo.com` -> `# pele.run`.
  - Update `dist/CNAME` bullet from ``(`keolo.com`)`` -> ``(`pele.run`)``.
- `Makefile`:
  - Update header comment `# Keolo.com Astro development & maintenance Makefile` -> `# pele.run Astro development & maintenance Makefile`.

---

## 3. Explicit Design Decisions

1. **No trailing slash in `astro.config.mjs` `site`**: Using `'https://pele.run'` matches Astro's existing convention and avoids double-slash edge cases when joining paths; `new URL('/', 'https://pele.run').toString()` cleanly yields `'https://pele.run/'`.
2. **Keep `package.json` `"name": "keolo-com"` unchanged**: Avoids churning `pnpm-lock.yaml` and `package-lock.json` for a private internal package name that never appears in built output.
3. **Preserve author identity & social links**: `Keolo`, `https://github.com/keolo`, `https://www.linkedin.com/in/keolo`, and `https://aliveness.ventures` are personal/org identifiers, not the site's hosting domain, so they remain untouched.

---

## 4. Verification Strategy

1. Run `pnpm run build` to generate fresh `dist/` artifacts.
2. Run `pnpm run check && pnpm run lint && pnpm run format:check && pnpm run test` (or `make maintain`).
3. Run a final grep check across `dist/` for `keolo.com` to confirm zero stale domain references exist in the production output.
