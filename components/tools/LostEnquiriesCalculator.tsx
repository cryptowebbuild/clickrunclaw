'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

/**
 * Honest example maths only: every output is arithmetic on the visitor's
 * own inputs. No industry statistics, no invented benchmarks.
 */
export default function LostEnquiriesCalculator() {
  const [enquiries, setEnquiries] = useState(60);
  const [value, setValue] = useState(400);
  const [closeRate, setCloseRate] = useState(25);
  const [slowShare, setSlowShare] = useState(40);
  const [lostShare, setLostShare] = useState(30);

  const result = useMemo(() => {
    const slow = enquiries * (slowShare / 100);
    const lost = slow * (lostShare / 100);
    const lostCustomers = lost * (closeRate / 100);
    const lostRevenue = lostCustomers * value;
    return { slow, lost, lostCustomers, lostRevenue, yearly: lostRevenue * 12 };
  }, [enquiries, value, closeRate, slowShare, lostShare]);

  const fmt = (n: number) =>
    n.toLocaleString('en-GB', { maximumFractionDigits: n < 10 ? 1 : 0 });

  const fields = [
    {
      id: 'enquiries',
      label: 'Enquiries per month',
      hint: 'Website, email, phone, WhatsApp — all channels combined.',
      value: enquiries,
      set: setEnquiries,
      min: 1,
      max: 2000,
    },
    {
      id: 'value',
      label: 'Average customer value (€)',
      hint: 'What one new customer is worth to you, roughly.',
      value,
      set: setValue,
      min: 10,
      max: 50000,
    },
    {
      id: 'closeRate',
      label: 'Enquiries that become customers (%)',
      hint: 'Your honest close rate across all enquiries.',
      value: closeRate,
      set: setCloseRate,
      min: 1,
      max: 100,
    },
    {
      id: 'slowShare',
      label: 'Enquiries answered slowly (%)',
      hint: 'Share that wait hours, overnight, or until the next working day.',
      value: slowShare,
      set: setSlowShare,
      min: 0,
      max: 100,
    },
    {
      id: 'lostShare',
      label: 'Slow enquiries you probably lose (%)',
      hint: 'Your estimate of slow replies that book with a competitor instead.',
      value: lostShare,
      set: setLostShare,
      min: 0,
      max: 100,
    },
  ];

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="space-y-5 rounded-3xl border border-white/10 bg-[#111318] p-6 sm:p-8">
        {fields.map((field) => (
          <div key={field.id}>
            <label htmlFor={field.id} className="block text-sm font-bold text-white">
              {field.label}
            </label>
            <p className="mt-1 text-xs leading-relaxed text-zinc-500">{field.hint}</p>
            <input
              id={field.id}
              type="number"
              inputMode="numeric"
              min={field.min}
              max={field.max}
              value={field.value}
              onChange={(event) => {
                const next = Number(event.target.value);
                if (Number.isFinite(next)) {
                  field.set(Math.min(field.max, Math.max(0, next)));
                }
              }}
              className="mt-2 min-h-12 w-full rounded-xl border border-white/10 bg-[#090A0F] px-4 py-3 text-base text-white focus:border-[#FF5A5F] focus:outline-none focus:ring-1 focus:ring-[#FF5A5F]"
            />
          </div>
        ))}
      </div>

      <div className="flex flex-col rounded-3xl border border-[#FF5A5F]/20 bg-[#111318] p-6 sm:p-8">
        <h2 className="font-space text-xl font-black text-white">Your example result</h2>
        <dl className="mt-6 space-y-4 text-[15px]">
          <div className="flex items-baseline justify-between gap-4 border-b border-white/5 pb-3">
            <dt className="text-zinc-400">Enquiries answered slowly / month</dt>
            <dd className="font-space text-lg font-bold text-white">{fmt(result.slow)}</dd>
          </div>
          <div className="flex items-baseline justify-between gap-4 border-b border-white/5 pb-3">
            <dt className="text-zinc-400">Probably lost to slow replies / month</dt>
            <dd className="font-space text-lg font-bold text-white">{fmt(result.lost)}</dd>
          </div>
          <div className="flex items-baseline justify-between gap-4 border-b border-white/5 pb-3">
            <dt className="text-zinc-400">Lost customers / month</dt>
            <dd className="font-space text-lg font-bold text-white">{fmt(result.lostCustomers)}</dd>
          </div>
          <div className="flex items-baseline justify-between gap-4 border-b border-white/5 pb-3">
            <dt className="text-zinc-400">Example revenue at risk / month</dt>
            <dd className="font-space text-2xl font-black text-[#FF5A5F]">
              €{fmt(result.lostRevenue)}
            </dd>
          </div>
          <div className="flex items-baseline justify-between gap-4">
            <dt className="text-zinc-400">Example revenue at risk / year</dt>
            <dd className="font-space text-2xl font-black text-white">€{fmt(result.yearly)}</dd>
          </div>
        </dl>
        <p className="mt-6 text-xs leading-relaxed text-zinc-500">
          This is example maths on your own inputs, not a statistic or a promise. Change
          any number and the result changes. The free written audit works out where your
          enquiries actually stall, from your real setup.
        </p>
        <Link
          href="/#contact"
          className="mt-6 flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#D9363E] px-8 py-3.5 font-bold text-white transition-colors hover:bg-[#C22E35]"
        >
          Get my free written audit
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
        <p className="mt-4 text-center text-xs text-zinc-500">
          $499 pilot, live in 7 days. Your users&rsquo; data will not leave Europe.
        </p>
      </div>
    </div>
  );
}
