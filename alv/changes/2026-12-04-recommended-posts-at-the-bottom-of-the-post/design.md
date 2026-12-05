---
id: "design:2026-12-04-recommended-posts-at-the-bottom-of-the-post"
title: "Technical Design: Interactive Recommended Posts Carousel"
status: "draft"
tier: "standard"
created: "2026-12-04"
owner: "keolo"
parent: "proposal:2026-12-04-recommended-posts-at-the-bottom-of-the-post"
related:
  - "proposal:2026-12-04-recommended-posts-at-the-bottom-of-the-post"
  - "spec:2026-12-04-recommended-posts-at-the-bottom-of-the-post"
  - "tasks:2026-12-04-recommended-posts-at-the-bottom-of-the-post"
---

# Technical Design: Interactive Recommended Posts Carousel

## Architecture Overview

The recommended posts feature introduces an end-to-end recommendation and presentation pipeline: from build-time content similarity scoring in `src/lib/content.ts` to interactive spring-driven rendering via `src/components/PostCarousel.astro` embedded in `src/layouts/PostLayout.astro`.

```mermaid
flowchart TD
    subgraph BUILD["Build-Time Content Ingestion"]
        CONTENT["Astro Content Collection\n(src/content/posts/*.md)"]
        ENGINE["Recommendation Engine\n(src/lib/content.ts: getRecommendedPosts)"]
        SCORE["Scoring Pipeline\n• Exclude current post\n• Series match (+5 pts)\n• Shared tag match (+2 pts/tag)\n• Priority backfill (weight & date)"]
    end

    subgraph PAGE["Page & Layout Layer"]
        SLUG["src/pages/posts/[...slug].astro"]
        LAYOUT["src/layouts/PostLayout.astro"]
    end

    subgraph COMPONENT["Interactive UI Component"]
        CAROUSEL["src/components/PostCarousel.astro"]
        MOTION["src/lib/carousel-motion.ts\n• createSpringCarousel\n• circularDistance\n• formatSlideCounter"]
        STAGE["Draggable Stage & Peeking Cards"]
        FALLBACK["Progressive Fallback\n(CSS Scroll-Snap flex track)"]
    end

    CONTENT --> ENGINE
    ENGINE --> SCORE
    SCORE --> SLUG
    SLUG --> LAYOUT
    LAYOUT --> CAROUSEL
    CAROUSEL --> MOTION
    CAROUSEL --> STAGE
    CAROUSEL --> FALLBACK
```

---

## 1. Recommendation Engine (`src/lib/content.ts`)

### Data Model

```typescript
export interface RecommendedPost {
  slug: string;
  title: string;
  description?: string;
  tags: string[];
  cover?: {
    image: string;
    alt?: string;
  };
  pubDate?: Date;
  series?: string;
}
```

### Recommendation Algorithm

```typescript
export function getRecommendedPosts(
  currentPost: PostEntry,
  allPosts: PostEntry[],
  options: { limit?: number; includeDrafts?: boolean } = {}
): RecommendedPost[] {
  const limit = options.limit ?? 6;
  const includeDrafts = options.includeDrafts ?? !import.meta.env.PROD;

  const currentTags = new Set((currentPost.data.tags || []).map((t) => t.toLowerCase()));
  const currentSeries = currentPost.data.series || (isEhrSeriesPost(currentPost.slug) ? 'ehr' : undefined);

  // Filter out self and unapproved drafts
  const candidates = allPosts.filter((post) => {
    if (post.slug === currentPost.slug) return false;
    if (!includeDrafts && post.data.draft) return false;
    // Hide series draft placeholders
    if (post.data.title.includes('🚧')) return false;
    return true;
  });

  // Calculate score for each candidate
  const scored = candidates.map((post) => {
    let score = 0;
    const postSeries = post.data.series || (isEhrSeriesPost(post.slug) ? 'ehr' : undefined);

    // Series affinity (+5)
    if (currentSeries && postSeries && currentSeries === postSeries) {
      score += 5;
    }

    // Shared tags (+2 each)
    const postTags = post.data.tags || [];
    for (const tag of postTags) {
      if (currentTags.has(tag.toLowerCase())) {
        score += 2;
      }
    }

    return { post, score };
  });

  // Sort by score DESC, then weight ASC, then title ASC
  scored.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    if (a.post.data.weight !== b.post.data.weight) return a.post.data.weight - b.post.data.weight;
    return a.post.data.title.localeCompare(b.post.data.title);
  });

  return scored.slice(0, limit).map(({ post }) => ({
    slug: post.slug,
    title: post.data.title,
    description: post.data.description,
    tags: post.data.tags || [],
    cover: post.data.cover,
    pubDate: post.data.pubDate,
    series: post.data.series,
  }));
}
```

---

