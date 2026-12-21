import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/site';
import PrivacyContent from '@/app/components/PrivacyContent';

export const metadata: Metadata = pageMetadata({
  title: "Privacy policy and GDPR | ClickRunClaw",
  description: "How ClickRunClaw collects, stores and deletes personal data, where it is hosted, and your rights under the GDPR.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return <PrivacyContent />;
}
