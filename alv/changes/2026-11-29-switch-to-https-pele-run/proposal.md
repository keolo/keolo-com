---
id: "proposal:2026-11-29-switch-to-https-pele-run"
title: "Switch Site Domain to https://pele.run/"
status: "draft"
tier: "standard"
created: "2026-11-29"
owner: "keolo"
parent: "none"
related:
  - "spec:2026-11-29-switch-to-https-pele-run"
  - "design:2026-11-29-switch-to-https-pele-run"
  - "tasks:2026-11-29-switch-to-https-pele-run"
---

# Proposal: Switch Site Domain to `https://pele.run/`

## Problem Statement

The personal website repository currently configures and publishes all canonical URLs, deployment metadata, crawl directives, feeds, and AI/LLM discovery endpoints under `https://keolo.com` (`keolo.com`). Specifically, the legacy domain is hardcoded across eight source, configuration, static asset, test, and documentation files:

1. **Astro site configuration**: `astro.config.mjs` sets `site: 'https://keolo.com'`, which controls `Astro.site` and `@astrojs/sitemap` output (`dist/sitemap-index.xml`, `dist/sitemap-0.xml`) [F1].
2. **GitHub Pages custom domain**: `public/CNAME` contains `keolo.com`, which instructs GitHub Pages (`deploy.yml`) to serve the site at `keolo.com` [F2].
3. **Crawler directives**: `public/robots.txt` references `keolo.com` in its header comment and `Sitemap: https://keolo.com/sitemap-index.xml` [F3].
4. **HTML SEO & Structured Data**: `src/components/SEOHead.astro` uses `'https://keolo.com'` as the fallback for `canonicalUrl` and `ogImage`, and hardcodes `'https://keolo.com'` and `'https://keolo.com/about/'` inside its JSON-LD `Article` and `WebSite` schemas [F4].
5. **RSS & LLM Discovery Endpoints**: `src/pages/rss.xml.ts`, `src/pages/llms.txt.ts`, and `src/pages/llms-full.txt.ts` fall back to `'https://keolo.com'` when `context.site` is undefined [F5].
6. **Build Verification Tests & Docs**: `src/lib/__tests__/site-build.test.ts` asserts `CNAME === 'keolo.com'` and `https://keolo.com/sitemap-index.xml` in `robots.txt` [F6]; `README.md` and `Makefile` reference `keolo.com`.

To move the published site to `https://pele.run/`, all repository-level domain references, generated artifacts, and automated tests must be migrated cleanly and atomically so zero stale `keolo.com` URLs leak into production builds [F7].

## Hypothesis & Target Outcomes

Migrating the site configuration, GitHub Pages `CNAME`, SEO/JSON-LD metadata, crawler/feed/LLM endpoints, documentation, and build verification tests to `https://pele.run` (`pele.run`) will:

- **Serve the site cleanly on `https://pele.run/`**: GitHub Pages receives `dist/CNAME` containing `pele.run`, aligning deployment with the new custom domain [F2, assumption: DNS records and GitHub Pages HTTPS enforcement for pele.run will be configured alongside deployment].
- **Ensure 100% consistent canonical & discovery URLs**: Every generated HTML page (`rel="canonical"`, `og:url`, `og:image`, JSON-LD `url`/`author.url`/`publisher.url`), `dist/robots.txt`, `dist/sitemap-index.xml`, `dist/sitemap-0.xml`, `dist/rss.xml`, `dist/llms.txt`, and `dist/llms-full.txt` emits `https://pele.run` URLs with zero `keolo.com` references [F1, F3, F4, F5, F7].
- **Eliminate duplicate domain hardcoding in `SEOHead.astro`**: Deriving JSON-LD URLs from a single normalized `siteOrigin` constant (`Astro.site ?? 'https://pele.run'`) prevents future domain drift [F4].
- **Lock in regression coverage**: Updated and expanded Vitest integration assertions in `src/lib/__tests__/site-build.test.ts` guarantee that production builds emit `pele.run` / `https://pele.run` and contain zero stale `keolo.com` URLs across all SEO, feed, and LLM artifacts [F6].

## Scope & Non-Goals

### In Scope
- Updating `astro.config.mjs` `site` to `'https://pele.run'`.
- Updating `public/CNAME` to `pele.run`.
- Updating `public/robots.txt` header comment and `Sitemap:` directive to `https://pele.run/sitemap-index.xml`.
- Updating `src/components/SEOHead.astro` fallback URLs and JSON-LD `Article`/`WebSite` URLs to derive from `siteOrigin` (`Astro.site ?? 'https://pele.run'`).
- Updating fallback URLs in `src/pages/rss.xml.ts`, `src/pages/llms.txt.ts`, and `src/pages/llms-full.txt.ts` to `'https://pele.run'`.
- Updating `src/lib/__tests__/site-build.test.ts` to assert `pele.run` / `https://pele.run` and verify zero stale `keolo.com` URLs in built outputs.
- Updating `README.md` and `Makefile` domain references from `keolo.com` to `pele.run`.

