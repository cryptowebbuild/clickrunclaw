import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import StaticHeader from '@/app/components/StaticHeader';
import Footer from '@/app/components/Footer';
import CtaBand from '@/app/components/CtaBand';
import { INDUSTRIES, getIndustry } from '@/lib/industries';
import { pageMetadata, SITE } from '@/lib/site';

export const dynamicParams = false;

export function generateStaticParams() {
  return INDUSTRIES.map((industry) => ({ slug: industry.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const industry = getIndustry(slug);
  if (!industry) return {};
  return pageMetadata({
    title: industry.title,
    description: industry.description,
    path: `/${industry.slug}`,
  });
}

export default async function IndustryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const industry = getIndustry(slug);
  if (!industry) notFound();

  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: industry.h1,
      description: industry.description,
      provider: { '@id': `${SITE.url}/#organization` },
      areaServed: ['European Union', 'United Kingdom', 'Switzerland', 'Norway'],
      offers: {
        '@type': 'Offer',
        name: 'Enquiry-to-CRM Automation Pilot',
        price: '499',
        priceCurrency: 'USD',
        description:
          'One enquiry workflow live in 7 days, 50% upfront and 50% on delivery, credited toward a full package. Your users data will not leave Europe.',
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: industry.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.q,
        acceptedAnswer: { '@type': 'Answer', text: faq.a },
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE.url },
        { '@type': 'ListItem', position: 2, name: industry.name, item: `${SITE.url}/${industry.slug}` },
      ],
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
        <section className="mx-auto max-w-4xl px-4 pb-14 pt-12 text-center sm:pt-16">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.14em] text-[#FF5A5F]">
            {industry.name}
          </p>
          <h1 className="font-space text-[2rem] font-black leading-[1.1] tracking-tight text-white sm:text-5xl">
            {industry.h1}
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-base leading-relaxed text-zinc-400 sm:text-lg">
            {industry.intro}
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/#contact"
              className="flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#D9363E] px-8 py-3.5 font-bold text-white transition-colors hover:bg-[#C22E35] sm:w-auto"
            >
              Get my free written audit
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/tools/lost-enquiries-calculator"
              className="flex min-h-12 w-full items-center justify-center rounded-full border border-white/10 bg-white/5 px-8 py-3.5 font-bold text-white transition-colors hover:bg-white/10 sm:w-auto"
            >
              Calculate lost enquiries
            </Link>
          </div>
        </section>

        <section className="border-t border-white/5 px-4 py-16">
          <div className="mx-auto max-w-6xl">
            <h2 className="text-center font-space text-3xl font-black tracking-tight text-white">
              Where Enquiries Are Lost
            </h2>
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {industry.pains.map((pain) => (
                <article
                  key={pain.title}
                  className="rounded-2xl border border-white/10 bg-[#111318] p-6"
                >
                  <h3 className="font-space text-lg font-bold text-white">{pain.title}</h3>
                  <p className="mt-3 text-[15px] leading-[1.75] text-zinc-400">{pain.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-white/5 px-4 py-16">
          <div className="mx-auto max-w-4xl">
            <h2 className="text-center font-space text-3xl font-black tracking-tight text-white">
              What We Build for You
            </h2>
            <ol className="mt-10 space-y-4">
              {industry.workflow.map((item, index) => (
                <li
                  key={item.step}
                  className="flex gap-4 rounded-2xl border border-white/10 bg-[#111318] p-6"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#D9363E] font-space text-sm font-black text-white">
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="font-space text-lg font-bold text-white">{item.step}</h3>
                    <p className="mt-2 text-[15px] leading-[1.75] text-zinc-400">{item.body}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-8 flex items-start gap-2 text-[15px] leading-relaxed text-zinc-400">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" aria-hidden="true" />
              <span>
                Fixed $499 pilot, live in 7 days, 50% upfront and 50% only on delivery,
                credited toward a full package. You own the code, workflows, and data.
                See <Link href="/pricing" className="font-semibold text-[#FF5A5F] hover:underline">pricing</Link>{' '}
                or try the <Link href="/demo" className="font-semibold text-[#FF5A5F] hover:underline">live demo</Link> first.
              </span>
            </p>
          </div>
        </section>

        <section className="border-t border-white/5 px-4 py-16">
          <div className="mx-auto max-w-4xl">
            <h2 className="text-center font-space text-3xl font-black tracking-tight text-white">
              Questions, Answered Honestly
            </h2>
            <div className="mt-10 space-y-4">
              {industry.faqs.map((faq) => (
                <article key={faq.q} className="rounded-2xl border border-white/10 bg-[#111318] p-6">
                  <h3 className="font-space text-lg font-bold text-white">{faq.q}</h3>
                  <p className="mt-3 text-[15px] leading-[1.75] text-zinc-400">{faq.a}</p>
                </article>
              ))}
            </div>
            <p className="mt-10 text-center text-[15px] text-zinc-400">
              Further reading:{' '}
              <Link
                href={`/blog/${industry.relatedBlog.slug}`}
                className="font-semibold text-[#FF5A5F] hover:underline"
              >
                {industry.relatedBlog.title}
              </Link>
            </p>
            <nav aria-label="Other industries" className="mt-8 flex flex-wrap justify-center gap-2">
              {INDUSTRIES.filter((other) => other.slug !== industry.slug).map((other) => (
                <Link
                  key={other.slug}
                  href={`/${other.slug}`}
                  className="flex min-h-11 items-center rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-zinc-300 transition-colors hover:bg-white/10 hover:text-white"
                >
                  {other.name}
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
