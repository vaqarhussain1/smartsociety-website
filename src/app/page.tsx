import type { Metadata } from 'next'
import Link from 'next/link'
import {
  ReceiptText, ShieldCheck, MessageSquareWarning, Smartphone,
  TrendingUp, Building2, CheckCircle2, ArrowRight,
} from 'lucide-react'
import { DashboardMockup } from '@/components/home/DashboardMockup'
import { stats, clientProof } from '@/data/stats'

export const metadata: Metadata = {
  title: "Pakistan's First Smart Society Management Platform — SmartSociety",
  description:
    'SmartSociety by Webcom Technologies automates billing, digitises security, and connects residents for Pakistan\'s housing societies. 100,000+ residents managed.',
}

const features = [
  {
    icon: ReceiptText,
    title: 'Automated Billing Engine',
    description:
      'Generate and dispatch invoices for all residential units in one click. Automated late-payment penalties, reconciliation, and real-time collection dashboards.',
  },
  {
    icon: ShieldCheck,
    title: 'Gate & Security Management',
    description:
      'Digital visitor passes, RFID vehicle tags, guard duty logs, and incident reporting — your society perimeter, fully digitalised.',
  },
  {
    icon: MessageSquareWarning,
    title: 'Complaint Ticketing',
    description:
      'Residents raise issues from their phones. Management routes, tracks, and resolves with an average 48-hour turnaround across all managed societies.',
  },
  {
    icon: Smartphone,
    title: 'Resident Mobile App',
    description:
      'Pay bills, request visitor passes, raise complaints, and access society notices — all from a single app available on iOS and Android.',
  },
  {
    icon: TrendingUp,
    title: 'Revenue Analytics',
    description:
      'Live dashboards for collection rates, outstanding dues, and budget comparisons. W.E.C.H.S achieved a 40% improvement in billing recovery within the first quarter.',
  },
  {
    icon: Building2,
    title: 'White Label Platform',
    description:
      'Launch SmartSociety under your own brand. Custom app name, icon, colour scheme, and domain for your entire housing portfolio — no development required.',
  },
]

const differentiators = [
  {
    title: 'Dual-Sided Platform',
    body: 'One system for management and residents. The committee runs operations from a web portal while residents self-serve from the mobile app — reducing manual requests by 60%.',
  },
  {
    title: 'JazzCash & EasyPaisa Ready',
    body: 'Pakistan-native payment integration. Residents pay maintenance bills via mobile wallets, bank transfers, or cards — no cash handling required.',
  },
  {
    title: 'End-to-End Webcom Ownership',
    body: 'One company. One support team. No third-party dependencies. Webcom owns the software, infrastructure, and the relationship — so fixes happen in hours, not weeks.',
  },
]

