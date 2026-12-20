import React from 'react';
import type { Metadata } from 'next';
import StaticHeader from '@/app/components/StaticHeader';
import Footer from '@/app/components/Footer';
import DemoWorkflow from '@/components/DemoWorkflow';

export const metadata: Metadata = {
  alternates: { canonical: '/demo' },
  title: 'Live Demo — Enquiry-to-CRM Automation | ClickRunClaw',
  description:
    "Try ClickRunClaw's enquiry-to-CRM automation in under a minute. Live demo of an example workflow — instant reply, CRM entry, owner alert, follow-up and review request.",
  openGraph: {
    title: 'Live Demo — Enquiry-to-CRM Automation | ClickRunClaw',
    description:
      'Live demo of an example workflow — instant reply, CRM entry, owner alert, follow-up and review request. Simulation, not a client result.',
    url: 'https://clickrunclaw.com/demo',
  },
};

export default function DemoPage() {
  return (
    <div className="min-h-screen bg-[#090A0F] text-zinc-200">
      <StaticHeader />
      <main id="main">
        <DemoWorkflow />
      </main>
      <Footer />
    </div>
  );
}
