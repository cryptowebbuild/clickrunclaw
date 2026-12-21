/**
 * Shared site constants. Copy, prices and links that appear in more than
 * one place live here so they cannot drift between pages.
 */

export const SITE = {
  name: 'ClickRunClaw',
  legalName: 'ClickRunClaw',
  url: 'https://clickrunclaw.com',
  email: 'support@clickrunclaw.com',
  founder: 'Shagar Ahmed',
  studio: 'CryptoWebBuild',
  studioUrl: 'https://cryptowebbuild.com',
  description:
    "ClickRunClaw builds enquiry-to-CRM automations for EU small businesses. Your users' data will not leave Europe. $499 pilot, fixed pricing, async delivery, full code ownership.",
  regions: ['European Union'],
  social: {
    facebook: 'https://facebook.com/ClickRunClaw',
    telegram: 'https://t.me/ClickRunClaw',
    github: 'https://github.com/cryptowebbuild/clickrunclaw',
  },
} as const;

export const GA_ID = 'G-DVW4J1GF1L';

import type { Metadata } from 'next';

/**
 * One metadata builder for every page. Next.js replaces (not merges)
 * openGraph/twitter/alternates objects per page, so each page must emit
 * the full set itself — otherwise og:image, the Twitter card copy and
 * the RSS autodiscovery link silently disappear on sub-pages.
 */
export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const url = `${SITE.url}${path === '/' ? '' : path}`;
  return {
    title,
    description,
    alternates: {
      canonical: path,
      types: { 'application/rss+xml': '/feed.xml' },
    },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE.name,
      locale: 'en_GB',
      type: 'website',
      images: [
        {
          url: '/og.png',
          width: 1200,
          height: 630,
          alt: 'ClickRunClaw — enquiry-to-CRM automation for EU small businesses',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ['/og.png'],
    },
  };
}
