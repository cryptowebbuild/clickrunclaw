import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/site';
import SecurityContent from '@/app/components/SecurityContent';

export const metadata: Metadata = pageMetadata({
  title: "EU security architecture and data residency | ClickRunClaw",
  description: "Your users' data will not leave Europe. European server setup, encryption at rest, no model training on client data, auditable handover.",
  path: "/security",
});

export default function SecurityPage() {
  return <SecurityContent />;
}
