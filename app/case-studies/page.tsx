import React from 'react';
import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/site';
import Link from 'next/link';
import Image from 'next/image';
import {
  TrendingUp,
  Clock,
  DollarSign,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Server,
  Sparkles,
  BarChart3,
  Building2,
  Globe2,
} from 'lucide-react';

import StaticHeader from '@/app/components/StaticHeader';
import Footer from '@/app/components/Footer';

export const metadata: Metadata = pageMetadata({
  title: "Example workflows | ClickRunClaw",
  description: "Example automation workflows we build: enquiry-to-CRM in 7 days, invoice extraction with human approval, instant order-tracking answers. Labelled examples, not client results.",
  path: "/case-studies",
});

const CASE_STUDIES = [
  {
    id: 'fintech-invoice-frankfurt',
    region: 'Example workflow',
    flag: '🇩🇪',
    industry: 'Finance operations',
    title: 'Invoice Extraction With Human Approval Before Payment',
    challenge:
      'Example problem: invoices arrive as PDFs by email, and someone re-types every line into a spreadsheet or accounting tool, then checks totals and VAT by hand. Slow, and one typo can mean a wrong payment.',
    solution:
      'What we build: an automation that reads each invoice, extracts vendor, date, line items, VAT and total, checks them against your rules, and queues anything uncertain for a human. Nothing is paid automatically — a person approves every payment.',
    metrics: [
      { label: 'Pilot Scope', value: '7 days', icon: Clock, note: 'One workflow, live and tested' },
      { label: 'We Measure', value: 'Accuracy', icon: TrendingUp, note: 'Extraction accuracy on your real invoices' },
      { label: 'Pilot Price', value: '$499', icon: DollarSign, note: '50% upfront, 50% on delivery' },
      { label: 'Safety Rule', value: 'Human OK', icon: ShieldCheck, note: 'No payment without human approval' },
    ],
    architecture: [
      'Inbound Secure Webhook / IMAP Listener',
      'PII Redaction & SHA-256 Checksum Validation',
      'Local OCR & Multi-Currency Table Extractor',
      'ERP Two-Way Matching Engine & Slack Approval Gate',
    ],
    recommendedTier: 'growth',
  },
  {
    id: 'ecommerce-triage-stockholm',
    region: 'Example workflow',
    flag: '🇸🇪',
    industry: 'E-commerce support',
    title: 'Instant Answers to Order-Tracking and Return Questions',
    challenge:
      'Example problem: most support messages ask the same three things — where is my order, how do I return this, can I change the size. Customers wait hours for an answer your store data already knows.',
    solution:
      'What we build: an agent connected to your store that verifies the order, answers tracking and return questions instantly from real order data, and hands anything unusual to a human with a summary. It only uses answers you approve.',
    metrics: [
      { label: 'First Reply', value: 'Instant', icon: Clock, note: 'Day, night and weekends' },
      { label: 'We Measure', value: 'Resolved', icon: TrendingUp, note: 'Share of routine questions closed automatically' },
      { label: 'Pilot Price', value: '$499', icon: Sparkles, note: '50% upfront, 50% on delivery' },
      { label: 'Pilot Scope', value: '7 days', icon: BarChart3, note: 'One workflow, live and tested' },
    ],
    architecture: [
      'Zendesk Webhook & Native Language Detector (sv/da/no/en)',
      'Shopify Customer & Order Verification API',
      'DHL Express / PostNord Return Label Generator',
      'Human Escalation Triage with Summarized Context',
    ],
    recommendedTier: 'growth',
  },
  {
    id: 'b2b-saas-amsterdam',
    region: 'Example workflow',
    flag: '🇳🇱',
    industry: 'Sales enquiries',
    title: 'Every Enquiry Answered in Minutes and Saved to Your CRM',
    challenge:
      'Example problem: an enquiry arrives at 21:00, nobody sees it until the next morning, and by then the customer has already bought from whoever replied first. The lead was never even written down.',
    solution:
      'What we build: the moment an enquiry arrives, the customer gets an instant reply, answers your qualification questions, and the lead is saved to your CRM or sheet while you get an immediate alert. This is the exact workflow in our $499 pilot.',
    metrics: [
      { label: 'First Reply', value: 'Minutes', icon: Clock, note: 'Even outside working hours' },
      { label: 'We Measure', value: 'Reply time', icon: TrendingUp, note: 'And how many enquiries get qualified' },
      { label: 'Pilot Price', value: '$499', icon: DollarSign, note: '50% upfront, 50% on delivery' },
      { label: 'Enquiry Saved', value: 'Every one', icon: ShieldCheck, note: 'Each enquiry lands in your CRM or sheet' },
    ],
    architecture: [
      'Next.js High-Speed Webhook Ingest',
      'Apollo & Clearbit Firmographic Enricher',
      'Custom LLM Industry Personalizer & Sandbox Builder',
      'HubSpot Deal Automation & Instant Slack Rep Notification',
    ],
    recommendedTier: 'starter',
  },
];

