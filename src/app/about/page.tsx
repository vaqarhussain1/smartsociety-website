import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Globe, Users, Award, Building2 } from 'lucide-react'

export const metadata: Metadata = {
  title: 'About Webcom Technologies — SmartSociety',
  description:
    'SmartSociety is the flagship product of Webcom Technologies — a Pakistan-based software company with international deployments across Malaysia and the United States.',
}

const companyStats = [
  { value: '20+', label: 'Years in Business' },
  { value: '100K+', label: 'Residents Managed' },
  { value: '4', label: 'International Deployments' },
  { value: '12+', label: 'Societies on Platform' },
]

const deployments = [
  {
    region: 'Pakistan',
    projects: [
      { name: 'W.E.C.H.S Multan', description: 'Pakistan\'s largest SmartSociety deployment. 100,000+ active residents, 40% improvement in billing collection recovery.' },
      { name: 'Sahar Villas', description: '500+ units fully digitised from manual ledgers in under 30 days. Full billing and visitor management live.' },
    ],
  },
  {
    region: 'International',
    projects: [
      { name: 'FAW Malaysia', description: 'Property and facility management system for FAW Group\'s Malaysian operations.' },
      { name: 'UCSI University, Malaysia', description: 'Campus resident management system serving UCSI\'s student housing facilities.' },
      { name: 'Jang Property Group, USA', description: 'Property operations platform for Jang Group\'s US real estate portfolio.' },
      { name: 'Pocket Rent, USA', description: 'Tenant management and rent collection SaaS product built and operated by Webcom.' },
    ],
  },
]

const values = [
  {
    icon: Building2,
    title: 'Built for Our Market',
    body: 'Every feature in SmartSociety was designed specifically for how Pakistani housing societies operate — from committee structures to JazzCash and EasyPaisa payment preferences.',
  },
  {
    icon: Globe,
    title: 'Global Standards',
    body: 'Our international deployments in Malaysia and the US mean SmartSociety is engineered to global software standards — scalable, secure, and battle-tested across diverse property environments.',
  },
  {
    icon: Users,
    title: 'One Team, One Relationship',
    body: 'We own the software, the infrastructure, and the support. No third-party dependencies, no finger-pointing. When you call Webcom, the people who built SmartSociety answer.',
  },
  {
    icon: Award,
    title: 'Proven Track Record',
    body: 'Twenty years of enterprise software delivery across Pakistan and internationally. SmartSociety is not our first product — it\'s the culmination of two decades of property technology experience.',
  },
]

