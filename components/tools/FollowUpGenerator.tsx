'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Check, Copy } from 'lucide-react';

const INDUSTRIES = [
  { id: 'clinic', label: 'Clinic / dental' },
  { id: 'hospitality', label: 'Hotel / restaurant / venue' },
  { id: 'trades', label: 'Trades / home services' },
  { id: 'general', label: 'General business' },
] as const;

type IndustryId = (typeof INDUSTRIES)[number]['id'];

function templates(industry: IndustryId, business: string, name: string) {
  const biz = business.trim() || '[Your Business]';
  const person = name.trim() ? ` ${name.trim()}` : '';
  const detail: Record<IndustryId, string> = {
    clinic: 'the treatment you asked about and the times that suit you',
    hospitality: 'your dates, party size, and what you are planning',
    trades: 'the job, your location, and when you need it done',
    general: 'what you need and your timeline',
  };
  return [
    {
      title: '1. Instant first reply (send within minutes)',
      body: `Hello${person}, thank you for contacting ${biz}. We have received your enquiry and a member of our team will reply in full shortly. To help us answer faster, could you confirm ${detail[industry]}? If anything is urgent, reply to this message and we will prioritise it.`,
    },
    {
      title: '2. Gentle follow-up (2 days, no reply)',
      body: `Hello${person}, just following up on your enquiry to ${biz}. We would still love to help — is this something you would like us to quote or book for you? A quick yes or no is fine, and we will take it from there.`,
    },
    {
      title: '3. Quote follow-up (after sending a quote)',
      body: `Hello${person}, checking in on the quote we sent from ${biz}. Does it cover everything you need, or would you like us to adjust anything? We can hold your preferred slot while you decide — just reply and let us know.`,
    },
    {
      title: '4. Final polite close (7 days, no reply)',
      body: `Hello${person}, we have not heard back, so we will close your enquiry for now to avoid bothering you. If you still need help later, reply to this message any time and ${biz} will pick it straight back up. Thank you for considering us.`,
    },
  ];
}

export default function FollowUpGenerator() {
  const [industry, setIndustry] = useState<IndustryId>('general');
  const [business, setBusiness] = useState('');
  const [name, setName] = useState('');
  const [copied, setCopied] = useState<string | null>(null);

  const items = useMemo(() => templates(industry, business, name), [industry, business, name]);

  async function copy(title: string, body: string) {
    try {
      await navigator.clipboard.writeText(body);
      setCopied(title);
      window.setTimeout(() => setCopied(null), 2000);
    } catch {
      setCopied(null);
    }
  }

  return (
    <div>
      <div className="grid gap-5 rounded-3xl border border-white/10 bg-[#111318] p-6 sm:grid-cols-3 sm:p-8">
        <div>
          <label htmlFor="industry" className="block text-sm font-bold text-white">
            Your industry
          </label>
          <select
            id="industry"
            value={industry}
            onChange={(event) => setIndustry(event.target.value as IndustryId)}
            className="mt-2 min-h-12 w-full rounded-xl border border-white/10 bg-[#090A0F] px-4 py-3 text-base text-white focus:border-[#FF5A5F] focus:outline-none focus:ring-1 focus:ring-[#FF5A5F]"
          >
            {INDUSTRIES.map((item) => (
              <option key={item.id} value={item.id}>
                {item.label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="business" className="block text-sm font-bold text-white">
            Business name
          </label>
          <input
            id="business"
            type="text"
            value={business}
            onChange={(event) => setBusiness(event.target.value)}
            placeholder="e.g. Bright Dental"
            className="mt-2 min-h-12 w-full rounded-xl border border-white/10 bg-[#090A0F] px-4 py-3 text-base text-white placeholder-zinc-500 focus:border-[#FF5A5F] focus:outline-none focus:ring-1 focus:ring-[#FF5A5F]"
          />
        </div>
        <div>
          <label htmlFor="customer" className="block text-sm font-bold text-white">
            Customer first name (optional)
          </label>
          <input
            id="customer"
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="e.g. Anna"
            className="mt-2 min-h-12 w-full rounded-xl border border-white/10 bg-[#090A0F] px-4 py-3 text-base text-white placeholder-zinc-500 focus:border-[#FF5A5F] focus:outline-none focus:ring-1 focus:ring-[#FF5A5F]"
          />
        </div>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        {items.map((item) => (
          <article key={item.title} className="rounded-3xl border border-white/10 bg-[#111318] p-6">
            <div className="flex items-start justify-between gap-4">
              <h2 className="font-space text-base font-bold text-white">{item.title}</h2>
              <button
                type="button"
                onClick={() => copy(item.title, item.body)}
                className="flex min-h-11 shrink-0 items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                {copied === item.title ? (
                  <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                ) : (
                  <Copy className="h-4 w-4" aria-hidden="true" />
                )}
                {copied === item.title ? 'Copied' : 'Copy'}
              </button>
            </div>
            <p className="mt-4 whitespace-pre-line text-[15px] leading-[1.75] text-zinc-300">
              {item.body}
            </p>
          </article>
        ))}
      </div>

      <div className="mt-8 rounded-3xl border border-[#FF5A5F]/20 bg-[#111318] p-6 text-center sm:p-8">
        <h2 className="font-space text-xl font-black text-white">
          Want these sent automatically?
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-[15px] leading-relaxed text-zinc-400">
          That is exactly what the $499 pilot builds: instant first reply, structured
          intake, CRM logging, and follow-up that actually happens — live in 7 days, on a
          European server. Your users&rsquo; data will not leave Europe.
        </p>
        <Link
          href="/#contact"
          className="mx-auto mt-6 flex min-h-12 w-full max-w-md items-center justify-center gap-2 rounded-full bg-[#D9363E] px-8 py-3.5 font-bold text-white transition-colors hover:bg-[#C22E35]"
        >
          Get my free written audit
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
