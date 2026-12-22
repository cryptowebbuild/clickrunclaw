import type { Metadata } from 'next';
import Link from 'next/link';
import StaticHeader from '@/app/components/StaticHeader';
import Footer from '@/app/components/Footer';
import CtaBand from '@/app/components/CtaBand';
import LostEnquiriesCalculator from '@/components/tools/LostEnquiriesCalculator';
import { pageMetadata, SITE } from '@/lib/site';

export const metadata: Metadata = pageMetadata({
  title: 'Lost Enquiries Cost Calculator — What Slow Replies Cost You | ClickRunClaw',
  description:
    'Free calculator: estimate the monthly cost of slow enquiry replies using your own numbers. Honest example maths, no sign-up, no invented statistics.',
  path: '/tools/lost-enquiries-calculator',
});

const FAQS = [
  {
    q: 'How does this calculator work?',
    a: 'It multiplies your own inputs: monthly enquiries, the share answered slowly, the share of those you estimate you lose, your close rate, and your average customer value. It is example arithmetic, not an industry statistic or a promise.',
  },
  {
    q: 'What counts as a slow reply?',
    a: 'Any enquiry that waits hours, overnight, or until the next working day for a first response. Evenings and weekends count — that is when many customers enquire, and when competitors who reply instantly win the work.',
  },
  {
    q: 'What if my numbers look small?',
    a: 'Then automation may not be your first priority, and the free written audit will say so honestly. If the number is larger than a fixed $499 pilot, instant first replies usually pay for themselves quickly.',
  },
  {
    q: 'How do I stop losing enquiries?',
    a: 'Answer instantly, collect structured details, log every lead, and follow up automatically. That is the $499 enquiry-to-CRM pilot: live in 7 days, 50% upfront and 50% on delivery, on a European server — your users\' data will not leave Europe.',
  },
];

export default function CalculatorPage() {
  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: 'Lost Enquiries Cost Calculator',
      url: `${SITE.url}/tools/lost-enquiries-calculator`,
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      publisher: { '@id': `${SITE.url}/#organization` },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: FAQS.map((faq) => ({
        '@type': 'Question',
        name: faq.q,
        acceptedAnswer: { '@type': 'Answer', text: faq.a },
      })),
    },
  ];

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#090A0F] text-zinc-100">
      <StaticHeader />
      <main id="main">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
        <section className="mx-auto max-w-4xl px-4 pb-12 pt-12 text-center sm:pt-16">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.14em] text-[#FF5A5F]">
            Free tool · No sign-up
          </p>
          <h1 className="font-space text-[2rem] font-black leading-[1.1] tracking-tight text-white sm:text-5xl">
            Lost Enquiries Cost Calculator
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-base leading-relaxed text-zinc-400 sm:text-lg">
            What are slow replies costing you? Enter your own numbers and see the example
            maths instantly. No invented statistics, no email required — just your inputs,
            multiplied honestly.
          </p>
        </section>

        <section className="px-4 pb-16">
          <div className="mx-auto max-w-6xl">
            <LostEnquiriesCalculator />
          </div>
        </section>

        <section className="border-t border-white/5 px-4 py-16">
          <div className="mx-auto max-w-4xl">
            <h2 className="text-center font-space text-3xl font-black tracking-tight text-white">
              Questions, Answered Honestly
            </h2>
            <div className="mt-10 space-y-4">
              {FAQS.map((faq) => (
                <article key={faq.q} className="rounded-2xl border border-white/10 bg-[#111318] p-6">
                  <h3 className="font-space text-lg font-bold text-white">{faq.q}</h3>
                  <p className="mt-3 text-[15px] leading-[1.75] text-zinc-400">{faq.a}</p>
                </article>
              ))}
            </div>
            <p className="mt-10 text-center text-[15px] text-zinc-400">
              Next step:{' '}
              <Link href="/tools/follow-up-message-generator" className="font-semibold text-[#FF5A5F] hover:underline">
                free follow-up message templates
              </Link>{' '}
              or read{' '}
              <Link
                href="/blog/website-enquiry-follow-up-automation-small-business"
                className="font-semibold text-[#FF5A5F] hover:underline"
              >
                how enquiry follow-up automation works
              </Link>
              .
            </p>
          </div>
        </section>

        <CtaBand />
      </main>
      <Footer />
    </div>
  );
}
