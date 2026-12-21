import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, Search } from 'lucide-react';
import StaticHeader from '@/app/components/StaticHeader';
import Footer from '@/app/components/Footer';

export const metadata: Metadata = {
  title: 'Page not found | ClickRunClaw',
  description: 'This page does not exist. Browse our services, pricing, live demo and engineering notes instead.',
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#090A0F] text-zinc-100 font-sans">
      <StaticHeader />
      <main id="main" className="flex flex-col items-center justify-center p-6 py-24 text-center">
        <div className="w-full max-w-md space-y-6">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl border border-white/10 bg-[#111318]">
            <Search className="h-9 w-9 text-[#FF5A5F]" aria-hidden="true" />
          </div>
          <h1 className="font-space text-6xl font-black tracking-tight text-white">404</h1>
          <p className="text-lg leading-relaxed text-zinc-300">
            This page does not exist. It may have moved, or the link may be wrong.
          </p>
          <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:justify-center">
            <Link
              href="/"
              className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-[#D9363E] px-7 text-sm font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#C22E35]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to home
            </Link>
            <Link
              href="/blog"
              className="inline-flex min-h-[52px] items-center justify-center rounded-full border border-white/15 bg-white/5 px-7 text-sm font-bold uppercase tracking-wider text-white transition-colors hover:bg-white/10"
            >
              Read the blog
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
