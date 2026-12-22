'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import {
  Sparkles,
  ShieldCheck,
  Server,
  Cpu,
  ArrowRight,
  CheckCircle2,
  Lock,
  ChevronDown,
  Bot,
  Zap,
  Video,
  FileText,
  Send,
  BarChart3,
  Check,
  Clock,
  Activity,
  Layers,
  TrendingUp,
  Globe,
  BookOpen,
} from 'lucide-react'

import dynamic from 'next/dynamic'
import StaticHeader from '@/app/components/StaticHeader'
import Footer from '@/app/components/Footer'
import ProjectBriefForm, { PackageTier } from '@/components/ProjectBriefForm'

const WorkflowSimulator = dynamic(() => import('@/components/WorkflowSimulator'), {
  loading: () => <div className="h-[420px] w-full animate-pulse rounded-3xl border border-white/10 bg-[#111318]" aria-hidden="true" />,
})

const LiveAgentDemo = dynamic(() => import('@/components/LiveAgentDemo'), {
  loading: () => <div className="h-[520px] w-full animate-pulse rounded-3xl border border-white/10 bg-[#111318]" aria-hidden="true" />,
})

const RoiCalculator = dynamic(() => import('@/components/RoiCalculator'), {
  loading: () => <div className="h-[380px] w-full animate-pulse rounded-3xl border border-white/10 bg-[#111318]" aria-hidden="true" />,
})
import type { BlogPostMeta } from '@/lib/blog'

