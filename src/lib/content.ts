import { getCollection, type CollectionEntry } from 'astro:content';

export function isVisible(entry: { data: { draft?: boolean } }): boolean {
  if (import.meta.env.PROD) {
    return !entry.data.draft;
  }
  return true;
}

export type PostEntry = CollectionEntry<'posts'> & { slug: string };
export type ProjectEntry = CollectionEntry<'projects'> & { slug: string };

export async function getPublishedPosts(includeDraftsInDev = true): Promise<PostEntry[]> {
  const posts = await getCollection('posts', (entry) => {
    if (includeDraftsInDev) {
      return isVisible(entry);
    }
    return !entry.data.draft;
  });
  return posts
    .map((post) => ({ ...post, slug: post.id }))
    .sort((a, b) => a.data.weight - b.data.weight || a.slug.localeCompare(b.slug));
}

export async function getPublishedProjects(includeDraftsInDev = true): Promise<ProjectEntry[]> {
  const projects = await getCollection('projects', (entry) => {
    if (includeDraftsInDev) {
      return isVisible(entry);
    }
    return !entry.data.draft;
  });
  return projects
    .map((project) => ({ ...project, slug: project.id }))
    .sort((a, b) => a.data.weight - b.data.weight || a.slug.localeCompare(b.slug));
}

export function isEhrSeriesPost(slug: string): boolean {
  return slug === 'how-to-build-an-ehr' || slug.startsWith('how-to-build-an-ehr/');
}

export interface RecommendedPostOptions {
  limit?: number;
}

export type RecommendedPost = PostEntry & {
  recommendationScore: number;
};

export function getRecommendedPosts(
  currentPost: PostEntry,
  allPosts: PostEntry[],
  options: RecommendedPostOptions = {}
): RecommendedPost[] {
  const limit = options.limit ?? 4;
  const currentTags = new Set(currentPost.data.tags || []);
  const currentSeries = currentPost.data.series;

  const candidates: RecommendedPost[] = [];

  for (const post of allPosts) {
    if (post.id === currentPost.id) continue;
    if (!isVisible(post)) continue;

    let score = 0;
    if (currentSeries && post.data.series === currentSeries) {
      score += 5;
    }

    const postTags = post.data.tags || [];
    for (const tag of postTags) {
      if (currentTags.has(tag)) {
        score += 2;
      }
    }

    candidates.push({ ...post, recommendationScore: score });
  }

  candidates.sort((a, b) => {
    if (b.recommendationScore !== a.recommendationScore) {
      return b.recommendationScore - a.recommendationScore; // Descending
    }
    if (a.data.weight !== b.data.weight) {
      return a.data.weight - b.data.weight; // Ascending
    }
    return a.slug.localeCompare(b.slug); // Ascending
  });

  return candidates.slice(0, limit);
}
