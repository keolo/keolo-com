---
id: "tasks:2026-12-04-recommended-posts-at-the-bottom-of-the-post"
title: "Execution Tasks: Interactive Recommended Posts Carousel"
status: "draft"
tier: "standard"
created: "2026-12-04"
owner: "keolo"
parent: "proposal:2026-12-04-recommended-posts-at-the-bottom-of-the-post"
related:
  - "proposal:2026-12-04-recommended-posts-at-the-bottom-of-the-post"
  - "spec:2026-12-04-recommended-posts-at-the-bottom-of-the-post"
  - "design:2026-12-04-recommended-posts-at-the-bottom-of-the-post"
---

# Execution Tasks: Interactive Recommended Posts Carousel

## Task T1: Implement Content Recommendation Engine & Scoring (`src/lib/content.ts`)

```yaml
status: COMPLETED
blocked_by: []
blocks: [T2, T3, T4]
```

- **Spec Scenarios**: Scenario 1
- **Description**:
  Implement `getRecommendedPosts(currentPost, allPosts, options)` in `src/lib/content.ts`. Compute deterministic recommendation scores based on series affinity (+5), shared tag overlap (+2 per tag), and weight tie-breaking. Ensure self-exclusion, production draft exclusion, and graceful backfilling up to the requested card limit. Author unit tests in `src/lib/__tests__/content.test.ts`.
### Acceptance Criteria
  - [x] `getRecommendedPosts` function is exported from `src/lib/content.ts` with typed `RecommendedPost` interface.
  - [x] Never recommends the active `currentPost`.
  - [x] Prioritizes shared series articles (+5) and shared tag articles (+2 per match).
  - [x] Smoothly backfills candidates when matching articles are fewer than requested limit.
  - [x] Unit tests in `src/lib/__tests__/content.test.ts` pass with 100% assertion coverage.

## Task T2: Author Interactive `PostCarousel.astro` Component

```yaml
status: COMPLETED
blocked_by: [T1]
blocks: [T3, T4]
```

- **Spec Scenarios**: Scenario 2, Scenario 3, Scenario 4, Scenario 5
- **Description**:
  Create `src/components/PostCarousel.astro` utilizing `createSpringCarousel` from `src/lib/carousel-motion.ts`. Include rich post cards displaying title, description, cover image thumbnail, and topic tags. Wire touch/mouse drag handlers, chevron step buttons, counter HUD, and morphing pill indicators. Implement full keyboard navigation (Arrow keys, Home, End), ARIA carousel semantics, `aria-live` announcement region, and native CSS scroll-snap fallback for no-JS environments.
### Acceptance Criteria
  - [x] `src/components/PostCarousel.astro` is created matching Catppuccin theme styling.
  - [x] Touch/mouse swipe gestures drive spring motion physics smoothly via `carousel-motion.ts`.
  - [x] Keyboard arrows (Left, Right) and Home/End control slide navigation.
  - [x] ARIA attributes (`role="region"`, `aria-roledescription="carousel"`, `role="tablist"`, `aria-live`) meet accessibility criteria.
  - [x] Native CSS scroll-snap fallback renders functional cards when JavaScript is disabled or under `prefers-reduced-motion`.

## Task T3: Integrate Carousel into `PostLayout.astro` and Post Route

```yaml
status: COMPLETED
blocked_by: [T1, T2]
blocks: [T4]
```

- **Spec Scenarios**: Scenario 1, Scenario 2
- **Description**:
  Update `src/layouts/PostLayout.astro` and `src/pages/posts/[...slug].astro`. Replace the legacy static 3-column `RelatedPost` grid with `<PostCarousel posts={recommendedPosts} />`. Ensure props and metadata flow cleanly from Astro content collection loader.
### Acceptance Criteria
  - [x] `src/layouts/PostLayout.astro` renders `<PostCarousel />` when recommended posts are present.
  - [x] Legacy static 3-column grid is cleanly replaced.
  - [x] `src/pages/posts/[...slug].astro` calls `getRecommendedPosts` and passes 4–6 recommendations.
  - [x] Mobile viewports display a clean horizontal carousel instead of an elongated vertical stack.

## Task T4: Build Validation, Integration Tests & Gate Verification

```yaml
status: COMPLETED
blocked_by: [T1, T2, T3]
blocks: []
```

- **Spec Scenarios**: Scenario 6
- **Description**:
  Update `src/lib/__tests__/site-build.test.ts` to assert that post detail pages render the recommended posts carousel with valid ARIA semantics and no broken links. Run `pnpm run check` and vitest suite. Execute `alv gate check dor` to verify that all Definition of Ready gates pass.
### Acceptance Criteria
  - [x] `site-build.test.ts` includes assertions verifying the post carousel presence and accessibility landmarks.
  - [x] `pnpm run check` passes with 0 TypeScript/Astro errors.
  - [x] All unit and integration test suites pass.
  - [x] `alv gate check dor alv/changes/2026-12-04-recommended-posts-at-the-bottom-of-the-post` completes with all local checks passing.
