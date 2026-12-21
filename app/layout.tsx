import type { Metadata, Viewport } from 'next';
import { Inter, Space_Grotesk, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import Analytics from './components/Analytics';
import { SITE } from '@/lib/site';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const spaceGrotesk = Space_Grotesk({ subsets: ['latin'], variable: '--font-space', display: 'swap' });
const jetbrainsMono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono', display: 'swap', preload: false });

export const viewport: Viewport = {
  themeColor: '#090A0F',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: 'ClickRunClaw | Enquiry-to-CRM Automation for EU Small Businesses',
  description: SITE.description,
  authors: [{ name: SITE.founder, url: SITE.studioUrl }],
  creator: SITE.founder,
  publisher: SITE.name,
  category: 'technology',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: 'ClickRunClaw | EU-First AI Automation Agency',
    description:
      'Custom AI agents and enquiry-to-CRM automations for European businesses. Fixed price, 100% async delivery, hosting agreed in writing, from a $499 pilot.',
    url: SITE.url,
    siteName: SITE.name,
    locale: 'en_GB',
    type: 'website',
    images: [
      {
        url: '/og.png',
        width: 1200,
        height: 630,
        alt: 'ClickRunClaw, EU-first AI automation agency',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ClickRunClaw | EU-First AI Automation Agency',
    description:
      'Custom AI agents and enquiry-to-CRM automations. Fixed price, 100% async delivery, hosting agreed in writing, from a $499 pilot.',
    images: ['/og.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/favicon-32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: [{ url: '/apple-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  alternates: {
    types: {
      'application/rss+xml': '/feed.xml',
    },
  },
};

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${SITE.url}/#organization`,
  name: SITE.name,
  description: SITE.description,
  url: SITE.url,
  logo: `${SITE.url}/icon.png`,
  image: `${SITE.url}/og.png`,
  email: SITE.email,
  contactPoint: {
    '@type': 'ContactPoint',
    email: SITE.email,
    contactType: 'sales',
    availableLanguage: ['en'],
  },
  founder: {
    '@type': 'Person',
    name: SITE.founder,
    jobTitle: 'Founder, ClickRunClaw',
    url: SITE.url,
  },
  slogan: "Your users' data will not leave Europe",
  parentOrganization: { '@type': 'Organization', name: SITE.studio, url: SITE.studioUrl },
  priceRange: '$499 - $3,499+',
  currenciesAccepted: 'USD',
  areaServed: ['European Union', 'United Kingdom', 'Switzerland', 'Norway'],
  knowsAbout: [
    'AI agent development',
    'Workflow automation',
    'Invoice reconciliation',
    'Customer support automation',
    'GDPR compliant infrastructure',
  ],
  sameAs: [SITE.social.facebook, SITE.social.telegram, SITE.social.github],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'AI Automation Packages',
    itemListElement: [
      {
        '@type': 'Offer',
        name: 'Enquiry-to-CRM Automation Pilot',
        price: '499',
        priceCurrency: 'USD',
        description:
          'One enquiry-to-CRM workflow live in 7 days. 50% upfront, 50% on delivery, credited toward a full package.',
      },
      {
        '@type': 'Offer',
        name: 'Starter Agent',
        price: '799',
        priceCurrency: 'USD',
        description:
          'Single-workflow custom AI agent with a live sandbox preview and an isolated setup, hosting agreed in writing.',
      },
      {
        '@type': 'Offer',
        name: 'Growth Automation Fleet',
        price: '1799',
        priceCurrency: 'USD',
        description:
          'Multi-step agent pipeline with CRM integration and server-side conversion tracking.',
      },
      {
        '@type': 'Offer',
        name: 'Full AI Partner',
        price: '3499',
        priceCurrency: 'USD',
        description:
          'Full-stack autonomous systems, custom model routing and ongoing maintenance.',
      },
    ],
  },
};

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE.url}/#website`,
  url: SITE.url,
  name: SITE.name,
  publisher: { '@id': `${SITE.url}/#organization` },
  inLanguage: 'en',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en-GB"
      className={`dark ${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
      style={{ colorScheme: 'dark' }}
    >
      <body className="min-h-screen bg-[#090A0F] font-sans text-zinc-100 antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-[#D9363E] focus:px-5 focus:py-3 focus:text-sm focus:font-bold focus:text-white"
        >
          Skip to content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify([organizationSchema, websiteSchema]) }}
        />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