export default function LandingPage({ latestPosts }: { latestPosts: BlogPostMeta[] }) {
  const [selectedTier, setSelectedTier] = useState<PackageTier>('pilot')

  // Pricing/case-study CTAs link to /?tier=growth#contact — preselect that
  // tier in the brief form. Read client-side so the page stays static.
  useEffect(() => {
    const tier = new URLSearchParams(window.location.search).get('tier')
    const tiers: PackageTier[] = ['pilot', 'starter', 'growth', 'enterprise', 'custom']
    if (tier && tiers.includes(tier as PackageTier)) {
      // One-time sync from the URL after mount; page itself stays static.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setSelectedTier(tier as PackageTier)
    }
  }, [])

  const handleSelectTier = (
    tier: 'pilot' | 'starter' | 'growth' | 'enterprise' | 'custom'
  ) => {
    setSelectedTier(tier)
    const contactEl = document.getElementById('contact')
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <div className="min-h-screen bg-[#090A0F] text-zinc-100 overflow-x-hidden selection:bg-[#FF5A5F]/30 selection:text-white">
      {/* Subtle Background Grid Dots */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-grid-dots opacity-[0.35] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
      </div>

      <StaticHeader />

      <main id="main" className="relative z-10">
        {/* ============================================================ */}
        {/* 1. HERO SECTION                                              */}
        {/* ============================================================ */}
        <section className="pt-8 pb-14 px-4 md:pt-16 md:pb-20 max-w-7xl mx-auto flex flex-col items-center text-center">
          {/* Mascot with subtle glow */}
          <div
           
           
           
            className="mb-6 relative rise"
          >
            <div className="absolute inset-0 bg-[#D9363E] rounded-full blur-[60px] opacity-20" />
            <div className="relative w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden border border-white/10 bg-[#0D1117] shadow-2xl flex items-center justify-center">
              <Image
                src="/mascot-288.webp"
                alt="ClickRunClaw Mascot"
                width={128}
                height={128}
                className="object-contain scale-105"
                priority
              />
            </div>
          </div>

          {/* Trust Badge */}
          <div
           
           
           
            className="mb-5 inline-flex max-w-full items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-2 text-[11px] leading-snug text-zinc-300 font-semibold tracking-wide backdrop-blur-sm shadow-sm sm:px-4 sm:text-xs rise rise-1"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>$499 pilot &bull; Live in 7 days &bull; Zero meetings</span>
            <span className="hidden sm:inline">&bull; 100% async delivery</span>
          </div>

          {/* Main Headline */}
          <h1
           
           
           
            className="text-[2rem] leading-[1.08] sm:text-5xl md:text-7xl font-black tracking-tight font-space text-white max-w-5xl mb-6 rise rise-2"
          >
            Stop Losing Enquiries to Slow Replies
            <span className="hidden sm:inline"> &mdash; </span>
            <span className="block text-[#FF5A5F] sm:inline">
              Automated in 7 Days for $499
            </span>
          </h1>

          {/* Subtitle */}
          <p
           
           
           
            className="text-base md:text-xl text-zinc-400 mb-8 max-w-3xl font-normal leading-relaxed rise rise-3"
          >
            We build one enquiry-to-CRM automation for your business: instant first reply,
            qualification questions, every lead saved to your CRM or sheet, and you alerted
            immediately. Fixed $499 pilot, 50% upfront and 50% on delivery. Zero meetings,
            zero calls, hosting agreed in writing, no model training on your data.
          </p>

          {/* Primary CTAs */}
          <div
           
           
           
            className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 mb-12 w-full sm:w-auto rise rise-4"
          >
            <Link
              href="#contact"
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-[#D9363E] hover:bg-[#C22E35] text-white font-bold text-base transition-all shadow-[0_4px_25px_rgba(255,90,95,0.4)] hover:scale-[1.02] active:scale-[0.98]"
            >
              <Sparkles className="w-4 h-4" />
              <span>Get My Free Written Audit</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              href="/demo"
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-white/5 hover:bg-white/10 text-white font-bold text-base border border-white/10 transition-all hover:border-white/20"
            >
              <Activity className="w-4 h-4 text-[#FF5A5F]" />
              <span>See the live demo</span>
            </Link>
          </div>

          <p className="mb-10 -mt-6 text-sm text-zinc-400 rise rise-4">
            Not ready? Try the free{' '}
            <Link href="/tools/lost-enquiries-calculator" className="font-semibold text-[#FF5A5F] hover:underline">
              lost-enquiries calculator
            </Link>{' '}
            or{' '}
            <Link href="/tools/follow-up-message-generator" className="font-semibold text-[#FF5A5F] hover:underline">
              follow-up templates
            </Link>
            . No sign-up.
          </p>

          {/* Credibility Key Stats Banner */}
          <div
           
           
           
            className="w-full max-w-5xl grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 rise rise-5"
          >
            <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/10 text-center backdrop-blur-md">
              <div className="text-3xl sm:text-4xl font-black font-space text-white">7 Days</div>
              <div className="text-xs text-zinc-400 mt-1 font-medium">Turnaround to Live Prod</div>
            </div>
            <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/10 text-center backdrop-blur-md">
              <div className="text-3xl sm:text-4xl font-black font-space text-emerald-400">$499</div>
              <div className="text-xs text-zinc-400 mt-1 font-medium">Fixed Pilot, 50/50 Payment</div>
            </div>
            <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/10 text-center backdrop-blur-md">
              <div className="text-3xl sm:text-4xl font-black font-space text-white">100%</div>
              <div className="text-xs text-zinc-400 mt-1 font-medium">Async Protocol (0 Calls)</div>
            </div>
            <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/10 text-center backdrop-blur-md">
              <div className="text-3xl sm:text-4xl font-black font-space text-[#FF5A5F]">EU</div>
              <div className="text-xs text-zinc-400 mt-1 font-medium">Hosting agreed in writing</div>
            </div>
          </div>
        </section>

        {/* ============================================================ */}
        {/* 2. INTERACTIVE WORKFLOW PIPELINE SIMULATOR (#simulator)       */}
        {/* ============================================================ */}
        <section id="simulator" className="py-20 px-4 border-t border-white/5 bg-[#090A0F]/90 relative">
          <div className="max-w-7xl mx-auto space-y-8">
            <WorkflowSimulator />
          </div>
        </section>

        {/* ============================================================ */}
        {/* 3. FEATURED EXAMPLE WORKFLOWS                         */}
        {/* ============================================================ */}
        <section className="py-24 px-4 border-t border-white/5 bg-[#090A0F]">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
              <div className="space-y-3 max-w-2xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF5A5F]/10 border border-[#FF5A5F]/20 text-[#FF5A5F] text-xs font-mono font-bold uppercase tracking-wider">
                  <BarChart3 className="w-3.5 h-3.5" />
                  <span>Example Workflows</span>
                </div>
                <h2 className="text-3xl md:text-5xl font-black tracking-tight font-space text-white">
                  What We Build. Honestly Labelled.
                </h2>
                <p className="text-zinc-400 text-sm md:text-base leading-relaxed">
                  These are example workflow blueprints we can build for you — not client
                  results. Your pilot is measured against success criteria we agree in writing
                  before you pay the second half.
                </p>
              </div>

              <Link
                href="/case-studies"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-bold text-white uppercase tracking-wider transition-colors shrink-0 group"
              >
                <span>See Example Workflows</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Teaser 1: FinTech Invoice example */}
              <div className="bg-[#111318] border border-white/10 rounded-3xl p-8 space-y-6 hover:border-white/20 transition-all shadow-xl flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xl">🇩🇪</span>
                    <span className="text-xs font-mono text-zinc-400 uppercase tracking-wider">Example &bull; Invoice Automation</span>
                  </div>
                  <h3 className="text-xl font-bold font-space text-white">
                    Invoice Extraction Without Manual Re-Typing
                  </h3>
                  <p className="text-xs text-zinc-400 leading-relaxed">
                    Inbound invoice PDFs are read, checked against your rules, and queued for
                    human approval before anything is paid.
                  </p>
                  <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 flex items-center justify-between text-xs font-mono">
                    <span className="text-zinc-400">Pilot scope:</span>
                    <span className="text-emerald-400 font-bold font-space text-sm">1 workflow, 7 days</span>
                  </div>
                </div>
                <Link
                  href="/case-studies#fintech-invoice-frankfurt"
                  className="text-xs font-bold text-[#FF5A5F] hover:underline flex items-center gap-1 group"
                >
                  <span>View Technical Architecture</span>
                  <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>

              {/* Teaser 2: E-Commerce Triage (Stockholm) */}
              <div className="bg-[#111318] border border-white/10 rounded-3xl p-8 space-y-6 hover:border-white/20 transition-all shadow-xl flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xl">🇸🇪</span>
                    <span className="text-xs font-mono text-zinc-400 uppercase tracking-wider">Example &bull; E-Commerce Support</span>
                  </div>
                  <h3 className="text-xl font-bold font-space text-white">
                    Instant Answers to “Where Is My Order?”
                  </h3>
                  <p className="text-xs text-zinc-400 leading-relaxed">
                    Order-tracking and return questions answered automatically from your store
                    data, with anything unusual handed to a human with full context.
                  </p>
                  <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 flex items-center justify-between text-xs font-mono">
                    <span className="text-zinc-400">Pilot scope:</span>
                    <span className="text-emerald-400 font-bold font-space text-sm">1 workflow, 7 days</span>
                  </div>
                </div>
                <Link
                  href="/case-studies#ecommerce-triage-stockholm"
                  className="text-xs font-bold text-[#FF5A5F] hover:underline flex items-center gap-1 group"
                >
                  <span>View Technical Architecture</span>
                  <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>

              {/* Teaser 3: B2B SaaS (Amsterdam) */}
              <div className="bg-[#111318] border border-white/10 rounded-3xl p-8 space-y-6 hover:border-white/20 transition-all shadow-xl flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xl">🇳🇱</span>
                    <span className="text-xs font-mono text-zinc-400 uppercase tracking-wider">Example &bull; Speed-to-Lead</span>
                  </div>
                  <h3 className="text-xl font-bold font-space text-white">
                    Every Enquiry Answered in Minutes, Not Hours
                  </h3>
                  <p className="text-xs text-zinc-400 leading-relaxed">
                    A new enquiry gets an instant reply, is qualified with your questions,
                    saved to your CRM, and you are alerted — even outside working hours.
                  </p>
                  <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 flex items-center justify-between text-xs font-mono">
                    <span className="text-zinc-400">Pilot scope:</span>
                    <span className="text-emerald-400 font-bold font-space text-sm">$499 fixed, 50/50</span>
                  </div>
                </div>
                <Link
                  href="/case-studies#b2b-saas-amsterdam"
                  className="text-xs font-bold text-[#FF5A5F] hover:underline flex items-center gap-1 group"
                >
                  <span>View Technical Architecture</span>
                  <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================ */}
        {/* 4. CORE SERVICES OVERVIEW                                    */}
        {/* ============================================================ */}
        <section id="services" className="py-24 px-4 border-t border-white/5 bg-[#090A0F]">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
              <div className="space-y-4 max-w-2xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF5A5F]/10 border border-[#FF5A5F]/20 text-[#FF5A5F] text-xs font-mono font-bold uppercase tracking-wider">
                  <Cpu className="w-3.5 h-3.5" />
                  <span>Core Engineering Pillars</span>
                </div>
                <h2 className="text-3xl md:text-5xl font-black tracking-tight font-space text-white">
                  One Workflow First. Then Scale What Works.
                </h2>
                <p className="text-zinc-400 text-base leading-relaxed">
                  Start with the single workflow that leaks the most time or leads. We build
                  it, you test it in a sandbox, and only then decide on a bigger package.
                </p>
              </div>

              <Link
                href="/services"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-bold text-white uppercase tracking-wider transition-colors shrink-0 group"
              >
                <span>Explore Technical Stack</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Service 1 */}
              <div className="bg-[#111318] border border-white/10 rounded-3xl p-8 space-y-6 hover:border-white/20 transition-all shadow-xl flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-[#FF5A5F]/10 border border-[#FF5A5F]/20 text-[#FF5A5F] flex items-center justify-center">
                    <Bot className="w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-bold font-space text-white">
                    24/7 Sales &amp; Customer Triage
                  </h3>
                  <p className="text-sm text-zinc-400 leading-relaxed">
                    Multi-lingual conversational agents integrated with HubSpot, Salesforce, Zendesk, and Shopify. Qualify leads and answer routine questions instantly, day and night.
                  </p>
                  <ul className="space-y-2.5 pt-2">
                    {[
                      'Bidirectional CRM synchronization',
                      'Guardrails so the agent only uses your approved answers',
                      'English first, more EU languages on request',
                      'Human-in-the-loop escalation triggers',
                    ].map((feature, i) => (
                      <li key={i} className="flex items-center gap-3 text-xs text-zinc-300">
                        <CheckCircle2 className="w-4 h-4 text-[#FF5A5F] shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <button
                  type="button"
                  onClick={() => handleSelectTier('starter')}
                  className="w-full py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-bold text-white transition-colors cursor-pointer text-center"
                >
                  Configure Starter Agent ($799)
                </button>
              </div>

              {/* Service 2 */}
              <div className="bg-[#111318] border-2 border-[#FF5A5F] rounded-3xl p-8 space-y-6 shadow-[0_0_35px_rgba(255,90,95,0.15)] flex flex-col justify-between relative scale-100 lg:-translate-y-2">
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#D9363E] text-white text-[10px] font-black uppercase tracking-wider px-4 py-1 rounded-full shadow-md">
                  Most Requested Architecture
                </div>
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center">
                    <Zap className="w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-bold font-space text-white">
                    B2B Enrichment &amp; Webhook Pipelines
                  </h3>
                  <p className="text-sm text-zinc-400 leading-relaxed">
                    Automated domain firmographics (Apollo/Clearbit), webhook sanitization, and database sync with PostgreSQL Row-Level Security.
                  </p>
                  <ul className="space-y-2.5 pt-2">
                    {[
                      'Fast webhook validation — measured in your pilot',
                      'Real-time Slack / Discord executive alerts',
                      'Automated CRM deal pipeline creation',
                      'Meta CAPI & GA4 server-side tracking',
                    ].map((feature, i) => (
                      <li key={i} className="flex items-center gap-3 text-xs text-zinc-300">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <button
                  type="button"
                  onClick={() => handleSelectTier('growth')}
                  className="w-full py-3 rounded-xl bg-[#D9363E] hover:bg-[#C22E35] text-xs font-bold text-white transition-colors cursor-pointer text-center shadow-md"
                >
                  Configure Growth Fleet ($1,799)
                </button>
              </div>

              {/* Service 3 */}
              <div className="bg-[#111318] border border-white/10 rounded-3xl p-8 space-y-6 hover:border-white/20 transition-all shadow-xl flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-[#FF5A5F]/10 border border-[#FF5A5F]/20 text-[#FF5A5F] flex items-center justify-center">
                    <Layers className="w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-bold font-space text-white">
                    Multi-Agent Fleets &amp; Document Extraction
                  </h3>
                  <p className="text-sm text-zinc-400 leading-relaxed">
                    Coordinated agent swarms that parse complex PDF invoices, execute 2-way ERP reconciliation, and maintain audit ledgers.
                  </p>
                  <ul className="space-y-2.5 pt-2">
                    {[
                      'Invoice and document extraction with human approval',
                      'Isolated hosting, agreed in writing',
                      'ERP sync (SAP, NetSuite, Xero, QuickBooks)',
                      'Optional European LLM routing',
                    ].map((feature, i) => (
                      <li key={i} className="flex items-center gap-3 text-xs text-zinc-300">
                        <CheckCircle2 className="w-4 h-4 text-[#FF5A5F] shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <button
                  type="button"
                  onClick={() => handleSelectTier('enterprise')}
                  className="w-full py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-bold text-white transition-colors cursor-pointer text-center"
                >
                  Configure Enterprise Brief ($3,499+)
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================ */}
        {/* 5. THE 100% ASYNC PROTOCOL HIGHLIGHT                         */}
        {/* ============================================================ */}
        <section className="py-24 px-4 border-t border-white/5 bg-[#090A0F]/90">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
              <div className="space-y-3 max-w-2xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-zinc-300 text-xs font-mono font-bold uppercase tracking-wider">
                  <Clock className="w-3.5 h-3.5 text-[#FF5A5F]" />
                  <span>The Asynchronous Protocol</span>
                </div>
                <h2 className="text-3xl md:text-5xl font-black tracking-tight font-space text-white">
                  Zero Meetings. Built in 7 Days.
                </h2>
                <p className="text-zinc-400 text-sm md:text-base leading-relaxed">
                  Traditional agencies waste weeks in discovery meetings. We operate on structured written specs, live sandboxes, and tracked PRs.
                </p>
              </div>

              <Link
                href="/how-it-works"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-bold text-white uppercase tracking-wider transition-colors shrink-0 group"
              >
                <span>Read Full Protocol Spec</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="bg-[#111318] border border-white/10 rounded-2xl p-6 space-y-3">
                <div className="text-xs font-mono text-[#FF5A5F] font-bold">STEP 01 &bull; DAY 0</div>
                <h3 className="text-lg font-bold font-space text-white">8-Minute Written Brief</h3>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  Answer targeted questions regarding your workflow, APIs, and business rules. Zero Zoom calls.
                </p>
              </div>

              <div className="bg-[#111318] border border-white/10 rounded-2xl p-6 space-y-3">
                <div className="text-xs font-mono text-[#FF5A5F] font-bold">STEP 02 &bull; 24 HOURS</div>
                <h3 className="text-lg font-bold font-space text-white">Technical Blueprint</h3>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  Receive an architectural specification, security review, and fixed USD proposal.
                </p>
              </div>

              <div className="bg-[#111318] border border-white/10 rounded-2xl p-6 space-y-3">
                <div className="text-xs font-mono text-[#FF5A5F] font-bold">STEP 03 &bull; DAY 4</div>
                <h3 className="text-lg font-bold font-space text-white">Live Staging Sandbox</h3>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  Test your agent in an isolated webview environment with mock data and submit refinements.
                </p>
              </div>

              <div className="bg-[#111318] border border-white/10 rounded-2xl p-6 space-y-3">
                <div className="text-xs font-mono text-emerald-400 font-bold">STEP 04 &bull; DAY 7</div>
                <h3 className="text-lg font-bold font-space text-white">Turnkey EU Deployment</h3>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  Production cutover with hosting agreed in writing, monitoring, docs, and 100% IP ownership.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================ */}
        {/* 6. INTERACTIVE LIVE AGENT DEMO (#demo)                       */}
        {/* ============================================================ */}
        <section id="demo" className="py-24 px-4 border-t border-white/5 bg-[#090A0F]">
          <div className="max-w-7xl mx-auto">
            <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono font-bold uppercase tracking-wider">
                <Bot className="w-3.5 h-3.5" />
                <span>Interactive Live Sandbox</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-black tracking-tight font-space text-white">
                Chat With Our EU Agent Consultant
              </h2>
              <p className="text-zinc-400 text-base md:text-lg leading-relaxed">
                Test drive our real live agent below. Ask about EU hosting locations, USD pricing plans, custom workflow capabilities, or our 100% async delivery model.
              </p>
            </div>

            {/* Embedded LiveAgentDemo */}
            <div className="max-w-4xl mx-auto">
              <LiveAgentDemo onSelectTier={handleSelectTier} />
            </div>
          </div>
        </section>

        {/* ============================================================ */}
        {/* 7. INTERACTIVE ROI CALCULATOR PREVIEW                        */}
        {/* ============================================================ */}
        <section className="py-24 px-4 border-t border-white/5 bg-[#090A0F]/90">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div className="space-y-3 max-w-2xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF5A5F]/10 border border-[#FF5A5F]/20 text-[#FF5A5F] text-xs font-mono font-bold uppercase tracking-wider">
                  <TrendingUp className="w-3.5 h-3.5" />
                  <span>Financial Yield Calculator</span>
                </div>
                <h2 className="text-3xl md:text-5xl font-black tracking-tight font-space text-white">
                  Model Your Automation Yield
                </h2>
                <p className="text-zinc-400 text-sm md:text-base leading-relaxed">
                  Calculate the exact monthly hours and dollars recovered by automating manual triage and data entry workflows.
                </p>
              </div>

              <Link
                href="/pricing"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-bold text-white uppercase tracking-wider transition-colors shrink-0 group"
              >
                <span>Full Pricing Comparison</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            <RoiCalculator onSelectTier={handleSelectTier} showCtaLink={false} />
          </div>
        </section>

        {/* ============================================================ */}
        {/* 8. 3-TIER USD PRICING GRID                                  */}
        {/* ============================================================ */}
        <section id="pricing" className="py-24 px-4 border-t border-white/5 bg-[#090A0F]">
          <div className="max-w-7xl mx-auto">
            <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF5A5F]/10 border border-[#FF5A5F]/20 text-[#FF5A5F] text-xs font-mono font-bold uppercase tracking-wider">
                <BarChart3 className="w-3.5 h-3.5" />
                <span>Transparent Flat Rates</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-black tracking-tight font-space text-white">
                Predictable USD Pricing. Zero Hidden Fees.
              </h2>
              <p className="text-zinc-400 text-base md:text-lg leading-relaxed">
                Start with the $499 pilot: one workflow, live in 7 days, 50% upfront and 50%
                on delivery, credited toward a full package. Then flat setup pricing plus a
                modest monthly hosting retainer. No hourly billing, 100% async delivery.
              </p>
            </div>

            <div className="mb-10 rounded-3xl border-2 border-[#FF5A5F] bg-[#FF5A5F]/5 p-8 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="space-y-2 text-center md:text-left">
                <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#FF5A5F]">Start here</div>
                <h3 className="text-2xl font-black font-space text-white">Automation Pilot — $499 fixed</h3>
                <p className="text-sm text-zinc-400 max-w-xl">One enquiry-to-CRM workflow, live in 7 days. 50% upfront, 50% on delivery, success criteria agreed in writing first. Pilot fee credited toward any full package below.</p>
                <p className="text-sm max-w-xl"><span className="font-bold text-emerald-400">Your users&rsquo; data will not leave Europe.</span> <span className="text-zinc-400">We set your automation up on a European server, so your customer data stays in Europe.</span></p>
              </div>
              <button type="button" onClick={() => handleSelectTier('pilot')} className="shrink-0 px-8 py-4 rounded-full bg-[#D9363E] hover:bg-[#C22E35] text-white font-bold text-sm transition-all cursor-pointer">Select the $499 Pilot</button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
              {/* Tier 1: Starter */}
              <div className="bg-[#111318] border border-white/10 rounded-3xl p-8 flex flex-col justify-between hover:border-white/20 transition-all shadow-xl">
                <div>
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <h3 className="text-xl font-bold font-space text-white">
                        Starter Automation
                      </h3>
                      <p className="text-xs text-zinc-400 mt-1">
                        1 targeted workflow or department agent
                      </p>
                    </div>
                  </div>

                  <div className="mb-6 pb-6 border-b border-white/5">
                    <div className="flex items-baseline gap-1">
                      <span className="text-4xl font-black font-space text-white">
                        $799
                      </span>
                      <span className="text-xs text-zinc-400 font-medium">
                        setup
                      </span>
                    </div>
                    <div className="text-xs font-mono text-[#FF5A5F] font-bold mt-1">
                      + $149 / month retainer
                    </div>
                  </div>

                  <ul className="space-y-3 mb-8">
                    {[
                      '1 targeted n8n or Python automation workflow',
                      '1 communication channel (Web chat or Telegram)',
                      'Standard CRM or Google Sheets sync',
                      'Isolated container, hosting agreed in writing',
                      '7-day delivery timeline',
                      '100% async email support & updates',
                    ].map((feature, i) => (
                      <li key={i} className="flex items-center gap-3 text-xs text-zinc-300">
                        <Check className="w-4 h-4 text-[#FF5A5F] shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => handleSelectTier('starter')}
                  className="w-full py-3.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-sm font-bold text-white transition-all cursor-pointer text-center hover:scale-[1.01]"
                >
                  Select Starter Brief ($799)
                </button>
              </div>

              {/* Tier 2: Growth Funnel (Most Popular) */}
              <div className="bg-[#111318] border-2 border-[#FF5A5F] rounded-3xl p-8 flex flex-col justify-between shadow-[0_0_35px_rgba(255,90,95,0.15)] relative scale-100 lg:-translate-y-2">
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#D9363E] text-white text-[11px] font-black uppercase tracking-wider px-4 py-1 rounded-full shadow-lg">
                  Most Popular
                </div>

                <div>
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <h3 className="text-xl font-bold font-space text-white">
                        Growth Funnel
                      </h3>
                      <p className="text-xs text-zinc-400 mt-1">
                        Multi-step AI pipeline with CRM syncing &amp; landing page
                      </p>
                    </div>
                  </div>

                  <div className="mb-6 pb-6 border-b border-white/5">
                    <div className="flex items-baseline gap-1">
                      <span className="text-4xl font-black font-space text-white">
                        $1,799
                      </span>
                      <span className="text-xs text-zinc-400 font-medium">
                        setup
                      </span>
                    </div>
                    <div className="text-xs font-mono text-[#FF5A5F] font-bold mt-1">
                      + $299 / month retainer
                    </div>
                  </div>

                  <ul className="space-y-3 mb-8">
                    {[
                      'Multi-step AI pipeline with CRM syncing & validation',
                      'Up to 3 communication channels & lead triage',
                      'High-converting landing page included',
                      'Meta CAPI server-side conversion tracking',
                      'Hosting agreed in writing + daily automated backups',
                      '7-day delivery timeline + priority async support',
                    ].map((feature, i) => (
                      <li key={i} className="flex items-center gap-3 text-xs text-zinc-300">
                        <Check className="w-4 h-4 text-[#FF5A5F] shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => handleSelectTier('growth')}
                  className="w-full py-3.5 rounded-full bg-[#D9363E] hover:bg-[#C22E35] text-sm font-bold text-white transition-all shadow-[0_4px_20px_rgba(255,90,95,0.4)] cursor-pointer text-center hover:scale-[1.01]"
                >
                  Select Growth Brief ($1,799)
                </button>
              </div>

              {/* Tier 3: Full AI Partner */}
              <div className="bg-[#111318] border border-white/10 rounded-3xl p-8 flex flex-col justify-between hover:border-white/20 transition-all shadow-xl">
                <div>
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <h3 className="text-xl font-bold font-space text-white">
                        Full AI Partner
                      </h3>
                      <p className="text-xs text-zinc-400 mt-1">
                        Bespoke multi-agent systems &amp; continuous evolution
                      </p>
                    </div>
                  </div>

                  <div className="mb-6 pb-6 border-b border-white/5">
                    <div className="flex items-baseline gap-1">
                      <span className="text-4xl font-black font-space text-white">
                        $3,499+
                      </span>
                      <span className="text-xs text-zinc-400 font-medium">
                        setup
                      </span>
                    </div>
                    <div className="text-xs font-mono text-[#FF5A5F] font-bold mt-1">
                      + $599 / month retainer
                    </div>
                  </div>

                  <ul className="space-y-3 mb-8">
                    {[
                      'Custom end-to-end multi-agent orchestration',
                      'Human-in-the-loop workflows & custom APIs',
                      'Optional European LLM routing',
                      'Isolated setup with monitoring',
                      'Continuous prompt tuning & weekly optimizations',
                      'Priority async SLA (<12 hr response window)',
                    ].map((feature, i) => (
                      <li key={i} className="flex items-center gap-3 text-xs text-zinc-300">
                        <Check className="w-4 h-4 text-[#FF5A5F] shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => handleSelectTier('enterprise')}
                  className="w-full py-3.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-sm font-bold text-white transition-all cursor-pointer text-center hover:scale-[1.01]"
                >
                  Select Partner Brief ($3,499+)
                </button>
              </div>
            </div>

            {/* Custom Architecture Note */}
            <div className="text-center text-xs text-zinc-400">
              Need custom enterprise architecture or on-premise deployment?{' '}
              <button
                type="button"
                onClick={() => handleSelectTier('custom')}
                className="text-[#FF5A5F] hover:underline font-bold cursor-pointer"
              >
                Select &ldquo;Custom Architecture&rdquo; in the project brief below &rarr;
              </button>
            </div>
          </div>
        </section>

        {/* ============================================================ */}
        {/* 9. LATEST ENGINEERING INTEL & RESEARCH HUB                   */}
        {/* ============================================================ */}
        <section className="py-24 px-4 border-t border-white/5 bg-[#090A0F]">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
              <div className="space-y-4 max-w-2xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF5A5F]/10 border border-[#FF5A5F]/20 text-[#FF5A5F] text-xs font-mono font-bold uppercase tracking-wider">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Engineering Intel &amp; Blueprints</span>
                </div>
                <h2 className="text-3xl md:text-5xl font-black tracking-tight font-space text-white">
                  Automation Research &amp; Field Guides
                </h2>
                <p className="text-zinc-400 text-base leading-relaxed">
                  Practical guides on GDPR, automation ROI math, and example workflows — labelled as examples, not client results.
                </p>
              </div>

              <Link
                href="/blog"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-bold text-white uppercase tracking-wider transition-colors shrink-0 group"
              >
                <span>Browse All Articles</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {latestPosts.map((post) => (
                <article
                  key={post.slug}
                  className="bg-[#111318] border border-white/10 rounded-3xl p-7 hover:border-white/20 transition-all shadow-xl flex flex-col justify-between group"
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
                      <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                    </h3>

                    <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed line-clamp-3">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="pt-6 mt-6 border-t border-white/10 flex items-center justify-between">
                    <span className="text-[11px] font-mono text-zinc-400">
                      {new Date(post.publishedAt).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric',
                      })}
                    </span>

                    <Link
                      href={`/blog/${post.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#FF5A5F] group-hover:translate-x-0.5 transition-transform"
                    >
                      <span>Read Blueprint</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================ */}
        {/* 10. FAQ ACCORDION SECTION (#faq)                             */}
        {/* ============================================================ */}
        <section className="py-24 px-4 border-t border-white/5 bg-[#090A0F]">
          <div className="max-w-6xl mx-auto text-center">
            <h2 className="text-3xl md:text-5xl font-black tracking-tight font-space text-white">
              Built for Your Kind of Business
            </h2>
            <p className="text-zinc-400 text-base md:text-lg leading-relaxed mt-4 max-w-2xl mx-auto">
              Honest scope per industry, fixed $499 pilot, and your users&rsquo; data will
              not leave Europe.
            </p>
            <nav aria-label="Industries" className="mt-10 flex flex-wrap justify-center gap-2">
              {[
                ['Clinics & Dental', '/enquiry-automation-for-clinics'],
                ['Hotels, Restaurants & Venues', '/enquiry-automation-for-hospitality'],
                ['Trades & Home Services', '/enquiry-automation-for-trades'],
                ['Agencies (White-Label)', '/white-label-automation-for-agencies'],
                ['Free Tools', '/tools'],
              ].map(([label, href]) => (
                <Link
                  key={href}
                  href={href}
                  className="flex min-h-12 items-center rounded-full border border-white/10 bg-white/5 px-5 py-2.5 text-sm font-semibold text-zinc-200 transition-colors hover:bg-white/10 hover:text-white"
                >
                  {label}
                </Link>
              ))}
            </nav>
          </div>
        </section>

        <section id="faq" className="py-24 px-4 border-t border-white/5 bg-[#090A0F]/80">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-zinc-300 text-xs font-mono font-bold uppercase tracking-wider">
                <FileText className="w-3.5 h-3.5 text-[#FF5A5F]" />
                <span>Frequently Asked Questions</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-black tracking-tight font-space text-white">
                Clear Answers &bull; Complete Transparency
              </h2>
              <p className="text-zinc-400 text-base md:text-lg leading-relaxed">
                Everything you need to know about our EU hosting, async workflow, and technical ownership.
              </p>
            </div>

            <div className="space-y-4">
              <FAQItem
                question="Where is customer and workflow data hosted?"
                answer="Your users' data will not leave Europe. We set your automation up on a European server, with hosting and data residency agreed in writing before we start. Your business data is kept isolated and is never used to train foundation models."
              />

              <FAQItem
                question="Why 100% async delivery with zero phone or video meetings?"
                answer="Meetings waste hours of valuable executive time and slow down engineering velocity. Our structured written brief captures your exact workflow specifications, integrations, and logic rules. Within 24-48 hours, you receive a concrete written architecture and an interactive sandbox preview you can test directly in your browser. Fast, precise, and respectful of your schedule."
              />

              <FAQItem
                question="How does the 7-day launch timeline work?"
                answer="Day 1: We review your submitted brief and confirm the written architecture. Days 2-4: We build the custom agent, configure integrations (CRMs, webhooks, databases), and tune system prompts. Days 5-6: We deliver a live sandbox preview for your review and refine edge cases. Day 7: We deploy to production with hosting agreed in writing and monitoring enabled."
              />

              <FAQItem
                question="Who owns the code, workflows, and prompts?"
                answer="You do — 100%. All custom code, n8n workflows, prompt templates, and integration scripts belong entirely to your company. There is zero vendor lock-in. If you ever decide to self-host or manage the systems internally, we provide a complete export."
              />

              <FAQItem
                question="What does the monthly retainer cover?"
                answer="The monthly retainer covers hosting agreed in writing, automated backups, security patching, monitoring and alerts, third-party API connection maintenance, and ongoing prompt adjustments to ensure your agents perform reliably."
              />

              <FAQItem
                question="What third-party tools and databases can you integrate?"
                answer="We integrate with virtually any modern tool with an API or webhook interface: HubSpot, Pipedrive, Salesforce, PostgreSQL, Google Sheets, Airtable, Telegram, Slack, WhatsApp Business API, Resend, Zoho, and custom REST backends."
              />
            </div>
          </div>
        </section>

        {/* ============================================================ */}
        {/* 10. PROJECT BRIEF FORM SECTION (#contact)                    */}
        {/* ============================================================ */}
        <section id="contact" className="py-24 px-4 border-t border-white/5 bg-[#090A0F]">
          <div className="max-w-4xl mx-auto space-y-12">
            <div className="text-center space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF5A5F]/10 border border-[#FF5A5F]/20 text-[#FF5A5F] text-xs font-mono font-bold uppercase tracking-wider">
                <Send className="w-3.5 h-3.5" />
                <span>Start Your Implementation</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-black tracking-tight font-space text-white">
                Start With a Free Written Audit
              </h2>
              <p className="text-zinc-400 text-base md:text-lg leading-relaxed max-w-2xl mx-auto">
                Zero meetings, zero sales calls. Tell us where enquiries or repetitive work
                pile up, and we will reply in writing within 24 hours with one specific
                automation we would build for you — free audit first, $499 pilot only if it
                makes sense.
              </p>
            </div>

            {/* Embedded ProjectBriefForm */}
            <ProjectBriefForm
              selectedTier={selectedTier}
              onTierChange={setSelectedTier}
            />

            {/* Direct Email Fallback */}
            <div className="text-center text-xs text-zinc-400">
              Prefer direct email instead of a web form? Send your requirements directly to{' '}
              <a
                href="mailto:support@clickrunclaw.com"
                className="text-[#FF5A5F] hover:underline font-semibold"
              >
                support@clickrunclaw.com
              </a>
            </div>
          </div>
        </section>
      </main>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-[#090A0F]/95 px-4 py-3 backdrop-blur-md lg:hidden">
        <Link
          href="#contact"
          className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#D9363E] px-6 py-3 font-bold text-white"
        >
          Get My Free Written Audit
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
      <div className="h-20 lg:hidden" aria-hidden="true" />

      <Footer />
    </div>
  )
}

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [isOpen, setIsOpen] = useState(false)
  const panelId = React.useId()
  const buttonId = `${panelId}-button`

  return (
    <div className="border border-white/10 bg-[#111318] rounded-2xl overflow-hidden hover:border-white/20 transition-colors shadow-sm">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        id={buttonId}
        aria-expanded={isOpen}
        aria-controls={panelId}
        className="flex min-h-14 w-full items-center justify-between px-5 py-5 text-left group cursor-pointer sm:px-8 md:py-6"
      >
        <h3 className="font-bold text-base md:text-lg font-space text-white group-hover:text-[#FF5A5F] transition-colors pr-4">
          {question}
        </h3>
        <div
          className={`w-8 h-8 rounded-full flex items-center justify-center border transition-all shrink-0 ${
            isOpen
              ? 'bg-[#D9363E] border-[#D9363E] rotate-180 text-white'
              : 'border-white/10 bg-white/5 text-zinc-400 group-hover:text-white'
          }`}
        >
          <ChevronDown className="w-4 h-4" />
        </div>
      </button>
      <div id={panelId} aria-labelledby={buttonId} hidden={!isOpen} className="panel-in">
        <div className="px-5 sm:px-8 pb-6 text-zinc-300 text-base leading-[1.75] border-t border-white/5 pt-4">
          {answer}
        </div>
      </div>
    </div>
  )
}
