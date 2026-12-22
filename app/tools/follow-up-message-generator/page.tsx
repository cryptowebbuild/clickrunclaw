import type { Metadata } from 'next';
import Link from 'next/link';
import StaticHeader from '@/app/components/StaticHeader';
import Footer from '@/app/components/Footer';
import CtaBand from '@/app/components/CtaBand';
import FollowUpGenerator from '@/components/tools/FollowUpGenerator';
import { pageMetadata, SITE } from '@/lib/site';

export const metadata: Metadata = pageMetadata({
  title: 'Follow-Up Message Generator — Free Enquiry Templates | ClickRunClaw',
  description:
    'Free follow-up message templates for small businesses: instant first reply, gentle follow-up, quote follow-up, polite close. Copy and personalise in seconds, no sign-up.',
  path: '/tools/follow-up-message-generator',
});

const FAQS = [
  {
    q: 'When should each follow-up be sent?',
    a: 'The first reply within minutes of the enquiry. The gentle follow-up after about two days of silence. The quote follow-up a few days after sending a quote. The polite close after about a week — it often gets the reply the earlier messages did not.',
  },
  {
    q: 'Can I use these templates for email and WhatsApp?',
    a: 'Yes. They are written to work in both. Keep them short on WhatsApp, add your usual sign-off on email, and always respect opt-outs immediately.',
  },
  {
    q: 'How many follow-ups is too many?',
    a: 'For a new enquiry, two to three polite follow-ups plus a final close is a sensible ceiling. Anyone who says no, or asks to stop, is never contacted again.',
  },
  {
    q: 'Can these messages be sent automatically?',
    a: 'Yes — that is the $499 enquiry-to-CRM pilot: instant first reply, structured intake, CRM logging, and timed follow-up, live in 7 days on a European server. Your users\' data will not leave Europe.',
  },
];

export default function GeneratorPage() {
  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: 'Follow-Up Message Generator',
      url: `${SITE.url}/tools/follow-up-message-generator`,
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
            Follow-Up Message Generator
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-base leading-relaxed text-zinc-400 sm:text-lg">
            Four ready-to-copy messages that win back silent enquiries: instant first
            reply, gentle follow-up, quote follow-up, and a polite close. Pick your
            industry, add your business name, copy, send.
          </p>
        </section>

        <section className="px-4 pb-16">
          <div className="mx-auto max-w-6xl">
            <FollowUpGenerator />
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
              See what slow replies may cost with the{' '}
              <Link href="/tools/lost-enquiries-calculator" className="font-semibold text-[#FF5A5F] hover:underline">
                lost enquiries calculator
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
