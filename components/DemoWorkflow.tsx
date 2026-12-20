'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';

/**
 * Live demo of the $499 enquiry-to-CRM pilot.
 * Honesty labels are load-bearing: example workflow, not a client result,
 * simulation in the browser, fictional business, nothing sent or stored.
 */

const DELAYS = [300, 1400, 2600, 3600, 4800, 6000];

const STEPS = [
  {
    when: 'Instantly',
    title: 'Enquiry received & logged',
    text: 'No enquiry sits unread in an inbox. It is captured the moment it arrives.',
  },
  {
    when: 'Within ~30 seconds',
    title: 'Personalised reply sent',
    text: "The customer hears back while they're still thinking about you — with their name, their request, and the next step.",
  },
  {
    when: 'Same minute',
    title: 'CRM record created',
    text: "Every lead saved in one place with source, service and status. Nothing lives only in someone's memory.",
  },
  {
    when: 'Same minute',
    title: 'Owner notified',
    text: 'You get a short alert wherever you actually look — email, Slack or Telegram.',
  },
  {
    when: '+24 hours, if no reply',
    title: 'Polite follow-up, automatically',
    text: 'Most quotes die from silence, not price. One gentle nudge goes out on its own; it stops the moment they reply.',
  },
  {
    when: 'After the job',
    title: 'Review request sent',
    text: 'When you mark the job done, a thank-you and review link go out while the good experience is fresh.',
  },
];

const SERVICES = [
  'Kitchen renovation quote',
  'Cabinet repair',
  'Worktop replacement',
  'Design consultation',
];

type Fields = { name: string; email: string; service: string; msg: string };

function SimTag({ children }: { children: React.ReactNode }) {
  return (
    <span className="ml-2 rounded-md border border-dashed border-white/25 px-2 py-0.5 align-middle text-[11px] text-zinc-400">
      {children}
    </span>
  );
}

