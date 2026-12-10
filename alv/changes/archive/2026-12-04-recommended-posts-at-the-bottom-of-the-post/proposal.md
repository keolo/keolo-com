---
id: "proposal:2026-12-04-recommended-posts-at-the-bottom-of-the-post"
title: "Interactive Recommended Posts Carousel at the Bottom of Post Pages"
status: "completed"
tier: "standard"
created: "2026-12-04"
owner: "keolo"
parent: "none"
related:
  - "spec:2026-12-04-recommended-posts-at-the-bottom-of-the-post"
  - "design:2026-12-04-recommended-posts-at-the-bottom-of-the-post"
  - "tasks:2026-12-04-recommended-posts-at-the-bottom-of-the-post"
archived_at: "2026-12-05"
---

# Proposal: Interactive Recommended Posts Carousel at the Bottom of Post Pages

## Problem Statement

When visitors finish reading an article on `keolo.com`, the bottom of the page offers minimal context and engagement [F1]:

1. **Static 3-Column Grid**: `src/layouts/PostLayout.astro` currently displays related posts in a fixed, static 3-column grid [F1]. On mobile and narrow viewports, this collapses into a tall vertical stack that extends page length without inviting exploration [F5].
2. **Naive Circular Rotation**: In `src/pages/posts/[...slug].astro`, related posts are selected via simple array index offset and circular rotation [F2]. Recommendations ignore shared tags, topical relevance, and series affiliation, often suggesting unrelated articles to readers [F2, F6].
3. **Sparse Card Metadata**: Existing cards render only the title and a two-line truncated description [F1, F3]. Rich post metadata defined in `src/content.config.ts`—including cover art, tags, publication dates, and series indicators—is completely absent [F3, F6].
4. **Disjointed Carousel Experience**: While `keolo.com` has established high-craft, spring-physics interactive carousels for project galleries (`src/components/Carousel.astro`) and testimonials (`src/components/TestimonialCarousel.astro`) backed by `src/lib/carousel-motion.ts`, no equivalent exists for long-form editorial posts [F4].

## Hypothesis & Target Outcomes

Replacing the static 3-column grid with an accessible, spring-driven **Recommended Posts Carousel** (`PostCarousel.astro` / `PostCard.astro`) powered by a relevance-ranked recommendation engine will:

- Deliver an engaging, tactile post-reading experience with fluid drag/swipe navigation, keyboard controls, and responsive peek cards [assumption: providing a tactile, spring-physics horizontal carousel with drag/swipe and keyboard support follows user expectations for content discovery while saving vertical space].
- Increase reader session depth and content discovery by ranking recommendations according to shared tag overlap, series grouping, and weight priority [assumption: relevance scoring based on shared tag overlap and series affinity increases reader engagement and click-through on related articles].
- Elevate editorial aesthetics with rich post cards featuring cover thumbnails, topic tags, and reading estimates [assumption: presenting rich card metadata including tags and cover images establishes high visual polish consistent with the rest of keolo.com].
- Preserve full accessibility and SEO discoverability through semantic HTML, ARIA carousel semantics, live status regions, and graceful CSS scroll-snap fallbacks for JavaScript-disabled environments [assumption: graceful no-JS CSS scroll-snap fallback ensures zero degradation for readers without JavaScript or search engine crawlers].

## Scope Tier & Boundaries

- **Tier**: `standard` (Full Mode — `proposal.md`, `spec.md`, `design.md`, `tasks.md`).
- **In Scope**:
  - Implementation of a tag- and series-aware post recommendation algorithm in `src/lib/content.ts` (e.g. `getRecommendedPosts(currentPost, allPosts, limit)`).
  - Creation of a reusable, accessible `src/components/PostCarousel.astro` component following the site's Catppuccin theme and `carousel-motion.ts` spring physics.
  - Creation or refinement of `src/components/PostCard.astro` or inline post card markup supporting cover thumbnails, tags, and titles.
  - Integration into `src/layouts/PostLayout.astro` and `src/pages/posts/[...slug].astro`, replacing the legacy static grid.
  - Comprehensive keyboard navigation (ArrowLeft/ArrowRight, Home, End), ARIA role semantics (`region`, `roledescription="carousel"`), and `prefers-reduced-motion` compliance.
  - Progressive enhancement: functional horizontal scroll-snap track under `<noscript>` or without client JavaScript.
  - Unit and integration tests in `src/lib/__tests__/content.test.ts` and `src/lib/__tests__/site-build.test.ts`.
- **Out of Scope**:
  - Modifying the `/posts/` main archive index grid.
  - Changes to the project gallery carousel (`Carousel.astro`) or testimonial carousel (`TestimonialCarousel.astro`).
  - External recommendation APIs, client tracking cookies, or dynamic server-side personalized recommendation algorithms.

## Evidence & Citations

- **[F1]** `src/layouts/PostLayout.astro` lines 117–147 renders related posts as a basic `<nav aria-label="More posts">` with a `grid gap-4 sm:grid-cols-3` layout.
- **[F2]** `src/pages/posts/[...slug].astro` computes `relatedPosts` by filtering `navigablePosts`, rotating the array index (`[...navigablePosts.slice(currentNavIndex + 1), ...]`), and slicing 3 items.
- **[F3]** `RelatedPost` interface in `src/layouts/PostLayout.astro` is limited to `{ slug: string; title: string; description?: string }` and renders simple text links with no visual media or tag pills.
- **[F4]** `src/lib/carousel-motion.ts` supplies reusable spring physics (`createSpringCarousel`, `stepSpring`, `circularDistance`, `formatSlideCounter`) proven in `Carousel.astro` and `TestimonialCarousel.astro`.
- **[F5]** In mobile viewports (<640px), the 3-column grid stacks into full-width cards requiring extensive vertical scrolling to reach the footer.
- **[F6]** `src/content.config.ts` declares `tags: z.array(z.string()).default([])`, `cover: coverSchema`, and `series: z.string().optional()` for the `posts` collection.

## Domain Invariants & Constraints

- **Accessibility Invariant**: The carousel must conform to W3C ARIA Carousel Design Patterns, with clear focus management, labeled controls, keyboard navigation, and an `aria-live` status indicator.
- **Progressive Enhancement Invariant**: The component must render all recommended cards in semantic HTML that remains readable, scrollable, and clickable when JavaScript is disabled or fails to load.
- **Theme Invariant**: Visual styling must adhere strictly to the Catppuccin Frappé/Macchiato color tokens (`ctp-mantle`, `ctp-surface0`, `ctp-surface1`, `ctp-lavender`, `ctp-text`, `ctp-subtext0`).
- **No Infinite Self-Reference**: An article must never recommend itself under any condition.

## Success Metrics & Verification Plan

| Metric | Baseline | Target | Verification |
|---|---|---|---|
| Recommendation Relevance | Arbitrary index rotation [F2] | Weighted overlap: shared series (+5) + shared tags (+2) | Vitest recommendation unit tests |
| Card Capacity | Fixed 3 items [F1] | 4–6 responsive cards browseable via carousel | Component rendering tests |
| Mobile Ergonomics | Vertical stack of 3 full-width cards [F5] | Horizontal tactile carousel with touch drag | Viewport inspection and drag touch events |
| Accessibility & Fallbacks | Basic `<nav>` grid | ARIA carousel pattern + `<noscript>` CSS scroll-snap | Axe / Vitest accessibility checks |
| Build & Check Health | Passing | `pnpm run check` and `pnpm run test` pass with 0 errors | CI / local Vitest suite |
