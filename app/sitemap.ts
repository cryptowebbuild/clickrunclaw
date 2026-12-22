import { MetadataRoute } from 'next';
import { BLOG_POSTS } from '@/lib/blog';
import { INDUSTRIES } from '@/lib/industries';

const siteUrl = 'https://clickrunclaw.com';

/**
 * Route-level dates, not `new Date()`. A sitemap that reports every URL as
 * modified today teaches crawlers to ignore the lastmod field entirely.
 */
const STATIC_ROUTES: { path: string; lastModified: string; priority: number; changeFrequency: 'daily' | 'weekly' | 'monthly' | 'yearly' }[] = [
  { path: '', lastModified: '2026-12-21', priority: 1, changeFrequency: 'weekly' },
  { path: '/services', lastModified: '2026-12-20', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/pricing', lastModified: '2026-12-20', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/case-studies', lastModified: '2026-12-20', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/how-it-works', lastModified: '2026-12-20', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/demo', lastModified: '2026-12-20', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/security', lastModified: '2026-12-20', priority: 0.6, changeFrequency: 'monthly' },
  { path: '/privacy', lastModified: '2026-12-20', priority: 0.4, changeFrequency: 'yearly' },
  { path: '/tools', lastModified: '2026-12-22', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/tools/lost-enquiries-calculator', lastModified: '2026-12-22', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/tools/follow-up-message-generator', lastModified: '2026-12-22', priority: 0.9, changeFrequency: 'monthly' },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = STATIC_ROUTES.map((route) => ({
    url: `${siteUrl}${route.path}`,
    lastModified: new Date(route.lastModified),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const blogRoutes = BLOG_POSTS.map((post) => ({
    url: `${siteUrl}/blog/${post.slug}`,
    lastModified: new Date(post.updatedAt),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  const blogIndex = {
    url: `${siteUrl}/blog`,
    lastModified: new Date(
      Math.max(...BLOG_POSTS.map((post) => Date.parse(post.updatedAt)))
    ),
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  };

  const industryRoutes = INDUSTRIES.map((industry) => ({
    url: `${siteUrl}/${industry.slug}`,
    lastModified: new Date('2026-12-22'),
    changeFrequency: 'monthly' as const,
    priority: 0.9,
  }));

  return [...staticRoutes, ...industryRoutes, blogIndex, ...blogRoutes];
}