export default function AboutPage() {
  return (
    <>
      {/* ── Page hero ────────────────────────────────────────── */}
      <section className="[background-color:var(--color-navy)] pt-32 pb-20">
        <div className="mx-auto max-w-[1200px] px-6 md:px-12">
          <div className="max-w-3xl">
            <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-[var(--color-teal)]">
              About Us
            </p>
            <h1 className="text-white mb-6">
              Pakistan&apos;s Property Technology Pioneer
            </h1>
            <p className="text-white/70 text-xl leading-relaxed">
              SmartSociety is built by Webcom Technologies — a Lahore-based software
              company with over two decades of enterprise software delivery and
              active deployments across Pakistan, Malaysia, and the United States.
            </p>
          </div>
        </div>
      </section>

      {/* ── Company stats ─────────────────────────────────────── */}
      <section className="[background-color:var(--color-teal)] py-14">
        <div className="mx-auto max-w-[1200px] px-6 md:px-12">
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {companyStats.map((s) => (
              <div key={s.label} className="text-center">
                <p className="text-4xl font-bold text-[var(--color-navy)]">{s.value}</p>
                <p className="mt-1 text-sm font-medium text-[var(--color-navy)]/80">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Our story ─────────────────────────────────────────── */}
      <section className="[background-color:var(--color-surface)] py-24" aria-labelledby="story-heading">
        <div className="mx-auto max-w-[1200px] px-6 md:px-12">
          <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-[var(--color-teal)]">
                Our Story
              </p>
              <h2 id="story-heading" className="text-[var(--color-navy)] mb-6">
                From Enterprise Software to Pakistan&apos;s First Smart Society Platform
              </h2>
              <div className="space-y-4 text-[var(--color-text-mid)] leading-relaxed">
                <p>
                  Webcom Technologies was founded with a simple premise: enterprise-grade
                  software shouldn&apos;t be the exclusive domain of multinationals.
                  For over twenty years, we&apos;ve built and deployed complex property
                  and facility management systems across Pakistan, Malaysia, and the
                  United States.
                </p>
                <p>
                  SmartSociety was born from a specific challenge we kept encountering:
                  Pakistan&apos;s housing societies — some managing tens of thousands of
                  residents — were running on spreadsheets, paper ledgers, and WhatsApp
                  groups. The gap between what these communities needed and what was
                  available was enormous.
                </p>
                <p>
                  We built SmartSociety to close that gap. Not as a feature list, but as
                  a complete operational platform designed for the exact way Pakistani
                  housing societies are structured, governed, and financed.
                </p>
              </div>
            </div>

            {/* Timeline */}
            <div className="space-y-0">
              {[
                { year: 'Founded', detail: 'Webcom Technologies established in Lahore, Pakistan' },
                { year: 'Malaysia', detail: 'FAW Group and UCSI University deployments — international expansion begins' },
                { year: 'USA', detail: 'Jang Property Group and Pocket Rent launches in the United States' },
                { year: 'SmartSociety', detail: 'Pakistan\'s first intelligent society management platform launches' },
                { year: 'W.E.C.H.S', detail: '100,000+ residents onboarded. 40% billing recovery improvement validated' },
                { year: 'Today', detail: '12+ societies, 2M+ monthly transactions, expanding across Pakistan' },
              ].map((item, i, arr) => (
                <div key={item.year} className="flex gap-5">
                  <div className="flex flex-col items-center">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--color-teal)]/10 border-2 border-[var(--color-teal)] text-xs font-bold text-[var(--color-teal)]">
                      {i + 1}
                    </div>
                    {i < arr.length - 1 && (
                      <div className="mt-1 w-0.5 flex-1 bg-[var(--color-teal)]/20" style={{ minHeight: 24 }} />
                    )}
                  </div>
                  <div className="pb-8">
                    <p className="font-semibold text-[var(--color-navy)]">{item.year}</p>
                    <p className="text-sm text-[var(--color-text-mid)]">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Our values ────────────────────────────────────────── */}
      <section className="[background-color:var(--color-navy)] py-24" aria-labelledby="values-heading">
        <div className="mx-auto max-w-[1200px] px-6 md:px-12">
          <div className="mb-12 max-w-2xl">
            <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-[var(--color-teal)]">
              How We Work
            </p>
            <h2 id="values-heading" className="text-white">
              What Sets Webcom Apart
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            {values.map((v) => {
              const Icon = v.icon
              return (
                <div
                  key={v.title}
                  className="rounded-[var(--radius-lg)] p-8"
                  style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}
                >
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-[var(--color-teal)]/15">
                    <Icon size={22} className="text-[var(--color-teal)]" aria-hidden="true" />
                  </div>
                  <h3 className="mb-3 text-lg font-semibold text-white">{v.title}</h3>
                  <p className="text-white/60 leading-relaxed">{v.body}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── Deployments ───────────────────────────────────────── */}
      <section className="[background-color:var(--color-surface)] py-24" aria-labelledby="deployments-heading">
        <div className="mx-auto max-w-[1200px] px-6 md:px-12">
          <div className="mb-12 text-center">
            <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-[var(--color-teal)]">
              Track Record
            </p>
            <h2 id="deployments-heading" className="text-[var(--color-navy)]">
              Where Webcom Software Runs
            </h2>
          </div>

          <div className="grid gap-10 lg:grid-cols-2">
            {deployments.map((region) => (
              <div key={region.region}>
                <h3 className="mb-6 text-lg font-semibold text-[var(--color-navy)] border-b border-[var(--color-teal)]/30 pb-3">
                  {region.region}
                </h3>
                <div className="space-y-5">
                  {region.projects.map((p) => (
                    <div
                      key={p.name}
                      className="rounded-xl bg-white p-5"
                      style={{ boxShadow: '0 2px 12px rgba(0,0,0,0.05)', border: '1px solid rgba(0,0,0,0.06)' }}
                    >
                      <p className="mb-1.5 font-semibold text-[var(--color-navy)]">{p.name}</p>
                      <p className="text-sm text-[var(--color-text-mid)] leading-relaxed">{p.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────────────────── */}
      <section
        className="py-24"
        style={{ background: 'linear-gradient(135deg, #0FB8C9 0%, #0CA3B3 100%)' }}
      >
        <div className="mx-auto max-w-[1200px] px-6 md:px-12 text-center">
          <h2 className="text-[var(--color-navy)] mb-4">
            Let&apos;s Talk About Your Society
          </h2>
          <p className="text-[var(--color-navy)]/80 text-lg mb-8 max-w-xl mx-auto">
            Whether you manage 200 units or 20,000 — our team will design
            the right implementation for your specific community.
          </p>
          <Link
            href="/contact"
            className="inline-flex min-h-[52px] items-center gap-2 rounded-xl bg-[var(--color-navy)] px-8 py-3.5 font-semibold text-white transition-colors hover:bg-[var(--color-text-dark)]"
          >
            Get in Touch <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  )
}
