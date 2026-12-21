import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/site';
import BlogIndex from '@/app/components/BlogIndex';
import { BLOG_POSTS, getBlogPostMeta } from '@/lib/blog';

export const metadata: Metadata = pageMetadata({
  title: "Engineering notes | ClickRunClaw",
  description: "Practical writing on enquiry automation, EU data residency, async delivery and the economics of custom AI agents for small businesses.",
  path: "/blog",
});

const blogSchema = {
  '@context': 'https://schema.org',
  '@type': 'Blog',
  name: 'ClickRunClaw engineering notes',
  url: 'https://clickrunclaw.com/blog',
  publisher: { '@id': 'https://clickrunclaw.com/#organization' },
  blogPost: BLOG_POSTS.map((post) => ({
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    url: `https://clickrunclaw.com/blog/${post.slug}`,
    author: { '@type': 'Person', name: post.author.name },
  })),
};

export default function BlogPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogSchema) }}
      />
      <BlogIndex posts={getBlogPostMeta()} />
    </>
  );
}
