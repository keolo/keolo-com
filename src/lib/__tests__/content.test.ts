import { describe, it, expect, vi, beforeEach } from 'vitest';

vi.mock('astro:content', () => {
  return {
    getCollection: vi.fn(),
  };
});

import { getRecommendedPosts, type PostEntry } from '../content';

// Setup import.meta.env.PROD for tests so isVisible acts like production
beforeEach(() => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  (import.meta.env as any).PROD = true;
});

function createMockPost(id: string, data: Partial<PostEntry['data']> = {}): PostEntry {
  return {
    id,
    slug: id,
    collection: 'posts',
    data: {
      title: `Title ${id}`,
      tags: [],
      weight: 100,
      draft: false,
      ...data,
    },
    render: async () => ({
      Content: () => null,
      headings: [],
      remarkPluginFrontmatter: {},
    }),
  } as unknown as PostEntry; // Using unknown cast since render returns are complex
}

describe('getRecommendedPosts', () => {
  it('never recommends the active currentPost', () => {
    const current = createMockPost('post-1');
    const all = [current, createMockPost('post-2'), createMockPost('post-3')];

    const result = getRecommendedPosts(current, all);
    expect(result.some((p) => p.id === current.id)).toBe(false);
    expect(result.length).toBe(2);
  });

  it('excludes production drafts', () => {
    const current = createMockPost('post-1');
    const all = [
      createMockPost('post-2', { draft: true }), // Draft
      createMockPost('post-3', { draft: false }), // Not draft
    ];

    const result = getRecommendedPosts(current, all);
    expect(result.length).toBe(1);
    expect(result[0].id).toBe('post-3');
  });

  it('prioritizes shared series articles (+5) and shared tags (+2 per match)', () => {
    const current = createMockPost('post-1', {
      series: 'my-series',
      tags: ['tag1', 'tag2', 'tag3'],
    });

    const onlyTagMatch = createMockPost('post-2', {
      tags: ['tag1'], // +2
    });

    const multiTagMatch = createMockPost('post-3', {
      tags: ['tag1', 'tag2'], // +4
    });

    const seriesMatch = createMockPost('post-4', {
      series: 'my-series', // +5
    });

    const seriesAndTagMatch = createMockPost('post-5', {
      series: 'my-series',
      tags: ['tag3'], // +7 (5 + 2)
    });

    const all = [onlyTagMatch, multiTagMatch, seriesMatch, seriesAndTagMatch];

    const result = getRecommendedPosts(current, all);

    // Order should be: post-5 (7), post-4 (5), post-3 (4), post-2 (2)
    expect(result[0].id).toBe('post-5');
    expect(result[0].recommendationScore).toBe(7);

    expect(result[1].id).toBe('post-4');
    expect(result[1].recommendationScore).toBe(5);

    expect(result[2].id).toBe('post-3');
    expect(result[2].recommendationScore).toBe(4);

    expect(result[3].id).toBe('post-2');
    expect(result[3].recommendationScore).toBe(2);
  });

  it('smoothly backfills candidates when matching articles are fewer than limit', () => {
    const current = createMockPost('post-1', { tags: ['unique'] });
    const all = [
      createMockPost('post-2', { weight: 10 }), // lowest weight tiebreak
      createMockPost('post-3', { weight: 20 }),
      createMockPost('post-4', { weight: 30 }),
      createMockPost('post-5', { weight: 40 }),
      createMockPost('post-6', { weight: 5 }), // backfilled first due to lowest weight
    ];

    const result = getRecommendedPosts(current, all, { limit: 3 });

    // All have score 0. Tie break goes to lowest weight.
    expect(result.length).toBe(3);
    expect(result[0].id).toBe('post-6'); // weight 5
    expect(result[1].id).toBe('post-2'); // weight 10
    expect(result[2].id).toBe('post-3'); // weight 20
  });

  it('uses slug for tie breaking if weight and score are identical', () => {
    const current = createMockPost('post-1');
    const all = [
      createMockPost('b-post', { weight: 10 }),
      createMockPost('a-post', { weight: 10 }),
      createMockPost('c-post', { weight: 10 }),
    ];

    const result = getRecommendedPosts(current, all);
    expect(result[0].id).toBe('a-post');
    expect(result[1].id).toBe('b-post');
    expect(result[2].id).toBe('c-post');
  });

  it('handles limit default value of 4', () => {
    const current = createMockPost('post-0');
    const all = Array.from({ length: 10 }, (_, i) => createMockPost(`post-${i + 1}`));
    const result = getRecommendedPosts(current, all);
    expect(result.length).toBe(4);
  });

  it('handles posts with undefined tags or series', () => {
    const current = createMockPost('post-1', { series: 'test', tags: ['a'] });
    // This post doesn't define tags/series; shouldn't throw error
    const other = createMockPost('post-2');
    const result = getRecommendedPosts(current, [other]);
    expect(result[0].id).toBe('post-2');
    expect(result[0].recommendationScore).toBe(0);
  });
});
