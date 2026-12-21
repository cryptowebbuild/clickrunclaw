import { Shield, Lock, Server, Cpu, ArrowLeft, Mail, FileCheck, Key } from 'lucide-react';
import Link from 'next/link';
import StaticHeader from '@/app/components/StaticHeader';
import Footer from '@/app/components/Footer';

export default function SecurityPage() {
  return (
    <div className="min-h-screen bg-[#090A0F] text-zinc-100 selection:bg-[#D9363E] selection:text-white font-sans relative overflow-x-hidden">
      {/* Background Dots Overlay */}
      <div className="fixed inset-0 z-0 pointer-events-none opacity-20">
        <div className="absolute inset-0 bg-grid-dots [mask-image:radial-gradient(ellipse_at_center,white,transparent_70%)]" />
      </div>

      <StaticHeader />

      <main id="main" className="max-w-6xl mx-auto px-4 sm:px-6 pt-12 sm:pt-16 pb-20 relative z-10">
        <div
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FF5A5F]/10 border border-[#FF5A5F]/20 text-[#FF5A5F] text-xs font-semibold uppercase tracking-wider mb-6">
            <Shield className="w-3.5 h-3.5" />
            <span>European Defense-in-Depth Architecture</span>
          </div>
          <h1 className="text-4xl md:text-7xl font-black font-space mb-6 tracking-tight text-white">
            Enterprise Security &amp; <br className="hidden md:block" />
            <span className="text-[#FF5A5F]">Hosting &amp; Security</span>
          </h1>
          <p className="text-lg text-zinc-400 max-w-2xl mx-auto font-normal leading-relaxed">
            Every workflow is built with isolated execution, access controls, and zero AI model training on your data.
          </p>
        </div>

        {/* Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {/* Feature 1 */}
          <div
            className="bg-[#111318] border border-white/10 rounded-3xl p-5 sm:p-8 hover:border-[#FF5A5F]/30 transition-all shadow-sm"
          >
            <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mb-6 text-emerald-400">
              <Server className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold font-space mb-3 text-white">European Server Setup</h3>
            <p className="text-zinc-400 text-sm leading-relaxed font-normal">
              We set your automation up on a European server, so your customer data stays in Europe — with access controls and backups matched to the needs of the workflow.
            </p>
          </div>

          {/* Feature 2 */}
          <div
            className="bg-[#111318] border border-white/10 rounded-3xl p-5 sm:p-8 hover:border-[#FF5A5F]/30 transition-all shadow-sm"
          >
            <div className="w-14 h-14 rounded-2xl bg-[#FF5A5F]/10 border border-[#FF5A5F]/20 flex items-center justify-center mb-6 text-[#FF5A5F]">
              <Cpu className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold font-space mb-3 text-white">Isolated Container Sandboxes</h3>
            <p className="text-zinc-400 text-sm leading-relaxed font-normal">
              Each custom agent and live client preview operates inside a dedicated Linux container with strict cgroups and network namespace isolation. Zero shared memory or cross-tenant contamination.
            </p>
          </div>

          {/* Feature 3 */}
          <div
            className="bg-[#111318] border border-white/10 rounded-3xl p-5 sm:p-8 hover:border-[#FF5A5F]/30 transition-all shadow-sm"
          >
            <div className="w-14 h-14 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mb-6 text-blue-400">
              <Lock className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold font-space mb-3 text-white">Cryptographic Secret Vault</h3>
            <p className="text-zinc-400 text-sm leading-relaxed font-normal">
              All client API keys, database URLs, and webhook signing secrets are encrypted at rest using AES-256-GCM. Traffic in transit across all endpoints is secured via modern TLS 1.3 encryption.
            </p>
          </div>
        </div>

        {/* Detailed Sections */}
        <div className="space-y-8">
          {/* Section A */}
          <div
            className="bg-[#111318] border border-white/10 rounded-3xl p-5 sm:p-8 md:p-10"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
                <FileCheck className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-2xl font-bold font-space text-white">Zero Model Training &amp; Ephemeral Processing</h2>
                <p className="text-xs text-purple-400 font-medium">No Customer Prompt Retaining or Parameter Tuning</p>
              </div>
            </div>
            <div className="text-zinc-300 leading-relaxed space-y-4 text-sm font-normal">
              <p>
                Unlike multi-tenant SaaS providers that log prompt interactions for training feedback loops, ClickRunClaw builds agent pipelines with strict zero-retention policies. Prompts and contextual memory exist only during task execution within your isolated container.
              </p>
              <p>
                Non-disclosure and data-protection terms are agreed in writing, so your workflows and customer communications stay within the deployment parameters we agree.
              </p>
            </div>
          </div>

          {/* Section B */}
          <div
            className="bg-[#111318] border border-white/10 rounded-3xl p-5 sm:p-8 md:p-10"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center text-teal-400">
                <Key className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-2xl font-bold font-space text-white">Your Users&rsquo; Data Will Not Leave Europe</h2>
                <p className="text-xs text-teal-400 font-medium">EU-Only Setup, Agreed in Writing Before We Start</p>
              </div>
            </div>
            <div className="text-zinc-300 leading-relaxed space-y-4 text-sm font-normal">
              <p>
                We set your automation up on a European server, so your customer data stays in Europe. The automation itself and its data storage run in Europe — that is the setup commitment for every client, not an optional extra.
              </p>
              <p>
                Any third-party services the workflow touches (for example an AI model provider, email, or your CRM) are disclosed to you in writing before work starts, so you know exactly which subprocessors are involved and can approve them first. A data processing agreement (DPA) is available on request.
              </p>
            </div>
          </div>

          {/* Section C */}
          <div
            className="bg-[#111318] border border-white/10 rounded-3xl p-5 sm:p-8 md:p-10"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
                <Shield className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-2xl font-bold font-space text-white">100% Async Zero-Trust Communication</h2>
                <p className="text-xs text-amber-400 font-medium">Eliminating Social Engineering &amp; Meeting-Link Attack Vectors</p>
              </div>
            </div>
            <div className="text-zinc-300 leading-relaxed space-y-4 text-sm font-normal">
              <p>
                Video conferences and voice meetings introduce severe security vulnerabilities: calendar invite spoofing, rogue transcription bots, credential exposure during live screen sharing, and audio deepfake impersonation.
              </p>
              <p>
                By delivering 100% asynchronously via authenticated business email (<code className="text-[#FF5A5F] bg-white/5 px-2 py-0.5 rounded">support@clickrunclaw.com</code>) and tokenized sandbox links, every interaction has a verifiable cryptographic audit trail with zero social engineering entry points.
              </p>
            </div>
          </div>

          {/* Security Contact Callout */}
          <div
            className="p-8 rounded-3xl bg-gradient-to-r from-white/5 to-[#FF5A5F]/10 border border-white/10 flex flex-col md:flex-row items-center justify-between gap-6"
          >
            <div>
              <h3 className="text-xl font-bold font-space text-white mb-2">Vulnerability Disclosure &amp; Security Audits</h3>
              <p className="text-sm text-zinc-400">
                If you have identified a potential security vulnerability or require enterprise audit paperwork, contact our engineering team.
              </p>
            </div>
            <a
              href="mailto:support@clickrunclaw.com"
              className="shrink-0 text-sm font-bold text-white bg-[#D9363E] hover:bg-[#C22E35] px-6 py-3 rounded-full transition-colors flex items-center gap-2 shadow-sm"
            >
              <Mail className="w-4 h-4" />
              <span>support@clickrunclaw.com</span>
            </a>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
