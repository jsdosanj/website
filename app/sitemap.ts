import type { MetadataRoute } from 'next';
import { essayBySlug, essays } from './writing/essays';
import { site } from '@/data/site';

/**
 * Priorities carry over from the Astro sitemap integration: the home page and
 * the conversion pages lead, the AI policy trails.
 *
 * `lastModified` is a real date, not "now". A sitemap that claims every URL
 * changed at every build teaches search engines to ignore its dates, so pages
 * use site.lastUpdated (bumped when content changes) and essays use their own
 * publish date.
 */
const PRIORITY: Record<string, number> = {
  '/': 1,
  '/work': 0.9,
  '/about': 0.9,
  '/technical-program-manager': 0.9,
  '/ai': 0.9,
  '/products': 0.9,
  '/contact': 0.9,
  '/writing': 0.8,
  '/ai-policy': 0.3,
  '/privacy': 0.3,
};

const routes = [
  '/', '/technical-program-manager', '/ai', '/work', '/about', '/skills', '/products', '/seva',
  '/resume', '/contact', '/writing', '/ai-policy', '/privacy',
  ...essays.map((e) => `/writing/${e.slug}`),
];

/** Pages that carry the author's face, so image search can associate it with the name. */
const WITH_FACE = new Set(['/', '/about']);

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => {
    const slug = route.startsWith('/writing/') ? route.slice('/writing/'.length) : undefined;
    const essay = slug ? essayBySlug(slug) : undefined;
    return {
      url: new URL(route, site.url).href,
      lastModified: new Date(essay?.published ?? site.lastUpdated),
      changeFrequency: essay ? 'yearly' : route === '/' || route === '/writing' ? 'weekly' : 'monthly',
      priority: essay ? 0.7 : PRIORITY[route] ?? 0.6,
      ...(WITH_FACE.has(route) ? { images: [new URL(site.faceImage, site.url).href] } : {}),
    };
  });
}
