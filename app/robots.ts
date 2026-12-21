import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/'],
      },
      // AI search / answer-engine crawlers are explicitly welcome:
      // being citable by AI assistants is a core discovery channel.
      {
        userAgent: [
          'GPTBot',
          'OAI-SearchBot',
          'ChatGPT-User',
          'ClaudeBot',
          'Claude-SearchBot',
          'PerplexityBot',
          'Perplexity-User',
          'Google-Extended',
          'Applebot-Extended',
          'CCBot',
          'meta-externalagent',
        ],
        allow: '/',
        disallow: ['/api/'],
      },
    ],
    sitemap: 'https://clickrunclaw.com/sitemap.xml',
    host: 'https://clickrunclaw.com',
  };
}
