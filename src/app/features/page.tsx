import type { Metadata } from 'next'
import Link from 'next/link'
import {
  ReceiptText, BadgeCheck, UserPlus, HardHat, Car,
  MessageSquareWarning, ShieldCheck, Siren, Megaphone,
  Store, Building2, TrendingUp, Radio, KeyRound,
  DatabaseZap, CreditCard, ClipboardPen, QrCode,
  TriangleAlert, ShoppingBag, BellRing, Wrench, CarFront,
  IdCard, FolderOpen, Palette, Plug, LayoutGrid, WifiOff,
  ArrowRight,
} from 'lucide-react'
import { management, resident, additional } from '@/data/features'

export const metadata: Metadata = {
  title: 'Platform Features — SmartSociety',
  description:
    'Billing, security, complaints, marketplace and more — every module your housing society needs, in one integrated management platform by Webcom Technologies.',
}

const iconMap: Record<string, React.FC<{ size?: number; className?: string; 'aria-hidden'?: boolean | 'true' | 'false' }>> = {
  ReceiptText, BadgeCheck, UserPlus, HardHat, Car,
  MessageSquareWarning, ShieldCheck, Siren, Megaphone,
  Store, Building2, TrendingUp, Radio, KeyRound,
  DatabaseZap, CreditCard, ClipboardPen, QrCode,
  TriangleAlert, ShoppingBag, BellRing, Wrench, CarFront,
  IdCard, FolderOpen, Palette, Plug, LayoutGrid, WifiOff,
}

function FeatureCard({ title, description, icon }: { title: string; description: string; icon: string }) {
  const Icon = iconMap[icon]
  return (
    <div
      className="rounded-[var(--radius-lg)] bg-white p-6"
      style={{ boxShadow: '0 2px 16px rgba(0,0,0,0.06)', border: '1px solid rgba(0,0,0,0.06)' }}
    >
      <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--color-teal)]/10">
        {Icon && <Icon size={20} className="text-[var(--color-teal)]" aria-hidden="true" />}
      </div>
      <h3 className="mb-2 text-base font-semibold text-[var(--color-navy)]">{title}</h3>
      <p className="text-sm leading-relaxed text-[var(--color-text-mid)]">{description}</p>
    </div>
  )
}

function DarkFeatureCard({ title, description, icon }: { title: string; description: string; icon: string }) {
  const Icon = iconMap[icon]
  return (
    <div
      className="rounded-[var(--radius-lg)] p-6"
      style={{
        background: 'rgba(255,255,255,0.05)',
        border: '1px solid rgba(255,255,255,0.08)',
      }}
    >
      <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--color-teal)]/15">
        {Icon && <Icon size={20} className="text-[var(--color-teal)]" aria-hidden="true" />}
      </div>
      <h3 className="mb-2 text-base font-semibold text-white">{title}</h3>
      <p className="text-sm leading-relaxed text-white/60">{description}</p>
    </div>
  )
}

export default function FeaturesPage() {
  return (
    <>
      {/* ── Page hero ────────────────────────────────────────── */}
      <section className="[background-color:var(--color-navy)] pt-32 pb-20">
        <div className="mx-auto max-w-[1200px] px-6 md:px-12">
          <div className="max-w-3xl">
            <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-[var(--color-teal)]">
              Platform Features
            </p>
            <h1 className="text-white mb-6">
              Every Tool Your Society Needs, Built In
            </h1>
            <p className="text-white/70 text-xl leading-relaxed">
              SmartSociety covers the full operational surface of a modern housing
              society — from billing automation and security to resident
              self-service and marketplace management.
            </p>
          </div>
        </div>
      </section>

      {/* ── Management portal features ────────────────────────── */}
      <section className="[background-color:var(--color-surface)] py-24" aria-labelledby="mgmt-heading">
        <div className="mx-auto max-w-[1200px] px-6 md:px-12">
          <div className="mb-12">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-[var(--color-teal)]/10 px-4 py-1.5">
              <Building2 size={14} className="text-[var(--color-teal)]" aria-hidden="true" />
              <span className="text-sm font-semibold text-[var(--color-teal)]">Management Portal</span>
            </div>
            <h2 id="mgmt-heading" className="text-[var(--color-navy)] mb-4">
              Powerful Tools for Your Committee
            </h2>
            <p className="text-[var(--color-text-mid)] text-lg max-w-2xl">
              A web-based dashboard that gives your management team complete
              visibility and control over every aspect of society operations.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {management.map((f) => (
              <FeatureCard key={f.id} {...f} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Resident app features ─────────────────────────────── */}
      <section className="[background-color:var(--color-navy)] py-24" aria-labelledby="resident-heading">
        <div className="mx-auto max-w-[1200px] px-6 md:px-12">
          <div className="mb-12">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-[var(--color-teal)]/15 px-4 py-1.5">
              <Radio size={14} className="text-[var(--color-teal)]" aria-hidden="true" />
              <span className="text-sm font-semibold text-[var(--color-teal)]">Resident Mobile App</span>
            </div>
            <h2 id="resident-heading" className="text-white mb-4">
              Everything Residents Need on Their Phone
            </h2>
            <p className="text-white/60 text-lg max-w-2xl">
              The SmartSociety resident app puts bill payment, visitor passes,
              complaints, and community notices in every resident&apos;s pocket.
              Available on iOS and Android.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {resident.map((f) => (
              <DarkFeatureCard key={f.id} {...f} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Additional / enterprise features ─────────────────── */}
      <section className="[background-color:var(--color-surface)] py-24" aria-labelledby="extra-heading">
        <div className="mx-auto max-w-[1200px] px-6 md:px-12">
          <div className="mb-12">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-[var(--color-teal)]">
              Enterprise & Integration
            </p>
            <h2 id="extra-heading" className="text-[var(--color-navy)] mb-4">
              Scale Beyond a Single Society
            </h2>
            <p className="text-[var(--color-text-mid)] text-lg max-w-2xl">
              For developers, housing authorities, and property management
              companies managing multiple communities.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {additional.map((f) => (
              <FeatureCard key={f.id} {...f} />
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────────────────── */}
      <section className="[background-color:var(--color-navy)] py-20 border-t border-white/5">
        <div className="mx-auto max-w-[1200px] px-6 md:px-12 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-white text-2xl mb-2">See it live in 30 minutes</h2>
            <p className="text-white/60">Book a demo and we&apos;ll walk you through every module.</p>
          </div>
          <Link
            href="/contact"
            className="shrink-0 inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-[var(--color-teal)] px-7 py-3 font-semibold text-[var(--color-navy)] transition-colors hover:bg-[var(--color-teal-dark)]"
          >
            Book a Free Demo <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  )
}
