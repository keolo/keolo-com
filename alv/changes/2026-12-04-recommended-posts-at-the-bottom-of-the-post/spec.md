---
id: "spec:2026-12-04-recommended-posts-at-the-bottom-of-the-post"
title: "Behavioral Specification: Interactive Recommended Posts Carousel"
status: "draft"
tier: "standard"
created: "2026-12-04"
owner: "keolo"
parent: "proposal:2026-12-04-recommended-posts-at-the-bottom-of-the-post"
related:
  - "proposal:2026-12-04-recommended-posts-at-the-bottom-of-the-post"
  - "design:2026-12-04-recommended-posts-at-the-bottom-of-the-post"
  - "tasks:2026-12-04-recommended-posts-at-the-bottom-of-the-post"
---

# Behavioral Specification: Interactive Recommended Posts Carousel

## Overview

This specification establishes the observable behaviors, recommendation ranking rules, interaction physics, and accessibility standards for the **Recommended Posts Carousel** displayed at the bottom of article pages (`src/layouts/PostLayout.astro` and `src/pages/posts/[...slug].astro`) on `keolo.com`.

The feature replaces the legacy static 3-column text grid with a high-craft, touch-friendly, spring-animated carousel component (`src/components/PostCarousel.astro`). The carousel showcases 4 to 6 content-relevant post cards with rich metadata (thumbnails, topic tags, reading context), powered by a deterministic recommendation engine in `src/lib/content.ts` and motion physics from `src/lib/carousel-motion.ts`.

---

## Requirements & Behavioral Scenarios

### Scenario 1: Relevance-Scored Recommendation Engine
- **Given** an article is being rendered at `/posts/[slug]/`
- **When** `getRecommendedPosts(currentPost, allPosts, { limit: 6 })` is invoked
- **Then** the current article is strictly excluded from the recommendation candidates
- **And** candidate posts are scored deterministically based on content affinity:
  - Highest priority (+5 points per match) for posts belonging to the same series (e.g. EHR series chapters)
  - Medium priority (+2 points per shared tag) for posts sharing tags with the current post
  - Baseline tie-breaker using post `weight` (ascending) and reverse chronological publication date (`pubDate`)
- **And** draft posts are excluded in production builds (`draft: true`)
- **And** if fewer than the desired limit (e.g., 6) have shared tags or series, the algorithm smoothly backfills remaining slots with the highest-ranked published posts to guarantee a full, engaging carousel.

### Scenario 2: Rich Card Presentation & Metadata Rendering
- **Given** a post card inside the recommended carousel
- **When** the card renders in the viewport
- **Then** it presents rich visual and editorial metadata:
  - Post title as a semantic link to `/posts/${slug}/`
  - Post description truncated gracefully (line-clamp-2)
  - Optional cover image thumbnail (if defined in post frontmatter) rendered with responsive sizing and `loading="lazy"`
  - Topic tags rendered as subtle Catppuccin badge pills (`bg-ctp-surface0`, `text-ctp-subtext0`)
- **And** clicking or tapping anywhere on the card navigates directly to the target post route.

### Scenario 3: Fluid Spring-Physics Carousel & Touch/Drag Interaction
- **Given** the `PostCarousel` component is rendered with 2 or more recommended posts
- **When** the visitor interacts with the carousel via mouse drag or mobile touch swipe on the stage
- **Then** the track responds with instantaneous 1:1 displacement tracking the pointer position
- **When** the pointer is released (pointerup / touchend)
- **Then** `carousel-motion.ts` evaluates gesture velocity and displacement threshold:
  - If threshold is exceeded, the carousel advances (`step(1)` or `step(-1)`) to the next/previous card using critically damped spring physics (`stiffness: 280, damping: 28`)
  - Otherwise, it snaps back smoothly to the current card without overshoot
- **And** previous/next floating chevron buttons allow discrete single-card stepping with tactile hover and active states
- **And** a formatted counter (e.g., `01 / 06`) and morphing pill indicators reflect the active slide index in real time.

