import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import {
  Clock,
  ArrowLeft,
  ArrowRight,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  Calendar,
  ChevronRight,
  TrendingUp,
  Cpu,
} from 'lucide-react';

import StaticHeader from '@/app/components/StaticHeader';
import Footer from '@/app/components/Footer';
import { BLOG_POSTS, getBlogPostBySlug, getRelatedBlogPosts } from '@/lib/blog';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    return {
      title: 'Article Not Found | ClickRunClaw',
      description: 'The requested engineering research article was not found.',
    };
  }

  const articleUrl = `https://clickrunclaw.com/blog/${post.slug}`;

  // Long editorial headlines lose the brand suffix rather than being cut mid-phrase.
  const metaTitle = post.title.length > 52 ? post.title : `${post.title} | ClickRunClaw`;
  const metaDescription =
    post.excerpt.length > 158
      ? `${post.excerpt.slice(0, 155).replace(/\s+\S*$/, '')}…`
      : post.excerpt;

  return {
    title: metaTitle,
    description: metaDescription,
    keywords: post.keywords,
    authors: [{ name: post.author.name }],
    alternates: {
      canonical: articleUrl,
      types: { 'application/rss+xml': '/feed.xml' },
    },
    openGraph: {
      title: post.title,
      description: metaDescription,
      url: articleUrl,
      type: 'article',
      siteName: 'ClickRunClaw',
      locale: 'en_GB',
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      authors: [post.author.name],
      tags: post.keywords,
      images: [
        {
          url: 'https://clickrunclaw.com/og.png',
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: metaDescription,
      images: ['https://clickrunclaw.com/og.png'],
    },
  };
}

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export const dynamicParams = false;

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = getRelatedBlogPosts(post.slug, 2);


  const articleUrl = `https://clickrunclaw.com/blog/${post.slug}`;

// Inline markdown: **bold**, *italic*, `code`, [text](url), &bull; / &middot;
  const renderInline = (text: string, keyPrefix: string): React.ReactNode[] => {
    const pattern =
      /(\*\*[^*]+\*\*|\*[^*\n]+\*|`[^`]+`|\[[^\]]+\]\([^)\s]+\)|&bull;|&middot;|&amp;|&rarr;)/g;
    const parts = text.split(pattern).filter((part) => part !== '');
    return parts.map((part, idx) => {
      const key = `${keyPrefix}-${idx}`;
      if (part.startsWith('**') && part.endsWith('**')) {
        return (
          <strong key={key} className="font-bold text-white">
            {renderInline(part.slice(2, -2), key)}
          </strong>
        );
      }
      if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
        return (
          <em key={key} className="italic text-zinc-100">
            {renderInline(part.slice(1, -1), key)}
          </em>
        );
      }
      if (part.startsWith('`') && part.endsWith('`')) {
        return (
          <code
            key={key}
            className="rounded-md bg-white/10 px-1.5 py-0.5 font-mono text-[0.85em] text-[#ffb3b5] break-words"
          >
            {part.slice(1, -1)}
          </code>
        );
      }
      const linkMatch = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
      if (linkMatch) {
        const href = linkMatch[2];
        const isExternal = /^https?:\/\//.test(href);
        return (
          <Link
            key={key}
            href={href}
            {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            className="font-semibold text-[#ff8589] underline decoration-[#FF5A5F]/50 decoration-2 underline-offset-4 hover:text-white hover:decoration-white break-words"
          >
            {renderInline(linkMatch[1], key)}
          </Link>
        );
      }
      if (part === '&bull;' || part === '&middot;') return <span key={key}> · </span>;
      if (part === '&amp;') return <span key={key}>&amp;</span>;
      if (part === '&rarr;') return <span key={key}>→</span>;
      return <React.Fragment key={key}>{part}</React.Fragment>;
    });
  };

  // Block renderer: headings, paragraphs, lists, quotes, tables, code, rules.
  const renderContent = (content: string) => {
    const rawLines = content.trim().split('\n');
    const elements: React.ReactNode[] = [];
    let i = 0;

    while (i < rawLines.length) {
      const line = rawLines[i].trim();

      if (!line) {
        i++;
        continue;
      }

      // Horizontal rule (--- in markdown, never show the dashes)
      if (/^(-{3,}|\*{3,}|_{3,})$/.test(line)) {
        elements.push(
          <hr key={`hr-${i}`} className="my-10 border-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
        );
        i++;
        continue;
      }

      // Heading 2 / 3 / 4
      const headingMatch = line.match(/^(#{2,4})\s+(.+?)(?:\s+\{#([\w-]+)\})?$/);
      if (headingMatch) {
        const level = headingMatch[1].length;
        const headingText = headingMatch[2];
        const headingId = headingMatch[3];
        if (level === 2) {
          elements.push(
            <h2
              key={`h2-${i}`}
              id={headingId}
              className="text-[1.6rem] leading-snug sm:text-3xl font-black font-space text-white mt-14 mb-5 first:mt-0 scroll-mt-28 tracking-tight break-words"
            >
              {renderInline(headingText, `h2-${i}`)}
            </h2>
          );
        } else if (level === 3) {
          elements.push(
            <h3
              key={`h3-${i}`}
              id={headingId}
              className="text-xl sm:text-2xl font-bold font-space text-white mt-10 mb-4 scroll-mt-28 tracking-tight leading-snug break-words"
            >
              {renderInline(headingText, `h3-${i}`)}
            </h3>
          );
        } else {
          elements.push(
            <h4
              key={`h4-${i}`}
              id={headingId}
              className="text-lg font-bold font-space text-white mt-8 mb-3 scroll-mt-28 leading-snug break-words"
            >
              {renderInline(headingText, `h4-${i}`)}
            </h4>
          );
        }
        i++;
        continue;
      }

      // Blockquote: group consecutive > lines into one quote
      if (line.startsWith('>')) {
        const quoteLines: string[] = [];
        while (i < rawLines.length && rawLines[i].trim().startsWith('>')) {
          quoteLines.push(rawLines[i].trim().replace(/^>\s?/, ''));
          i++;
        }
        elements.push(
          <blockquote
            key={`quote-${i}`}
            className="my-7 rounded-2xl bg-[#FF5A5F]/10 border-l-4 border-[#FF5A5F] px-5 py-4 sm:px-6 text-[1.05rem] leading-[1.75] text-zinc-100"
          >
            {quoteLines.map((ql, qIdx) => (
              <p key={qIdx} className={qIdx > 0 ? 'mt-2' : undefined}>
                {renderInline(ql, `quote-${i}-${qIdx}`)}
              </p>
            ))}
          </blockquote>
        );
        continue;
      }

      // Code / diagram block
      if (line.startsWith('```')) {
        i++;
        const codeLines: string[] = [];
        while (i < rawLines.length && !rawLines[i].trim().startsWith('```')) {
          codeLines.push(rawLines[i].replace(/\s+$/, ''));
          i++;
        }
        if (i < rawLines.length) i++;
        elements.push(
          <pre
            key={`code-${i}`}
            className="my-7 max-w-full overflow-x-auto rounded-2xl bg-black/60 border border-white/10 p-4 sm:p-5 text-[13px] leading-relaxed font-mono text-zinc-200"
          >
            <code>{codeLines.join('\n')}</code>
          </pre>
        );
        continue;
      }

      // Markdown table: scrolls sideways inside its own box on phones
      if (line.startsWith('|')) {
        const tableLines: string[] = [];
        while (i < rawLines.length && rawLines[i].trim().startsWith('|')) {
          tableLines.push(rawLines[i].trim());
          i++;
        }
        if (tableLines.length >= 2) {
          const parseRow = (r: string) =>
            r.replace(/^\||\|$/g, '').split('|').map((cell) => cell.trim());
          const headerCells = parseRow(tableLines[0]);
          const bodyRows = tableLines
            .slice(1)
            .filter((r) => !/^\|?[\s:|-]+\|?$/.test(r))
            .map(parseRow);
          elements.push(
            <div
              key={`table-${i}`}
              className="my-8 -mx-1 overflow-x-auto rounded-2xl border border-white/10"
              role="region"
              aria-label="Table, scroll sideways to see all columns"
              tabIndex={0}
            >
              <table className="w-full min-w-[560px] border-collapse bg-black/30 text-left text-[15px] leading-relaxed">
                <thead>
                  <tr className="border-b border-white/10 bg-white/[0.04]">
                    {headerCells.map((h, hIdx) => (
                      <th key={hIdx} scope="col" className="px-4 py-3.5 font-bold text-white align-top">
                        {renderInline(h, `th-${i}-${hIdx}`)}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {bodyRows.map((row, rIdx) => (
                    <tr key={rIdx} className="hover:bg-white/[0.02]">
                      {row.map((cell, cIdx) => (
                        <td key={cIdx} className="px-4 py-3.5 text-zinc-200 align-top">
                          {renderInline(cell, `td-${i}-${rIdx}-${cIdx}`)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        }
        continue;
      }

      // Lists: one list per run, ordered when numbered
      if (/^[-*]\s+/.test(line) || /^\d+\.\s+/.test(line)) {
        const ordered = /^\d+\.\s+/.test(line);
        const items: string[] = [];
        while (i < rawLines.length) {
          const itemLine = rawLines[i].trim();
          if (ordered && /^\d+\.\s+/.test(itemLine)) {
            items.push(itemLine.replace(/^\d+\.\s+/, ''));
          } else if (!ordered && /^[-*]\s+/.test(itemLine)) {
            items.push(itemLine.replace(/^[-*]\s+/, ''));
          } else {
            break;
          }
          i++;
        }
        const listItems = items.map((item, itemIdx) => (
          <li key={itemIdx} className="flex items-start gap-3 text-[1.0625rem] sm:text-lg leading-[1.75] text-zinc-200">
            {ordered ? (
              <span
                aria-hidden="true"
                className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FF5A5F]/15 text-[13px] font-bold text-[#ff8589]"
              >
                {itemIdx + 1}
              </span>
            ) : (
              <CheckCircle2 aria-hidden="true" className="mt-1.5 h-5 w-5 shrink-0 text-[#FF5A5F]" />
            )}
            <span className="min-w-0 break-words">{renderInline(item, `li-${i}-${itemIdx}`)}</span>
          </li>
        ));
        elements.push(
          ordered ? (
            <ol key={`list-${i}`} className="my-6 space-y-3.5">
              {listItems}
            </ol>
          ) : (
            <ul key={`list-${i}`} className="my-6 space-y-3.5">
              {listItems}
            </ul>
          )
        );
        continue;
      }

      // Paragraph: join wrapped lines until a blank line or block start
      const paraLines = [line];
      i++;
      while (i < rawLines.length) {
        const next = rawLines[i].trim();
        if (
          !next ||
          /^(#{2,4}\s|>|```|\||[-*]\s|\d+\.\s|-{3,}$)/.test(next)
        ) {
          break;
        }
        paraLines.push(next);
        i++;
      }
      elements.push(
        <p
          key={`p-${i}`}
          className="my-5 text-[1.0625rem] sm:text-lg leading-[1.8] text-zinc-200 break-words"
        >
          {renderInline(paraLines.join(' '), `p-${i}`)}
        </p>
      );
    }

    return elements;
  };

  return (
    <div className="min-h-screen bg-[#090A0F] text-zinc-100 selection:bg-[#FF5A5F]/30 selection:text-white font-sans relative overflow-x-hidden">
      {/* Background Dots */}
      <div className="fixed inset-0 z-0 pointer-events-none opacity-25">
        <div className="absolute inset-0 bg-grid-dots [mask-image:radial-gradient(ellipse_at_center,white,transparent_75%)]" />
      </div>

      <StaticHeader />

      {/* JSON-LD Structured Data for BlogPosting and Breadcrumb */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              '@context': 'https://schema.org',
              '@type': 'BlogPosting',
              headline: post.title,
              description: post.excerpt,
              image: 'https://clickrunclaw.com/og.png',
              datePublished: post.publishedAt,
              dateModified: post.updatedAt,
              author: {
                '@type': 'Person',
                name: post.author.name,
                jobTitle: post.author.role,
                url: 'https://clickrunclaw.com',
              },
              publisher: {
                '@type': 'Organization',
                name: 'ClickRunClaw',
                logo: {
                  '@type': 'ImageObject',
                  url: 'https://clickrunclaw.com/icon.png',
                },
              },
              mainEntityOfPage: {
                '@type': 'WebPage',
                '@id': articleUrl,
              },
              keywords: post.keywords.join(', '),
              inLanguage: 'en',
              isAccessibleForFree: true,
            },
            {
              '@context': 'https://schema.org',
              '@type': 'BreadcrumbList',
              itemListElement: [
                {
                  '@type': 'ListItem',
                  position: 1,
                  name: 'Home',
                  item: 'https://clickrunclaw.com',
                },
                {
                  '@type': 'ListItem',
                  position: 2,
                  name: 'Blog & Research',
                  item: 'https://clickrunclaw.com/blog',
                },
                {
                  '@type': 'ListItem',
                  position: 3,
                  name: post.title,
                  item: articleUrl,
                },
              ],
            },
          ]),
        }}
      />

      <main id="main" className="relative z-10 pt-10 sm:pt-16 pb-20 sm:pb-24">
        {/* ============================================================ */}
        {/* ARTICLE HEADER & BREADCRUMBS                                */}
        {/* ============================================================ */}
        <div className="max-w-5xl mx-auto px-4 sm:px-6 mb-10 sm:mb-12">
          {/* Breadcrumbs */}
          <nav aria-label="Breadcrumbs" className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] font-mono text-zinc-400 mb-7">
            <Link href="/" className="inline-flex min-h-11 items-center hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link href="/blog" className="inline-flex min-h-11 items-center hover:text-white transition-colors">
              Blog &amp; Research
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-[#ff8589] break-words">{post.category}</span>
          </nav>

          {/* Category & Meta */}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[13px] font-mono text-zinc-300 mb-5">
            <span className="px-3 py-1 rounded-full bg-[#FF5A5F]/10 border border-[#FF5A5F]/20 text-[#FF5A5F] font-bold">
              {post.category}
            </span>
            <span>&bull;</span>
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-zinc-400" />
              {new Date(post.publishedAt).toLocaleDateString('en-US', {
                month: 'long',
                day: 'numeric',
                year: 'numeric',
              })}
            </span>
            <span>&bull;</span>
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-zinc-400" />
              {post.readTime}
            </span>
          </div>

          {/* Title */}
          <h1 className="text-[2rem] sm:text-5xl md:text-6xl font-black font-space text-white tracking-tight leading-[1.18] mb-5 break-words">
            {post.title}
          </h1>

          {/* Subtitle / Excerpt */}
          <p className="text-lg sm:text-xl text-zinc-300 leading-[1.7] font-normal mb-8">
            {post.excerpt}
          </p>

          {/* Author Card */}
          <div className="flex flex-col items-start justify-between py-6 border-y border-white/10 gap-5 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full border border-white/10 overflow-hidden bg-[#090A0F] flex items-center justify-center shrink-0">
                <Image
                  src={post.author.avatar}
                  alt=""
                  width={48}
                  height={48}
                  className="object-contain"
                />
              </div>
              <div>
                <div className="text-sm font-bold font-space text-white">
                  {post.author.name}
                </div>
                <div className="text-sm text-zinc-300 leading-relaxed">{post.author.role}</div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Link
                href="/#contact"
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#D9363E] hover:bg-[#C22E35] text-white font-bold text-[13px] uppercase tracking-wider transition-all shadow-md shadow-[#FF5A5F]/20 sm:w-auto"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Deploy This Architecture</span>
              </Link>
            </div>
          </div>
        </div>

        {/* ============================================================ */}
        {/* MAIN ARTICLE BODY & SIDEBAR                                 */}
        {/* ============================================================ */}

        {/* Mobile table of contents */}
        <div className="max-w-5xl mx-auto px-4 sm:px-6 mb-6 lg:hidden">
          <details className="rounded-2xl border border-white/10 bg-[#111318]">
            <summary className="flex min-h-12 cursor-pointer items-center px-5 py-3 text-sm font-bold uppercase tracking-wider text-zinc-200">
              Table of Contents
            </summary>
            <nav aria-label="Table of contents" className="space-y-1 px-3 pb-4">
              {post.tableOfContents.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="flex min-h-11 items-center rounded-xl px-3 text-[15px] leading-relaxed text-zinc-300 hover:bg-white/5 hover:text-white"
                >
                  {item.title}
                </a>
              ))}
            </nav>
          </details>
        </div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Article Content (8 Cols) */}
          <article className="min-w-0 lg:col-span-8 bg-[#111318]/60 border border-white/10 rounded-3xl px-5 py-7 sm:p-10 shadow-2xl backdrop-blur-xl">
            {renderContent(post.content)}

            {/* Mid-Article Conversion Box */}
            <div className="my-10 p-5 sm:p-8 rounded-2xl bg-gradient-to-b from-[#141824] to-[#0D1117] border border-[#FF5A5F]/40 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF5A5F]/10 border border-[#FF5A5F]/20 text-[#FF5A5F] text-xs font-mono font-bold uppercase tracking-wider">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>7-Day Pilot Delivery</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-black font-space text-white">
                Want a workflow like this built for your company?
              </h3>
              <p className="text-base text-zinc-200 leading-[1.7]">
                Skip months of meetings. Fill out our 8-minute written spec form to receive a complete architecture sequence and fixed USD quote within 24 hours.
              </p>
              <Link
                href="/#contact"
                className="inline-flex min-h-12 w-full sm:w-auto items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#D9363E] hover:bg-[#C22E35] text-white font-bold text-xs uppercase tracking-wider transition-all shadow-md shadow-[#FF5A5F]/20"
              >
                <span>Submit 8-Minute Brief</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Author bio */}
            <div className="mt-10 flex flex-col gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-6">
              <p className="text-sm font-bold uppercase tracking-wider text-zinc-400">Written by</p>
              <p className="text-base leading-[1.7] text-zinc-200">
                <strong className="text-white">Shagar Ahmed</strong>, Founder of ClickRunClaw.
                We build enquiry-to-CRM automations for EU small businesses — your users&rsquo;
                data will not leave Europe. Start with a free written audit:{' '}
                <a href="mailto:support@clickrunclaw.com" className="font-semibold text-[#ff8589] underline decoration-[#FF5A5F]/50 decoration-2 underline-offset-4 hover:text-white break-all">
                  support@clickrunclaw.com
                </a>
              </p>
            </div>

            {/* Tags footer */}
            <div className="pt-8 mt-10 border-t border-white/10">
              <div className="text-xs font-mono uppercase tracking-wider text-zinc-400 mb-3">
                Related Topics &amp; Schemas:
              </div>
              <div className="flex flex-wrap gap-2">
                {post.keywords.map((kw) => (
                  <span
                    key={kw}
                    className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-[13px] font-mono text-zinc-200 break-all"
                  >
                    #{kw}
                  </span>
                ))}
              </div>
            </div>
          </article>

          {/* Sticky Sidebar (4 Cols) */}
          <aside className="min-w-0 lg:col-span-4 space-y-6 lg:sticky lg:top-24">
            {/* Table of Contents */}
            <div className="hidden lg:block bg-[#111318] border border-white/10 rounded-2xl p-6 space-y-4">
              <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-400 font-bold flex items-center gap-2">
                <span>Table of Contents</span>
              </h4>
              <nav aria-label="Table of contents" className="space-y-2">
                {post.tableOfContents.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className="flex min-h-11 items-center text-sm text-zinc-300 hover:text-[#ff8589] transition-colors leading-relaxed"
                  >
                    {item.title}
                  </a>
                ))}
              </nav>
            </div>

            {/* Quick Calculator Teaser */}
            <div className="bg-[#111318] border border-white/10 rounded-2xl p-6 space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono text-emerald-400">
                <TrendingUp className="w-4 h-4" />
                <span>Automation Yield</span>
              </div>
              <h4 className="text-base font-bold font-space text-white">
                How much could your team save?
              </h4>
              <p className="text-sm text-zinc-300 leading-[1.7]">
                Use our interactive simulator to calculate monthly hours reclaimed and 1st-year net financial ROI.
              </p>
              <Link
                href="/pricing"
                className="w-full inline-flex min-h-12 items-center justify-center gap-2 py-3 px-4 rounded-xl bg-white/10 hover:bg-white/15 text-white font-bold text-xs uppercase tracking-wider transition-all border border-white/10"
              >
                <span>Launch ROI Calculator</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Direct Consultation Link */}
            <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 space-y-3">
              <div className="text-xs text-zinc-400">
                Questions about European data isolation?
              </div>
              <a
                href="mailto:support@clickrunclaw.com"
                className="flex min-h-11 items-center text-sm text-[#ff8589] hover:underline font-bold break-all"
              >
                support@clickrunclaw.com &rarr;
              </a>
            </div>
          </aside>
        </div>

        {/* ============================================================ */}
        {/* RELATED ARTICLES                                            */}
        {/* ============================================================ */}
        {relatedPosts.length > 0 && (
          <section className="max-w-5xl mx-auto px-4 sm:px-6 pt-16 sm:pt-20">
            <h3 className="text-2xl font-black font-space text-white mb-8 pb-4 border-b border-white/10">
              Related Research &amp; Blueprints
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {relatedPosts.map((rel) => (
                <div
                  key={rel.slug}
                  className="bg-[#111318] border border-white/10 rounded-2xl p-6 space-y-3 hover:border-white/20 transition-all group"
                >
                  <div className="text-xs font-mono text-[#FF5A5F] font-bold">
                    {rel.category} &bull; {rel.readTime}
                  </div>
                  <h4 className="text-lg font-bold font-space text-white group-hover:text-[#FF5A5F] transition-colors leading-snug">
                    <Link href={`/blog/${rel.slug}`}>{rel.title}</Link>
                  </h4>
                  <p className="text-[15px] text-zinc-300 line-clamp-3 leading-[1.7]">
                    {rel.excerpt}
                  </p>
                  <Link
                    href={`/blog/${rel.slug}`}
                    className="inline-flex min-h-11 items-center gap-1 text-sm font-bold text-[#ff8589]"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}