export default function HomePage() {
  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="relative min-h-screen [background-color:var(--color-navy)] pt-20 pb-16 overflow-hidden">
        {/* Subtle radial glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-30"
          style={{
            background:
              'radial-gradient(ellipse 60% 50% at 70% 50%, #0FB8C920, transparent)',
          }}
        />

        <div className="relative mx-auto max-w-[1200px] px-6 md:px-12">
          <div className="flex flex-col gap-12 lg:flex-row lg:items-center lg:gap-16 pt-12">

            {/* Left: copy */}
            <div className="flex-1 max-w-2xl">
              <span className="inline-block rounded-full border border-[var(--color-teal)]/30 bg-[var(--color-teal)]/10 px-4 py-1.5 text-sm font-semibold text-[var(--color-teal)] mb-6">
                Pakistan&apos;s First Intelligent Society Management Platform
              </span>

              <h1 className="text-display text-white mb-6 leading-tight">
                Run Your Housing Society{' '}
                <span className="text-[var(--color-teal)]">Smarter</span>,{' '}
                Not Harder
              </h1>

              <p className="text-lg text-white/70 mb-8 leading-relaxed max-w-xl">
                SmartSociety automates billing, digitalises security, and connects
                residents — replacing spreadsheets and WhatsApp groups with a
                single, enterprise-grade platform built for Pakistan.
              </p>

              {/* Key proof point */}
              <div className="flex items-start gap-3 rounded-xl border border-[var(--color-teal)]/20 bg-[var(--color-teal)]/5 px-5 py-4 mb-8 max-w-md">
                <CheckCircle2 className="mt-0.5 shrink-0 text-[var(--color-teal)]" size={18} />
                <p className="text-sm text-white/80">
                  <strong className="text-white">W.E.C.H.S Multan</strong> improved billing collection by{' '}
                  <strong className="text-[var(--color-teal)]">40%</strong> in their first quarter with
                  SmartSociety — managing 100,000+ residents.
                </p>
              </div>

              <div className="flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-[var(--color-teal)] px-7 py-3 font-semibold text-[var(--color-navy)] transition-colors hover:bg-[var(--color-teal-dark)]"
                >
                  Book a Free Demo
                  <ArrowRight size={18} aria-hidden="true" />
                </Link>
                <Link
                  href="/features"
                  className="inline-flex min-h-[48px] items-center rounded-xl border border-white/20 px-7 py-3 font-semibold text-white transition-colors hover:border-[var(--color-teal)] hover:text-[var(--color-teal)]"
                >
                  Explore Features
                </Link>
              </div>
            </div>

            {/* Right: dashboard mockup */}
            <div className="flex-1 max-w-[600px] lg:max-w-none">
              <DashboardMockup />
            </div>
          </div>
        </div>
      </section>

      {/* ── Stats bar ────────────────────────────────────────── */}
      <section className="[background-color:var(--color-teal)] py-12" aria-label="Platform statistics">
        <div className="mx-auto max-w-[1200px] px-6 md:px-12">
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.id} className="text-center">
                <p className="text-3xl font-bold text-[var(--color-navy)] md:text-4xl">
                  {stat.value >= 1000000
                    ? `${(stat.value / 1000000).toFixed(1)}M`
                    : stat.value >= 1000
                    ? `${(stat.value / 1000).toFixed(0)}K`
                    : stat.value}
                  {stat.suffix}
                </p>
                <p className="mt-1 text-sm font-medium text-[var(--color-navy)]/80">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Features grid ─────────────────────────────────────── */}
      <section className="[background-color:var(--color-navy)] py-24" aria-labelledby="features-heading">
        <div className="mx-auto max-w-[1200px] px-6 md:px-12">
          <div className="mb-14 max-w-2xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-[var(--color-teal)]">
              Platform Capabilities
            </p>
            <h2 id="features-heading" className="text-white mb-4">
              Everything a Modern Society Needs
            </h2>
            <p className="text-white/60 text-lg">
              From billing automation to resident self-service — every module
              your committee needs in one integrated platform.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => {
              const Icon = f.icon
              return (
                <div
                  key={f.title}
                  className="rounded-[var(--radius-lg)] p-6"
                  style={{
                    background: 'rgba(255,255,255,0.05)',
                    border: '1px solid rgba(255,255,255,0.08)',
                  }}
                >
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-[var(--color-teal)]/15">
                    <Icon size={22} className="text-[var(--color-teal)]" aria-hidden="true" />
                  </div>
                  <h3 className="mb-2 text-lg font-semibold text-white">{f.title}</h3>
                  <p className="text-sm leading-relaxed text-white/60">{f.description}</p>
                </div>
              )
            })}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/features"
              className="inline-flex items-center gap-2 text-[var(--color-teal)] font-semibold hover:gap-3 transition-all"
            >
              View all platform features <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Why SmartSociety ──────────────────────────────────── */}
      <section className="[background-color:var(--color-surface)] py-24" aria-labelledby="why-heading">
        <div className="mx-auto max-w-[1200px] px-6 md:px-12">
          <div className="mb-14 text-center max-w-2xl mx-auto">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-[var(--color-teal)]">
              Why Choose SmartSociety
            </p>
            <h2 id="why-heading" className="text-[var(--color-navy)] mb-4">
              Built Different. Built for Pakistan.
            </h2>
            <p className="text-[var(--color-text-mid)] text-lg">
              We didn&apos;t adapt a foreign product — we built SmartSociety specifically
              for how Pakistani housing societies operate.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {differentiators.map((d) => (
              <div
                key={d.title}
                className="rounded-[var(--radius-lg)] bg-white p-8"
                style={{ boxShadow: '0 2px 24px rgba(0,0,0,0.06)', border: '1px solid rgba(0,0,0,0.06)' }}
              >
                <div className="mb-4 h-1 w-12 rounded-full bg-[var(--color-teal)]" />
                <h3 className="mb-3 text-xl font-semibold text-[var(--color-navy)]">{d.title}</h3>
                <p className="text-[var(--color-text-mid)] leading-relaxed">{d.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Client proof ──────────────────────────────────────── */}
      <section className="[background-color:var(--color-navy)] py-24" aria-labelledby="proof-heading">
        <div className="mx-auto max-w-[1200px] px-6 md:px-12">
          <div className="mb-12 text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-[var(--color-teal)]">
              Trusted By
            </p>
            <h2 id="proof-heading" className="text-white">
              Real Societies. Real Results.
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            {clientProof.map((client) => (
              <div
                key={client.id}
                className="rounded-[var(--radius-lg)] p-8"
                style={{
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.10)',
                }}
              >
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--color-teal)]/20 text-sm font-bold text-[var(--color-teal)]">
                  {client.name.slice(0, 2).toUpperCase()}
                </div>
                <p className="mb-2 text-2xl font-bold text-[var(--color-teal)]">{client.stat}</p>
                <p className="mb-4 text-lg font-semibold text-white">{client.outcome}</p>
                <p className="text-sm text-white/50 font-medium">{client.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────────────────── */}
      <section
        className="py-24"
        style={{ background: 'linear-gradient(135deg, #0FB8C9 0%, #0CA3B3 100%)' }}
        aria-labelledby="cta-heading"
      >
        <div className="mx-auto max-w-[1200px] px-6 md:px-12 text-center">
          <h2 id="cta-heading" className="text-[var(--color-navy)] mb-4">
            Ready to Transform Your Society?
          </h2>
          <p className="text-[var(--color-navy)]/80 text-lg mb-8 max-w-xl mx-auto">
            Book a free live demo and see SmartSociety running on a society
            just like yours. Our team will respond within 24 hours.
          </p>
          <Link
            href="/contact"
            className="inline-flex min-h-[52px] items-center gap-2 rounded-xl bg-[var(--color-navy)] px-8 py-3.5 font-semibold text-white transition-colors hover:bg-[var(--color-text-dark)]"
          >
            Book a Free Demo
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  )
}
