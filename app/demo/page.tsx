import React from 'react';
import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/site';
import StaticHeader from '@/app/components/StaticHeader';
import Footer from '@/app/components/Footer';
import DemoWorkflow from '@/components/DemoWorkflow';

export const metadata: Metadata = pageMetadata({
  title: "Live Demo — Enquiry-to-CRM Automation | ClickRunClaw",
  description: "Try ClickRunClaw's enquiry-to-CRM automation in under a minute. Live demo of an example workflow — instant reply, CRM entry, owner alert, follow-up. Simulation, not a client result.",
  path: "/demo",
});

const pageSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'ClickRunClaw enquiry-to-CRM live demo',
  url: 'https://clickrunclaw.com/demo',
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Web',
  description: 'Simulation of an example enquiry-to-CRM workflow. Not a client result.',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  provider: { '@id': 'https://clickrunclaw.com/#organization' },
};

export default function DemoPage() {
  return (
    <div className="min-h-screen bg-[#090A0F] text-zinc-200">
      <StaticHeader />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }} />
      <main id="main">
        <DemoWorkflow />
      </main>
      <Footer />
    </div>
  );
}