## 2. Component Design (`src/components/PostCarousel.astro`)

### Component Structure

```astro
---
import type { RecommendedPost } from '../lib/content';

export interface Props {
  posts: RecommendedPost[];
  title?: string;
  id?: string;
}

const { posts = [], title = 'Recommended Reading', id = 'post-carousel' } = Astro.props;
const totalPadded = String(posts.length).padStart(2, '0');
---
```

### Visual Architecture & DOM Elements

1. **Header Bar**:
   - Title (`text-lg font-semibold text-ctp-text`)
   - "All posts →" link (`/posts/`)
   - Controls HUD: Previous / Next tactile icon buttons, Slide counter (`01 / 06`)
2. **Interactive Stage (`[data-post-carousel-stage]`)**:
   - Container with `overflow-x-auto relative flex gap-4 scroll-smooth snap-x snap-mandatory`
   - Responsive layout: exactly two columns on desktop (`calc(50% - 0.5rem)`), one column on mobile (`100%`)
   - Each slide contains a rich clickable card (`<a href="/posts/${slug}/">`):
     - Aspect-ratio thumbnail container
     - Tag pill badges (`text-[10px] bg-ctp-surface1/50 text-ctp-subtext1`)
     - Title (`text-lg font-bold group-hover:text-ctp-lavender`)
     - Excerpt / description (`line-clamp-3 text-sm text-ctp-subtext0`)
3. **Indicators Bar**:
   - Morphing pill indicators (`[data-post-dot]`) representing active index on mobile
   - Live region (`[data-post-live]`, `aria-live="polite"`, `class="sr-only"`)

---

## 3. Horizontal Scroll, Swipe & Button Navigation

Utilizes a CSS scroll-snap flex track enhanced with mouse drag and discrete button stepping:

- **Two-Column Desktop / One-Column Mobile Flow**:
  - Desktop viewports (`sm:` >= 640px) fit exactly 2 columns side by side (`flex: 0 0 calc(50% - 0.5rem)` with `gap-4`).
  - Mobile viewports (< 640px) fit 1 column (`flex: 0 0 100%`).
- **Full Clickability**:
  - Any visible card in the carousel has active pointer events and is directly clickable to navigate to `/posts/${slug}/`.
- **Swipe & Drag Interactions**:
  - Mobile touch screens and laptop trackpads scroll natively with hardware acceleration and momentum via `overflow-x: auto; scroll-snap-type: x mandatory`.
  - Desktop mouse users can click-and-drag horizontally to swipe between cards.
  - Drag displacement is distinguished from clicks (>6px) so that dragging smoothly scrolls without triggering link navigation, while clicking opens the post immediately.
- **Chevron Buttons & Keyboard**:
  - Previous / Next buttons smoothly step to the previous/next slide with wrap-around support.
  - ArrowLeft / ArrowRight step cards; Home / End jump to start and end.

---

## 4. Accessibility & Progressive Enhancement

- **W3C ARIA Semantics**:
  - Container has `role="region"`, `aria-roledescription="carousel"`, `aria-label="Recommended posts"`, and `tabindex="0"`
  - Slides have `role="group"`, `aria-roledescription="slide"`, `aria-label="${index + 1} of ${total}"`
  - Dots have `role="tab"` inside `role="tablist"`
- **Keyboard Navigation**:
  - `ArrowLeft` / `ArrowRight`: Step previous / next
  - `Home` / `End`: Jump to first / last slide
- **No-JS Baseline (Progressive Enhancement)**:
  - Without JS, the stage functions as a native CSS horizontal scroll container:
    ```css
    @media (scripting: none) {
      [data-post-carousel-stage] {
        overflow-x: auto;
        scroll-snap-type: x mandatory;
        display: flex;
        gap: 1rem;
      }
      [data-post-carousel-slide] {
        scroll-snap-align: start;
        flex: 0 0 280px;
        position: relative !important;
        opacity: 1 !important;
        transform: none !important;
      }
      [data-carousel-controls] {
        display: none;
      }
    }
    ```
- **Reduced Motion**:
  - When `prefers-reduced-motion: reduce` matches, spring transitions are replaced by instant state updates, with zero rotational or scale transforms.

---

## 5. Layout & Page Integration

- **`src/layouts/PostLayout.astro`**:
  - Update `Props` to accept `recommendedPosts?: RecommendedPost[]`
  - Replace legacy `<nav aria-label="More posts">` grid with `<PostCarousel posts={recommendedPosts} />`
- **`src/pages/posts/[...slug].astro`**:
  - Import `getRecommendedPosts` from `../../lib/content`
  - Replace manual array rotation logic with:
    ```typescript
    const recommendedPosts = getRecommendedPosts(post, allPosts, { limit: 6 });
    ```
  - Pass `recommendedPosts` into `<PostLayout>`