### Non-Goals
- **No personal rebranding**: The author name (`Keolo`), site title (`Keolo`), favicon/brand mark (`public/k-mark.svg`), and external social/organization links (`https://github.com/keolo`, `https://www.linkedin.com/in/keolo`, `https://aliveness.ventures`) remain unchanged.
- **No `package.json` package rename or lockfile churn**: `package.json` `"name": "keolo-com"` is an internal private package identifier; leaving it unchanged avoids unnecessary `pnpm-lock.yaml` and `package-lock.json` diffs.
- **No automated DNS or GitHub repository settings changes**: DNS records (`A`/`AAAA`/`CNAME` for `pele.run`), GitHub Pages custom domain & Enforce HTTPS settings, and any external HTTP 301 redirect from `keolo.com` to `https://pele.run/` are managed outside this repository.

## Evidence & Codebase Findings

- **[F1] (`astro.config.mjs:9`)**: `site: 'https://keolo.com'` is the single Astro config source of truth for `@astrojs/sitemap` and `Astro.site`.
- **[F2] (`public/CNAME:1`, `.github/workflows/deploy.yml`)**: GitHub Pages deploys `./dist`, which copies `public/CNAME` directly to `dist/CNAME`. No domain is hardcoded in `.github/workflows/deploy.yml`.
- **[F3] (`public/robots.txt:2,53`)**: Hardcodes `keolo.com` in the header comment and `Sitemap: https://keolo.com/sitemap-index.xml`.
- **[F4] (`src/components/SEOHead.astro:15,28,44,54,61,67`)**: Contains 6 hardcoded `'https://keolo.com'` references across `canonicalUrl`, `ogImage`, and JSON-LD (`Article` and `WebSite`).
- **[F5] (`src/pages/llms.txt.ts:5`, `src/pages/llms-full.txt.ts:6`, `src/pages/rss.xml.ts:12`)**: All three endpoints read `context.site` with a fallback of `'https://keolo.com'`.
- **[F6] (`src/lib/__tests__/site-build.test.ts:86,88`)**: Existing build test explicitly asserts `dist/CNAME` is `'keolo.com'` and `dist/robots.txt` contains `'https://keolo.com/sitemap-index.xml'`.
- **[F7] (`src/content/`)**: Codebase-wide search confirmed zero occurrences of `keolo.com` or `pele` inside Markdown/MDX content files (`src/content/posts/`, `src/content/projects/`, `src/content/pages/`).

## Success Metrics & Verification Plan

- **Zero Stale Domain References in Production Build**: Searching `dist/` after `pnpm run build` yields `0` occurrences of `keolo.com` across all HTML, XML, TXT, and CNAME artifacts [F1, F2, F3, F4, F5, F7].
- **Custom Domain & Crawler Compliance**: `dist/CNAME` equals `pele.run` and `dist/robots.txt` declares `Sitemap: https://pele.run/sitemap-index.xml` [F2, F3].
- **100% Canonical & Discovery URL Alignment**: `dist/sitemap-index.xml`, `dist/sitemap-0.xml`, `dist/rss.xml`, `dist/llms.txt`, `dist/llms-full.txt`, and every HTML `<link rel="canonical">`, `og:url`, `og:image`, and JSON-LD URL resolve under `https://pele.run` [F1, F4, F5].
- **Automated Regression Suite & Quality Gate**: `src/lib/__tests__/site-build.test.ts` asserts `pele.run` / `https://pele.run` and zero `keolo.com` occurrences, and `pnpm run build`, `pnpm run check`, `pnpm run lint`, `pnpm run format:check`, and `pnpm run test` all pass with exit code `0` [F6].

## External Deployment Prerequisites & Risks

| Risk / Prerequisite | Mitigation |
| --- | --- |
| **DNS & GitHub Pages TLS provisioning** | Before or immediately upon merging to `main`, configure DNS apex `A`/`AAAA` (or `ALIAS`/`ANAME`) records for `pele.run` pointing to GitHub Pages, set Custom Domain to `pele.run` in GitHub Pages settings, and enable **Enforce HTTPS**. |
| **Inbound links & search equity on `keolo.com`** | Configure an external 301 permanent redirect at the DNS/edge provider (e.g., Cloudflare) from `https://keolo.com/*` to `https://pele.run/$1` to preserve backlinks and SEO rankings. |
| **Trailing-slash consistency** | Keep `site: 'https://pele.run'` (without trailing slash) in `astro.config.mjs` and normalize `siteOrigin` via `.replace(/\/$/, '')` so `new URL(pathname, siteOrigin)` never produces double slashes (`//`). |
