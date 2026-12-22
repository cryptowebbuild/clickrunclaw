import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { INDUSTRIES } from '../lib/industries';

test('industry pages: unique slugs, honest copy, USP present', () => {
  const slugs = new Set(INDUSTRIES.map((i) => i.slug));
  assert.equal(slugs.size, INDUSTRIES.length);
  for (const industry of INDUSTRIES) {
    const all = JSON.stringify(industry);
    assert.ok(all.includes('will not leave Europe'), industry.slug);
    assert.ok(all.includes('$499'), industry.slug);
    assert.ok(!/guarantee|100% lead|testimonial/i.test(all), industry.slug);
    assert.ok(industry.faqs.length >= 4, industry.slug);
    assert.ok(industry.description.length <= 200, industry.slug);
  }
});

test('sitemap and llms.txt include tools and industry pages', () => {
  const sitemap = readFileSync('app/sitemap.ts', 'utf8');
  const llms = readFileSync('public/llms.txt', 'utf8');
  for (const path of [
    '/tools/lost-enquiries-calculator',
    '/tools/follow-up-message-generator',
  ]) {
    assert.ok(sitemap.includes(path), `sitemap ${path}`);
    assert.ok(llms.includes(path), `llms ${path}`);
  }
  for (const industry of INDUSTRIES) {
    assert.ok(llms.includes(`/${industry.slug}`), `llms ${industry.slug}`);
  }
});