### Scenario 4: Keyboard Navigation & ARIA Accessibility Compliance
- **Given** a keyboard-only user focuses the carousel region (`tabindex="0"`, `role="region"`, `aria-roledescription="carousel"`, `aria-label="Recommended posts"`)
- **When** the user presses `ArrowRight` or `ArrowDown`
- **Then** the carousel steps to the next recommendation (`step(1)`)
- **When** the user presses `ArrowLeft` or `ArrowUp`
- **Then** the carousel steps to the previous recommendation (`step(-1)`)
- **When** the user presses `Home` or `End`
- **Then** the carousel jumps directly to the first (`goTo(0)`) or last (`goTo(total - 1)`) card
- **And** an `aria-live="polite"` element announces the active card title and index changes to screen readers
- **And** all interactive buttons (`data-carousel-prev`, `data-carousel-next`, dots) have descriptive `aria-label` attributes.

### Scenario 5: Progressive Enhancement & Reduced-Motion Graceful Degradation
- **Given** a visitor with `prefers-reduced-motion: reduce` enabled
- **When** the carousel changes active slides or receives navigation commands
- **Then** spring animations and perspective rotations are bypassed in favor of instant transitions (`translateX` with zero spring latency)
- **Given** a visitor with JavaScript disabled or browsing before hydration completes
- **When** the article page renders
- **Then** all recommended cards render in semantic HTML within a horizontal scroll container (`overflow-x-auto snap-x snap-mandatory flex gap-4`)
- **And** cards remain fully scrollable, readable, and clickable without client-side script execution.

### Scenario 6: Test Suite & Build Verification
- **Given** the updated recommendation engine, layout, and carousel components
- **When** the test suite executes (`pnpm run test` or `vitest`)
- **Then** unit tests in `src/lib/__tests__/content.test.ts` verify:
  - `getRecommendedPosts` never returns the current post
  - Tag overlap and series matching correctly prioritize relevant articles
  - Backfilling provides the requested number of posts
- **And** integration assertions in `src/lib/__tests__/site-build.test.ts` verify:
  - Post detail pages render `<PostCarousel />` or carousel container with valid ARIA attributes
  - Zero hydration console errors or broken links.

---

## Appendix A: Decision Log

| Decision Branch | Context & Problem | Selected Option & Decision | Consequences & Rationale |
| :--- | :--- | :--- | :--- |
| **D1: Branch 1 (Recommendation Algorithm)** | Articles currently use naive circular rotation from an arbitrary index, which recommends unrelated topics (e.g. Go syntax inside an EHR post) and limits cards to 3. | Implement a deterministic content-scoring algorithm in `src/lib/content.ts` evaluating series affinity (+5), shared tag overlap (+2), and weight backfill up to 6 posts. | Generates contextually relevant suggestions that keep readers engaged in topical threads while ensuring zero self-recommendation and resilient fallbacks. |
| **D2: Branch 2 (Carousel Architecture)** | Need a dedicated carousel for article posts. We could either shoehorn posts into `Carousel.astro` (built specifically for image galleries and lightboxes) or write an external dependency. | Author a purpose-built `src/components/PostCarousel.astro` leveraging the existing, battle-tested `src/lib/carousel-motion.ts` spring engine. | Avoids heavy third-party npm dependencies (Swiper, Splide), maintains site visual consistency (Catppuccin tokens), and optimizes specifically for article card layouts without gallery lightbox overhead. |
| **D3: Branch 3 (Responsive Layout Strategy)** | Displaying 6 cards on mobile via a static grid causes excessive vertical scrolling; desktop viewports have ample width for multi-card preview. | Adopt a responsive spring track with peeking card hints: single focused card with peeking margins on mobile (<640px) and multi-card / peeking card flow on desktop (>=640px). | Maximizes readability on mobile without taking up vertical viewport space while giving desktop readers an editorial browsing experience with clear visual cues of additional cards. |
| **D4: Branch 4 (Accessibility & Fallback Strategy)** | Pure JavaScript carousels can leave users with blank or broken sections if JS fails, and carousels often create accessibility traps for screen readers. | Design with progressive enhancement: semantic CSS scroll-snap flex track as the base layout with JavaScript progressive enhancement for spring drag physics, plus strict ARIA attributes and keyboard handlers. | Guarantees 100% crawlability for search engines, instant no-JS usability, full W3C ARIA carousel compliance, and flawless reduced-motion behavior. |
