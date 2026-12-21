import type { Metadata } from 'next';
import HomeContent from './components/HomeContent';
import { getBlogPostMeta } from '@/lib/blog';
import { pageMetadata } from '@/lib/site';

export const metadata: Metadata = pageMetadata({
  title: "ClickRunClaw | Enquiry-to-CRM Automation for EU Small Businesses",
  description: "\"Your users' data will not leave Europe.\" Enquiry-to-CRM automation for EU small businesses: $499 pilot live in 7 days, free written audit first, no calls.",
  path: '/',
});

const faqs = [
  {
    q: 'Where is customer and workflow data hosted?',
    a: "Your users' data will not leave Europe. We set your automation up on a European server, with hosting and data residency agreed in writing before we start. Your business data is kept isolated and is never used to train foundation models.",
  },
  {
    q: 'Why 100% async delivery with zero phone or video meetings?',
    a: 'Meetings waste hours of valuable executive time and slow down engineering velocity. Our structured written brief captures your exact workflow specifications, integrations, and logic rules. Within 24-48 hours, you receive a concrete written architecture and an interactive sandbox preview you can test directly in your browser. Fast, precise, and respectful of your schedule.',
  },
  {
    q: 'How does the 7-day launch timeline work?',
    a: 'Day 1: We review your submitted brief and confirm the written architecture. Days 2-4: We build the custom agent, configure integrations (CRMs, webhooks, databases), and tune system prompts. Days 5-6: We deliver a live sandbox preview for your review and refine edge cases. Day 7: We deploy to production with hosting agreed in writing and monitoring enabled.',
  },
  {
    q: 'Who owns the code, workflows, and prompts?',
    a: 'You do — 100%. All custom code, n8n workflows, prompt templates, and integration scripts belong entirely to your company. There is zero vendor lock-in. If you ever decide to self-host or manage the systems internally, we provide a complete export.',
  },
  {
    q: 'What does the monthly retainer cover?',
    a: 'The monthly retainer covers hosting agreed in writing, automated backups, security patching, monitoring and alerts, third-party API connection maintenance, and ongoing prompt adjustments to ensure your agents perform reliably.',
  },
  {
    q: 'What third-party tools and databases can you integrate?',
    a: 'We integrate with virtually any modern tool with an API or webhook interface: HubSpot, Pipedrive, Salesforce, PostgreSQL, Google Sheets, Airtable, Telegram, Slack, WhatsApp Business API, Resend, Zoho, and custom REST backends.',
  },
];

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((item) => ({
    '@type': 'Question',
    name: item.q,
    acceptedAnswer: { '@type': 'Answer', text: item.a },
  })),
};

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  serviceType: 'AI agent development and workflow automation',
  provider: { '@id': 'https://clickrunclaw.com/#organization' },
  areaServed: ['European Union', 'United Kingdom', 'Switzerland', 'Norway'],
  offers: [
    {
      '@type': 'Offer',
      name: 'Enquiry-to-CRM Automation Pilot',
      price: '499',
      priceCurrency: 'USD',
      description:
        'One enquiry-to-CRM workflow live in 7 days, 50% upfront and 50% on delivery, credited toward a full package. Your users data will not leave Europe.',
    },
    {
      '@type': 'Offer',
      name: 'Starter Agent',
      price: '799',
      priceCurrency: 'USD',
      description: 'One production AI agent for support or sales triage, live in seven days.',
    },
    {
      '@type': 'Offer',
      name: 'Growth Automation Fleet',
      price: '1799',
      priceCurrency: 'USD',
      description: 'Multi-step inbound pipeline with CRM sync and server-side conversion tracking.',
    },
    {
      '@type': 'Offer',
      name: 'Full AI Partner Pipeline',
      price: '3499',
      priceCurrency: 'USD',
      description: 'Multi-agent document extraction and reconciliation with human review gates.',
    },
  ],
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([faqSchema, serviceSchema]) }}
      />
      <HomeContent latestPosts={getBlogPostMeta().slice(0, 3)} />
    </>
  );
}
