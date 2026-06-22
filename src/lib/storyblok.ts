import { useStoryblokApi } from '@storyblok/astro';
import fallbackStories from '../data/storyblok-fallback.json';

/**
 * Content fetching with a local fallback.
 *
 * Pages call these helpers. They try Storyblok first; if Storyblok is
 * unreachable, the token is missing, or it returns nothing, they fall back to
 * `src/data/storyblok-fallback.json` — a snapshot written by
 * `scripts/migrate-to-storyblok.mjs`. So the site always builds, even if
 * Storyblok is down or removed.
 *
 * `version`: 'draft' in dev (shows unpublished edits + powers the Visual
 * Editor); 'published' in production builds.
 */
const version: 'draft' | 'published' = import.meta.env.DEV ? 'draft' : 'published';
const fallback = fallbackStories as Array<{ name: string; slug: string; full_slug: string; content: any }>;

/** Fetch every story under a folder slug, e.g. "blog/", "docs/", "careers/". */
export async function getStories(startsWith: string) {
  try {
    const api = useStoryblokApi();
    const { data } = await api.get('cdn/stories', {
      version,
      starts_with: startsWith,
      per_page: 100,
    });
    const stories = (data.stories || []).filter((s: any) => !s.is_folder && s.content?.component);
    if (stories.length) return stories;
    throw new Error('no stories from Storyblok');
  } catch {
    return fallback.filter((s) => s.full_slug.startsWith(startsWith));
  }
}

/** Fetch a single story by full slug, e.g. "blog/why-our-ai". */
export async function getStory(slug: string) {
  try {
    const api = useStoryblokApi();
    const { data } = await api.get(`cdn/stories/${slug}`, { version });
    if (data.story) return data.story;
    throw new Error('no story from Storyblok');
  } catch {
    return fallback.find((s) => s.full_slug === slug) || null;
  }
}