export default function DemoWorkflow() {
  const [fields, setFields] = useState<Fields>({ name: '', email: '', service: '', msg: '' });
  const [errors, setErrors] = useState<Partial<Fields>>({});
  const [active, setActive] = useState(0);
  const [running, setRunning] = useState(false);
  const [submitted, setSubmitted] = useState<Fields | null>(null);
  const [time, setTime] = useState('');
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  function reset() {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    setActive(0);
    setRunning(false);
    setSubmitted(null);
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    reset();
    const errs: Partial<Fields> = {};
    if (!fields.name.trim()) errs.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(fields.email.trim()))
      errs.email = 'Please enter a valid email address.';
    if (!fields.service) errs.service = 'Please choose a service.';
    if (fields.msg.trim().length < 5) errs.msg = 'Please add a short message (at least 5 characters).';
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    const clean: Fields = {
      name: fields.name.trim(),
      email: fields.email.trim(),
      service: fields.service,
      msg: fields.msg.trim(),
    };
    setSubmitted(clean);
    setTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    setRunning(true);
    DELAYS.forEach((delay, i) => {
      timers.current.push(
        setTimeout(() => {
          setActive(i + 1);
          if (i === DELAYS.length - 1) setRunning(false);
        }, delay),
      );
    });
  }

  const firstName = submitted ? submitted.name.split(/\s+/)[0] : '';
  const serviceLower = submitted ? submitted.service.toLowerCase() : '';

  const previews: React.ReactNode[] = submitted
    ? [
        <div key="p1">
          <strong className="text-white">New enquiry captured</strong>
          <SimTag>simulation</SimTag>
          <br />
          {submitted.name} · {submitted.service}
          <br />
          <span className="text-zinc-400">&ldquo;{submitted.msg}&rdquo;</span>
        </div>,
        <div key="p2">
          <div className="mb-2 text-xs text-zinc-500">
            From: Harbour &amp; Pine Kitchens &lt;hello@harbourandpine.example&gt; · To:{' '}
            {submitted.email}
            <SimTag>simulated email</SimTag>
          </div>
          Hi {firstName},
          <br />
          <br />
          Thanks for getting in touch about <strong className="text-white">{serviceLower}</strong>.
          We&apos;ve received your message and a member of the team will come back with next steps
          shortly.
          <br />
          <br />
          Quick question so we can quote accurately: roughly when would you like the work done?
          <br />
          <br />— The Harbour &amp; Pine team
        </div>,
        <dl key="p3" className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1">
          <dt className="text-zinc-500">Name</dt>
          <dd className="font-semibold text-white">{submitted.name}</dd>
          <dt className="text-zinc-500">Email</dt>
          <dd className="break-words font-semibold text-white">{submitted.email}</dd>
          <dt className="text-zinc-500">Service</dt>
          <dd className="font-semibold text-white">{submitted.service}</dd>
          <dt className="text-zinc-500">Source</dt>
          <dd className="font-semibold text-white">Website form</dd>
          <dt className="text-zinc-500">Status</dt>
          <dd>
            <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-xs font-bold text-emerald-400">
              New lead
            </span>
          </dd>
          <dt className="text-zinc-500">Received</dt>
          <dd className="font-semibold text-white">Today, {time}</dd>
        </dl>,
        <div key="p4">
          <strong className="text-white">Owner alert</strong>
          <SimTag>simulation</SimTag>
          <br />
          🔔 New lead: {submitted.name} — {submitted.service}. Reply already sent; record is in the
          CRM.
        </div>,
        <div key="p5">
          <div className="mb-2 text-xs text-zinc-500">
            Scheduled automatically
            <SimTag>simulated email</SimTag>
          </div>
          Hi {firstName}, just checking you got our reply about {serviceLower}. Happy to answer any
          questions here — no rush.
          <br />
          <br />— The Harbour &amp; Pine team
        </div>,
        <div key="p6">
          <div className="mb-2 text-xs text-zinc-500">
            Sent when job marked done
            <SimTag>simulated email</SimTag>
          </div>
          Hi {firstName}, thanks for choosing Harbour &amp; Pine. If you&apos;re happy with the
          work, a short review would mean a lot to a small team like ours. [review link]
        </div>,
      ]
    : [];

  const inputCls =
    'w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-base text-white placeholder:text-zinc-500 focus:outline-2 focus:outline-amber-400';
  const labelCls = 'mt-4 mb-1.5 block text-sm font-semibold text-zinc-200';
  const errCls = 'mt-1 min-h-[18px] text-[13px] text-red-300';

  return (
    <div className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-3 pt-10 pb-6">
        <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[13px] text-zinc-400">
          Live demo — example workflow, not a client result
        </span>
      </div>

      <h1 className="max-w-3xl text-4xl font-black font-space leading-tight text-white sm:text-5xl">
        See an enquiry handled <span className="text-amber-400">in seconds</span>, not hours.
      </h1>
      <p className="mt-4 max-w-2xl text-lg text-zinc-400">
        Fill in the form as if you were a customer. Watch what the automation does next: instant
        personalised reply, CRM entry, owner alert, follow-up, and review request — the exact
        workflow in our $499 pilot.
      </p>
      <div className="mt-6 mb-8 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-200">
        <strong>Honest label:</strong> this is a simulation in your browser. The business below is
        fictional, nothing you type is sent or stored anywhere, and no real email is delivered. In
        a live pilot, these same steps run on your real inbox and CRM.
      </div>

      <div className="grid gap-5 lg:grid-cols-[400px_1fr]">
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
          <h2 className="text-xl font-bold font-space text-white">
            Enquire at Harbour &amp; Pine Kitchens
          </h2>
          <p className="mt-1 text-sm text-zinc-400">
            A fictional example business. Pretend you&apos;re their next customer.
          </p>
          <form onSubmit={onSubmit} noValidate>
            <label htmlFor="demo-name" className={labelCls}>
              Your name
            </label>
            <input
              id="demo-name"
              name="name"
              autoComplete="name"
              placeholder="e.g. Aoife Murphy"
              className={inputCls}
              value={fields.name}
              onChange={(e) => setFields({ ...fields, name: e.target.value })}
            />
            <div className={errCls}>{errors.name}</div>

            <label htmlFor="demo-email" className={labelCls}>
              Your email
            </label>
            <input
              id="demo-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              className={inputCls}
              value={fields.email}
              onChange={(e) => setFields({ ...fields, email: e.target.value })}
            />
            <div className={errCls}>{errors.email}</div>

            <label htmlFor="demo-service" className={labelCls}>
              Service needed
            </label>
            <select
              id="demo-service"
              name="service"
              className={inputCls}
              value={fields.service}
              onChange={(e) => setFields({ ...fields, service: e.target.value })}
            >
              <option value="">Choose one…</option>
              {SERVICES.map((s) => (
                <option key={s} value={s} className="bg-zinc-900">
                  {s}
                </option>
              ))}
            </select>
            <div className={errCls}>{errors.service}</div>

            <label htmlFor="demo-msg" className={labelCls}>
              Message
            </label>
            <textarea
              id="demo-msg"
              name="msg"
              rows={4}
              placeholder="e.g. We'd like a quote for a small kitchen refit next month."
              className={inputCls}
              value={fields.msg}
              onChange={(e) => setFields({ ...fields, msg: e.target.value })}
            />
            <div className={errCls}>{errors.msg}</div>

            <button
              type="submit"
              disabled={running}
              className="mt-2 w-full cursor-pointer rounded-xl bg-amber-400 px-5 py-3.5 text-base font-bold text-zinc-950 transition-colors hover:bg-amber-300 disabled:cursor-wait disabled:opacity-55"
            >
              Send enquiry &amp; watch it work
            </button>
            {active === STEPS.length && !running && (
              <button
                type="button"
                onClick={reset}
                className="mt-2.5 w-full cursor-pointer rounded-xl border border-white/15 bg-transparent px-5 py-3.5 text-base font-semibold text-zinc-300 transition-colors hover:bg-white/5"
              >
                Run the demo again
              </button>
            )}
          </form>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6" aria-live="polite">
          <h2 className="text-xl font-bold font-space text-white">What happens next</h2>
          <p className="mt-1 text-sm text-zinc-400">
            Each step lights up as the automation runs it. Timings shown are how it behaves live.
          </p>
          <ol className="mt-2">
            {STEPS.map((step, i) => {
              const on = active > i;
              return (
                <li
                  key={step.title}
                  className={`flex gap-4 border-b border-white/10 py-4 transition-opacity duration-500 last:border-b-0 ${
                    on ? 'opacity-100' : 'opacity-35'
                  }`}
                >
                  <div
                    className={`flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-full border-2 text-[15px] ${
                      on
                        ? 'border-emerald-400 bg-emerald-400 font-extrabold text-emerald-950'
                        : 'border-white/15 bg-white/5 text-zinc-300'
                    }`}
                  >
                    {i + 1}
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-bold uppercase tracking-wider text-amber-400">
                      {step.when}
                    </div>
                    <h3 className="mt-1 text-base font-semibold text-white">{step.title}</h3>
                    <p className="mt-0.5 text-sm text-zinc-400">{step.text}</p>
                    {on && previews[i] && (
                      <div className="mt-2.5 rounded-xl border border-white/10 bg-black/30 px-4 py-3.5 text-sm text-zinc-300">
                        {previews[i]}
                      </div>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>

      <section className="mt-10">
        <h2 className="text-2xl font-bold font-space text-white">What this does for your business</h2>
        <div className="mt-4 grid gap-3.5 md:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
            <h3 className="text-[17px] font-semibold text-white">No enquiry goes cold</h3>
            <p className="mt-1.5 text-sm text-zinc-400">
              Every enquiry gets a personalised first reply in about 30 seconds, day or night,
              weekends included — without anyone watching the inbox.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
            <h3 className="text-[17px] font-semibold text-white">Nothing falls through</h3>
            <p className="mt-1.5 text-sm text-zinc-400">
              Each lead lands in your CRM with an owner alert and an automatic follow-up, so quotes
              stop dying in a busy inbox.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
            <h3 className="text-[17px] font-semibold text-white">Reviews on autopilot</h3>
            <p className="mt-1.5 text-sm text-zinc-400">
              Finished jobs trigger a review request automatically, building the public proof that
              wins the next customer.
            </p>
          </div>
        </div>
      </section>

      <div className="mt-8 rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.06] to-white/[0.02] px-6 py-8 text-center">
        <h2 className="text-2xl font-bold font-space text-white">
          Get this running on your enquiries
        </h2>
        <p className="mx-auto mt-2 mb-5 max-w-xl text-zinc-400">
          The $499 pilot: one enquiry-to-CRM automation live within 7 days, 50% upfront and 50% on
          delivery, credited toward a full package if you continue. Start with a free written
          audit — no call needed.
        </p>
        <Link
          href="/#contact"
          className="m-1 inline-block rounded-xl bg-amber-400 px-6 py-3.5 font-extrabold text-zinc-950 transition-colors hover:bg-amber-300"
        >
          Get my free written audit
        </Link>
        <a
          href="mailto:support@clickrunclaw.com"
          className="m-1 inline-block rounded-xl border border-white/15 px-6 py-3.5 font-semibold text-white transition-colors hover:bg-white/5"
        >
          support@clickrunclaw.com
        </a>
      </div>

      <p className="mt-8 text-center text-[13px] text-zinc-500">
        ClickRunClaw · Founder: Shagar Ahmed · Demo simulation only — fictional business, no data
        collected, no trackers.
      </p>
    </div>
  );
}
