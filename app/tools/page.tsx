import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Calculator, MessageSquareText } from 'lucide-react';
import StaticHeader from '@/app/components/StaticHeader';
import Footer from '@/app/components/Footer';
import CtaBand from '@/app/components/CtaBand';
import { pageMetadata, SITE } from '@/lib/site';
import { INDUSTRIES } from '@/lib/industries';

export const metadata: Metadata = pageMetadata({
  title: 'Free Enquiry Tools for Small Businesses | ClickRunClaw',
  description:
    'Free tools for EU small businesses: lost-enquiries cost calculator and follow-up message generator. Honest example maths, no sign-up. Your users\' data will not leave Europe.',
  path: '/tools',
});

const TOOLS = [
  {
    href: '/tools/lost-enquiries-calculator',
    icon: Calculator,
    title: 'Lost Enquiries Cost Calculator',
    body: 'See what slow replies may be costing you each month — example maths on your own numbers, no invented statistics, no sign-up.',
  },
  {
    href: '/tools/follow-up-message-generator',
    icon: MessageSquareText,
    title: 'Follow-Up Message Generator',
    body: 'Ready-to-copy first-reply and follow-up templates for clinics, hospitality, trades, and general businesses. Personalise in seconds.',
  },
];

export default function ToolsPage() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Free Enquiry Tools for Small Businesses',
    url: `${SITE.url}/tools`,
    publisher: { '@id': `${SITE.url}/#organization` },
    hasPart: TOOLS.map((tool) => ({
      '@type': 'WebApplication',
      name: tool.title,
      url: `${SITE.url}${tool.href}`,
      applicationCategory: 'BusinessApplication',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    })),
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#090A0F] text-zinc-100">
      <StaticHeader />
      <main id="main">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
        <section className="mx-auto max-w-4xl px-4 pb-12 pt-12 text-center sm:pt-16">
          <h1 className="font-space text-[2rem] font-black leading-[1.1] tracking-tight text-white sm:text-5xl">
            Free Enquiry Tools for Small Businesses
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-base leading-relaxed text-zinc-400 sm:text-lg">
            Practical, honest tools for owners who lose enquiries to slow replies. No
            sign-up, no invented statistics — your numbers, your templates. When you want
            the follow-up to happen automatically, the $499 pilot builds it in 7 days, on
            a European server.
          </p>
        </section>

        <section className="px-4 pb-16">
          <div className="mx-auto grid max-w-5xl gap-4 sm:grid-cols-2">
            {TOOLS.map((tool) => (
              <Link
                key={tool.href}
                href={tool.href}
                className="group rounded-3xl border border-white/10 bg-[#111318] p-6 transition-colors hover:border-[#FF5A5F]/40 sm:p-8"
              >
                <tool.icon className="h-8 w-8 text-[#FF5A5F]" aria-hidden="true" />
                <h2 className="mt-4 font-space text-xl font-black text-white">{tool.title}</h2>
                <p className="mt-3 text-[15px] leading-[1.75] text-zinc-400">{tool.body}</p>
                <span className="mt-5 flex min-h-11 items-center gap-2 font-bold text-[#FF5A5F]">
                  Open the free tool
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        <section className="border-t border-white/5 px-4 py-16">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="font-space text-3xl font-black tracking-tight text-white">
              Automation by Industry
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-zinc-400">
              How enquiry automation works for your kind of business — honest scope,
              fixed $499 pilot, data stays in Europe.
            </p>
            <nav aria-label="Industries" className="mt-8 flex flex-wrap justify-center gap-2">
              {INDUSTRIES.map((industry) => (
                <Link
                  key={industry.slug}
                  href={`/${industry.slug}`}
                  className="flex min-h-11 items-center rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-zinc-300 transition-colors hover:bg-white/10 hover:text-white"
                >
                  {industry.name}
                </Link>
              ))}
            </nav>
          </div>
        </section>

        <CtaBand />
      </main>
      <Footer />
    </div>
  );
}