const pageSchema = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'Example automation workflows (labelled examples, not client results)',
  url: 'https://clickrunclaw.com/case-studies',
  itemListElement: CASE_STUDIES.map((cs, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    item: {
      '@type': 'CreativeWork',
      name: `Example workflow: ${cs.title}`,
      description: cs.challenge,
      url: `https://clickrunclaw.com/case-studies#${cs.id}`,
    },
  })),
};

export default function CaseStudiesPage() {
  return (
    <div className="min-h-screen bg-[#090A0F] text-zinc-100 selection:bg-[#FF5A5F]/30 selection:text-white font-sans relative overflow-x-hidden">
      {/* Background Dots */}
      <div className="fixed inset-0 z-0 pointer-events-none opacity-25">
        <div className="absolute inset-0 bg-grid-dots [mask-image:radial-gradient(ellipse_at_center,white,transparent_75%)]" />
      </div>

      <StaticHeader />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }} />

      <main id="main" className="relative z-10 pt-16 pb-24">
        {/* ============================================================ */}
        {/* HERO SECTION                                                */}
        {/* ============================================================ */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 text-center pt-8 pb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FF5A5F]/10 border border-[#FF5A5F]/20 text-[#FF5A5F] text-xs font-semibold uppercase tracking-wider mb-6">
            <BarChart3 className="w-3.5 h-3.5" />
            <span>Example Workflows — Honestly Labelled</span>
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-black font-space text-white tracking-tight leading-[1.1] max-w-4xl mx-auto mb-6">
            What We Build, Step by Step. <br className="hidden sm:block" />
            <span className="text-[#FF5A5F]">Examples, Not Invented Results.</span>
          </h1>

          <p className="text-lg text-zinc-400 max-w-2xl mx-auto font-normal leading-relaxed mb-10">
            We are a new studio, so we will not show you fake client logos or invented savings. These are the exact workflows we build, what each one does, and what we measure during your $499 pilot before you commit to anything bigger.
          </p>

          {/* Quick Aggregate Stats Banner */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 text-center">
              <div className="text-3xl font-black font-space text-white">7 Days</div>
              <div className="text-xs text-zinc-400 mt-1 font-medium">Turnaround to Live Prod</div>
            </div>
            <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 text-center">
              <div className="text-3xl font-black font-space text-emerald-400">$499</div>
              <div className="text-xs text-zinc-400 mt-1 font-medium">Fixed Pilot, 50/50 Payment</div>
            </div>
            <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 text-center">
              <div className="text-3xl font-black font-space text-white">Free</div>
              <div className="text-xs text-zinc-400 mt-1 font-medium">Written Audit Before You Pay</div>
            </div>
            <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 text-center">
              <div className="text-3xl font-black font-space text-[#FF5A5F]">100%</div>
              <div className="text-xs text-zinc-400 mt-1 font-medium">Data handling agreed in writing</div>
            </div>
          </div>
        </section>

        {/* ============================================================ */}
        {/* EXAMPLE WORKFLOWS LIST                                           */}
        {/* ============================================================ */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 space-y-16">
          {CASE_STUDIES.map((cs, idx) => (
            <article key={cs.id} id={cs.id}
              className="bg-gradient-to-b from-[#0D1117] to-[#090A0F] border border-white/10 rounded-3xl p-5 sm:p-8 lg:p-12 shadow-2xl relative overflow-hidden backdrop-blur-xl"
            >
              {/* Glow Accent */}
              <div
                className={`absolute top-0 right-0 w-96 h-96 rounded-full blur-[110px] pointer-events-none ${
                  idx === 0
                    ? 'bg-[#FF5A5F]/10'
                    : idx === 1
                    ? 'bg-emerald-500/10'
                    : 'bg-blue-500/10'
                }`}
              />

              <div className="relative z-10 space-y-8">
                {/* Meta Header */}
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{cs.flag}</span>
                    <div>
                      <div className="text-xs font-mono uppercase tracking-wider text-[#FF5A5F] font-bold">
                        {cs.region}
                      </div>
                      <div className="text-xs text-zinc-400">{cs.industry}</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-xs font-mono px-3 py-1 rounded-full bg-white/5 border border-white/10 text-zinc-300">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Example blueprint — built to order</span>
                  </div>
                </div>

                {/* Title */}
                <h2 className="text-2xl sm:text-4xl font-black font-space text-white tracking-tight leading-snug">
                  {cs.title}
                </h2>

                {/* Challenge & Solution Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm leading-relaxed">
                  <div className="space-y-3 bg-white/[0.02] p-6 rounded-2xl border border-white/5">
                    <div className="text-xs font-mono uppercase tracking-wider text-rose-400 font-bold flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-rose-400" />
                      <span>The Challenge</span>
                    </div>
                    <p className="text-zinc-300 font-normal">{cs.challenge}</p>
                  </div>

                  <div className="space-y-3 bg-white/[0.02] p-6 rounded-2xl border border-white/5">
                    <div className="text-xs font-mono uppercase tracking-wider text-emerald-400 font-bold flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-emerald-400" />
                      <span>The Solution</span>
                    </div>
                    <p className="text-zinc-300 font-normal">{cs.solution}</p>
                  </div>
                </div>

                {/* Metrics Highlight Cards */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  {cs.metrics.map((m) => {
                    const Icon = m.icon;
                    return (
                      <div
                        key={m.label}
                        className="bg-black/40 border border-white/10 p-5 rounded-2xl space-y-2 shadow-inner"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-400">
                            {m.label}
                          </span>
                          <Icon className="w-4 h-4 text-[#FF5A5F]" />
                        </div>
                        <div className="text-3xl font-black font-space text-white">
                          {m.value}
                        </div>
                        <div className="text-[11px] text-zinc-400 font-medium leading-tight">
                          {m.note}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Architecture Flow */}
                <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 space-y-3">
                  <div className="text-xs font-mono uppercase tracking-wider text-zinc-400 font-bold">
                    How the workflow runs:
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                    {cs.architecture.map((step, sIdx) => (
                      <div
                        key={step}
                        className="p-3 rounded-xl bg-white/[0.03] border border-white/5 flex items-start gap-2.5 text-xs text-zinc-300"
                      >
                        <span className="w-5 h-5 rounded-full bg-[#FF5A5F]/20 text-[#FF5A5F] flex items-center justify-center font-mono font-bold text-[10px] shrink-0 mt-0.5">
                          {sIdx + 1}
                        </span>
                        <span className="leading-snug">{step}</span>
                      </div>
                    ))}
                  </div>
                </div>


                {/* Bottom Card CTA */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-white/10">
                  <div className="text-xs text-zinc-400">
                    Want this workflow built for your business in 7 days?
                  </div>
                  <Link
                    href={`/?tier=${cs.recommendedTier}#contact`}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#D9363E] hover:bg-[#C22E35] text-white font-bold text-xs uppercase tracking-wider transition-all shadow-md hover:shadow-[#FF5A5F]/30 group"
                  >
                    <span>Start With the Free Audit</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </section>

        {/* ============================================================ */}
        {/* BOTTOM GLOBAL CALLOUT                                       */}
        {/* ============================================================ */}
        <section className="max-w-4xl mx-auto px-4 sm:px-6 pt-20 text-center">
          <div className="p-10 rounded-3xl bg-gradient-to-b from-white/[0.05] to-white/[0.01] border border-white/10 space-y-6">
            <h3 className="text-2xl sm:text-4xl font-black font-space text-white tracking-tight">
              Ready to Stop Losing Enquiries?
            </h3>
            <p className="text-sm text-zinc-400 max-w-xl mx-auto leading-relaxed">
              Tell us where enquiries or repetitive work pile up. Within 24 hours you get a written audit naming one specific automation for your business — free, no call, no obligation.
            </p>
            <div className="pt-2">
              <Link
                href="/#contact"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[#D9363E] hover:bg-[#C22E35] text-white font-bold text-sm uppercase tracking-wider transition-all shadow-xl shadow-[#FF5A5F]/20 hover:scale-105"
              >
                <Sparkles className="w-4 h-4" />
                <span>Get the Free Written Audit</span>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
