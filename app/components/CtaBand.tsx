import Link from 'next/link';
import { ArrowRight, ShieldCheck } from 'lucide-react';

/** Shared conversion block: free audit first, pilot second, USP always. */
export default function CtaBand() {
  return (
    <section className="border-t border-white/5 bg-[#090A0F] px-4 py-16">
      <div className="mx-auto max-w-4xl rounded-3xl border border-white/10 bg-[#111318] p-6 text-center sm:p-10">
        <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold text-emerald-400">
          <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
          Your users&rsquo; data will not leave Europe
        </p>
        <h2 className="font-space text-2xl font-black tracking-tight text-white sm:text-4xl">
          Start With a Free Written Audit
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-zinc-400">
          Send us your website. Within 24 hours you get a written audit naming where your
          enquiries stall and the one automation we would build first — free, no call, no
          obligation. If it makes sense, the pilot is a fixed $499, live in 7 days, 50%
          upfront and 50% only on delivery.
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
            href="/demo"
            className="flex min-h-12 w-full items-center justify-center rounded-full border border-white/10 bg-white/5 px-8 py-3.5 font-bold text-white transition-colors hover:bg-white/10 sm:w-auto"
          >
            See the live demo
          </Link>
        </div>
        <p className="mt-5 text-xs text-zinc-500">
          Prefer email?{' '}
          <a href="mailto:support@clickrunclaw.com" className="font-semibold text-[#FF5A5F] hover:underline">
            support@clickrunclaw.com
          </a>
        </p>
      </div>
    </section>
  );
}
