import test, { describe } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { BLOG_POSTS } from '../lib/blog';

// Quality gate for every blog post, including future daily posts:
// the article renderer supports ##/###/#### headings with {#id}, **bold**,
// *italic*, `code`, [text](url), - / 1. lists, > quotes, | tables |,
// ``` code blocks and --- rules. Anything outside that set would show up
// on the page as raw markdown characters, so it fails here first.
describe('Blog content quality gate', () => {
  for (const post of BLOG_POSTS) {
    test(`${post.slug}: no raw-markdown artifacts`, () => {
      const content = post.content;

      // Balanced ** bold markers (outside code fences)
      const prose = content.replace(/```[\s\S]*?```/g, '');
      const boldMarkers = prose.match(/\*\*/g) ?? [];
      assert.equal(boldMarkers.length % 2, 0, 'unbalanced ** bold markers');

      // No raw HTML tags in prose (entities like &bull; are handled)
      assert.doesNotMatch(prose, /<\/?[a-zA-Z][^>]*>/, 'raw HTML tag in content');

      // No markdown images (renderer has no image support yet)
      assert.doesNotMatch(prose, /!\[/, 'markdown image not supported by renderer');

      // Heading ids must be valid anchors (no spaces)
      for (const match of prose.matchAll(/^#{2,4}\s+.+?\{#([^}]+)\}$/gm)) {
        assert.match(match[1], /^[\w-]+$/, `invalid heading id "${match[1]}"`);
      }

      // Every table-of-contents entry points at a real heading id
      for (const item of post.tableOfContents) {
        assert.ok(
          content.includes(`{#${item.id}}`),
          `TOC id "${item.id}" has no matching heading`
        );
      }

      // Internal links must target known routes or existing blog posts
      const knownRoutes = new Set([
        '/', '/blog', '/pricing', '/demo', '/services', '/how-it-works',
        '/case-studies', '/security', '/privacy',
      ]);
      for (const match of prose.matchAll(/\[[^\]]+\]\(([^)\s]+)\)/g)) {
        const href = match[1];
        if (href.startsWith('mailto:') || href.startsWith('https://')) continue;
        const path = href.split('#')[0] || '/';
        const isBlogPost = BLOG_POSTS.some((p) => `/blog/${p.slug}` === path);
        assert.ok(
          knownRoutes.has(path) || isBlogPost,
          `link to unknown route "${href}"`
        );
      }
    });
  }
});

describe('AI visibility gate', () => {
  test('llms.txt lists every blog post and the core facts', () => {
    const llms = readFileSync(new URL('../public/llms.txt', import.meta.url), 'utf8');
    for (const post of BLOG_POSTS) {
      assert.ok(llms.includes(`/blog/${post.slug}`), `llms.txt missing ${post.slug}`);
    }
    assert.ok(llms.includes('Shagar Ahmed'), 'llms.txt missing founder');
    assert.ok(
      llms.includes("Your users' data will not leave Europe"),
      'llms.txt missing Europe-data USP'
    );
    assert.ok(llms.includes('$499'), 'llms.txt missing pilot price');
  });
});
