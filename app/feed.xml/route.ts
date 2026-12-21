import { BLOG_POSTS } from '@/lib/blog';

export const dynamic = 'force-static';

const siteUrl = 'https://clickrunclaw.com';

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function plainText(markdown: string): string {
  return markdown
    .replace(/```[\s\S]*?```/g, '')
    .replace(/^#{2,4}\s+/gm, '')
    .replace(/\{#[\w-]+\}/g, '')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '$1 ($2)')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/^[-*]\s+/gm, '- ')
    .replace(/^>\s?/gm, '')
    .replace(/^-{3,}$/gm, '')
    .trim();
}

export function GET() {
  const items = [...BLOG_POSTS]
    .sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt))
    .map(
      (post) => `    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${siteUrl}/blog/${post.slug}</link>
      <guid isPermaLink="true">${siteUrl}/blog/${post.slug}</guid>
      <pubDate>${new Date(post.publishedAt).toUTCString()}</pubDate>
      <category>${escapeXml(post.category)}</category>
      <description>${escapeXml(post.excerpt)}</description>
      <dc:creator>${escapeXml(post.author.name)}</dc:creator>
      <content:encoded><![CDATA[${plainText(post.content).replace(/]]>/g, ']] >')}]]></content:encoded>
    </item>`
    )
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:content="http://purl.org/rss/1.0/modules/content/">
  <channel>
    <title>ClickRunClaw engineering notes</title>
    <link>${siteUrl}/blog</link>
    <description>Technical writing on enquiry automation, async delivery and automation economics.</description>
    <language>en-gb</language>
    <lastBuildDate>${new Date(Math.max(...BLOG_POSTS.map((p) => Date.parse(p.updatedAt)))).toUTCString()}</lastBuildDate>
    <image><url>${siteUrl}/icon.png</url><title>ClickRunClaw</title><link>${siteUrl}</link></image>
    <atom:link href="${siteUrl}/feed.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  });
}
