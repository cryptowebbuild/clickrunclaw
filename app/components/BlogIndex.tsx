'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  BookOpen,
  Clock,
  ArrowRight,
  Sparkles,
  ShieldCheck,
  Search,
  Filter,
  TrendingUp,
  Server,
  Layers,
  ChevronRight,
} from 'lucide-react';

import StaticHeader from '@/app/components/StaticHeader';
import Footer from '@/app/components/Footer';
import type { BlogPostMeta } from '@/lib/blog';

const CATEGORIES = [
  'All',
  'EU Automation',
  'Workflow Automation',
  'Example Workflow',
  'ROI & Finance',
] as const;

export default function BlogIndexPage({ posts }: { posts: BlogPostMeta[] }) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const showFeatured = searchQuery === '' && selectedCategory === 'All';
  const filteredPosts = posts.filter((post) => {
    if (showFeatured && post.slug === posts[0]?.slug) return false;
    const matchesCategory =
      selectedCategory === 'All' || post.category === selectedCategory;
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.keywords.some((k) => k.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const featuredPost = posts[0];

  return (
    <div className="min-h-screen bg-[#090A0F] text-zinc-100 selection:bg-[#FF5A5F]/30 selection:text-white font-sans relative overflow-x-hidden">
      {/* Background Dots */}
      <div className="fixed inset-0 z-0 pointer-events-none opacity-25">
        <div className="absolute inset-0 bg-grid-dots [mask-image:radial-gradient(ellipse_at_center,white,transparent_75%)]" />
      </div>

      <StaticHeader />

      <main id="main" className="relative z-10 pt-10 sm:pt-16 pb-20 sm:pb-24">
        {/* ============================================================ */}
        {/* HERO SECTION                                                */}
        {/* ============================================================ */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 text-center pt-6 sm:pt-8 pb-12 sm:pb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FF5A5F]/10 border border-[#FF5A5F]/20 text-[#FF5A5F] text-xs font-semibold uppercase tracking-wider mb-6">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Automation Research &amp; Engineering Intel</span>
          </div>

          <h1 className="text-[2.35rem] sm:text-6xl md:text-7xl font-black font-space text-white tracking-tight leading-[1.1] max-w-4xl mx-auto mb-6">
            Deep Technical Intel on <br className="hidden sm:block" />
            <span className="text-[#FF5A5F]">Automation for EU Small Businesses</span>
          </h1>

          <p className="text-lg text-zinc-300 max-w-2xl mx-auto font-normal leading-[1.7] mb-10">
            Practical blueprints on GDPR, automation ROI math, and deploying AI agents on European infrastructure — example workflows are labelled as examples, not client results.
          </p>

          {/* Search & Filter Bar */}
          <div className="max-w-3xl mx-auto space-y-4">
            <div className="relative">
              <Search className="w-4 h-4 text-zinc-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search articles..." aria-label="Search articles"
                className="min-h-[52px] w-full bg-[#111318] border border-white/10 rounded-2xl pl-11 pr-4 py-3.5 text-base text-white placeholder-zinc-400 focus:outline-none focus:border-[#FF5A5F] focus:ring-1 focus:ring-[#FF5A5F] transition-all"
              />
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
              {CATEGORIES.map((cat) => {
                const isSelected = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    aria-pressed={isSelected}
                    className={`inline-flex min-h-11 items-center px-4 py-2.5 rounded-full text-[13px] font-mono font-medium transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#D9363E] text-white shadow-md shadow-[#FF5A5F]/20'
                        : 'bg-white/5 text-zinc-400 hover:text-white hover:bg-white/10 border border-white/5'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* ============================================================ */}
        {/* FEATURED POST HERO CARD (WHEN NO SEARCH FILTER)             */}
        {/* ============================================================ */}
        {showFeatured && (
          <section className="max-w-6xl mx-auto px-4 sm:px-6 mb-14 sm:mb-16">
            <div className="bg-gradient-to-b from-[#141824] to-[#0D1117] border-2 border-[#FF5A5F]/60 rounded-3xl p-6 pt-9 sm:p-12 shadow-2xl relative overflow-hidden backdrop-blur-xl">
              <div className="absolute -top-3 left-5 sm:left-8 max-w-[calc(100%-2.5rem)] truncate bg-[#D9363E] text-white text-[10px] font-black uppercase tracking-wider px-3.5 py-1 rounded-full shadow-md">
                Featured Flagship Research
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-2">
                <div className="lg:col-span-8 space-y-4">
                  <div className="flex items-center gap-3 text-xs font-mono text-zinc-400">
                    <span className="text-[#FF5A5F] font-bold">{featuredPost.category}</span>
                    <span>&bull;</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {featuredPost.readTime}
                    </span>
                  </div>

                  <h2 className="text-2xl sm:text-4xl font-black font-space text-white tracking-tight leading-snug">
                    <Link
                      href={`/blog/${featuredPost.slug}`}
                      className="hover:text-[#FF5A5F] transition-colors"
                    >
                      {featuredPost.title}
                    </Link>
                  </h2>

                  <p className="text-base sm:text-lg text-zinc-200 leading-[1.75] font-normal">
                    {featuredPost.excerpt}
                  </p>

                  <div className="pt-2 flex flex-wrap items-center gap-2">
                    {featuredPost.keywords.slice(0, 4).map((kw) => (
                      <span
                        key={kw}
                        className="px-2.5 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs font-mono text-zinc-300 break-all"
                      >
                        #{kw}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-4 flex flex-col justify-between h-full space-y-6 bg-black/40 p-6 rounded-2xl border border-white/10">
                  <div className="space-y-3">
                    <div className="text-[11px] font-mono uppercase tracking-wider text-zinc-400">
                      Author &bull; Peer Reviewed
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full border border-white/10 overflow-hidden bg-[#090A0F] flex items-center justify-center shrink-0">
                        <Image
                          src={featuredPost.author.avatar}
                          alt=""
                          width={40}
                          height={40}
                          className="object-contain"
                        />
                      </div>
                      <div>
                        <div className="text-xs font-bold font-space text-white">
                          {featuredPost.author.name}
                        </div>
                        <div className="text-[11px] text-zinc-400">
                          {featuredPost.author.role}
                        </div>
                      </div>
                    </div>
                  </div>

                  <Link
                    href={`/blog/${featuredPost.slug}`}
                    className="w-full inline-flex min-h-[52px] items-center justify-center gap-2 py-3.5 px-5 rounded-xl bg-[#D9363E] hover:bg-[#C22E35] text-white font-bold text-xs uppercase tracking-wider transition-all shadow-lg shadow-[#FF5A5F]/20 group"
                  >
                    <span>Read Full Blueprint</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ============================================================ */}
        {/* ARTICLES GRID                                               */}
        {/* ============================================================ */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 mb-20 sm:mb-24">
          <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/10">
            <h2 className="text-xl sm:text-2xl font-black font-space text-white">
              {selectedCategory === 'All' ? 'All Engineering Articles' : `${selectedCategory} Articles`}
            </h2>
            <span className="text-xs font-mono text-zinc-400" aria-live="polite">
              {filteredPosts.length} {filteredPosts.length === 1 ? 'Article' : 'Articles'}
            </span>
          </div>

          {filteredPosts.length === 0 ? (
            <div className="text-center py-16 bg-[#111318] rounded-3xl border border-white/10 p-8">
              <p className="text-zinc-400 text-sm">
                No articles found matching &ldquo;{searchQuery}&rdquo;. Try another search keyword or select &ldquo;All&rdquo;.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {filteredPosts.map((post) => (
                <article
                  key={post.slug}
                  className="bg-gradient-to-b from-[#0D1117] to-[#090A0F] border border-white/10 rounded-3xl p-6 sm:p-8 hover:border-white/20 transition-all shadow-xl flex flex-col justify-between group"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="text-[#FF5A5F] font-bold bg-[#FF5A5F]/10 border border-[#FF5A5F]/20 px-2.5 py-0.5 rounded-full">
                        {post.category}
                      </span>
                      <span className="text-zinc-400 flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {post.readTime}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold font-space text-white group-hover:text-[#FF5A5F] transition-colors leading-snug">
                      <Link href={`/blog/${post.slug}`}>
                        {post.title}
                      </Link>
                    </h3>

                    <p className="text-[15px] sm:text-base text-zinc-300 leading-[1.7] line-clamp-3">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="pt-6 mt-6 border-t border-white/10 flex items-center justify-between">
                    <div className="text-[11px] font-mono text-zinc-400">
                      {new Date(post.publishedAt).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric',
                      })}
                    </div>

                    <Link
                      href={`/blog/${post.slug}`}
                      className="inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-[#ff8589] group-hover:translate-x-0.5 transition-transform"
                    >
                      <span>Read Article</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* ============================================================ */}
        {/* BOTTOM HIGH-CONVERTING CTA BANNER                           */}
        {/* ============================================================ */}
        <section className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <div className="p-6 sm:p-10 rounded-3xl bg-gradient-to-b from-[#141824] to-[#0D1117] border border-white/10 space-y-6 shadow-2xl">
            <h3 className="text-2xl sm:text-4xl font-black font-space text-white tracking-tight">
              Turn Knowledge Into Deployed Code
            </h3>
            <p className="text-base text-zinc-300 max-w-lg mx-auto leading-[1.7]">
              Every workflow documented in our research hub can be built for your company, starting with a $499 pilot live in 7 days.
            </p>
            <div className="pt-2">
              <Link
                href="/#contact"
                className="inline-flex min-h-[52px] w-full sm:w-auto items-center justify-center gap-2 px-8 py-4 rounded-full bg-[#D9363E] hover:bg-[#C22E35] text-white font-bold text-sm uppercase tracking-wider transition-all shadow-xl shadow-[#FF5A5F]/20 hover:scale-105"
              >
                <Sparkles className="w-4 h-4" />
                <span>Submit 8-Minute Project Brief</span>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
