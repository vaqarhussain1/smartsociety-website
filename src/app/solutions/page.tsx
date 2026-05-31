import type { Metadata } from 'next'

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://smartsociety.webcom.pk'

export function generateMetadata(): Metadata {
  return {
    title: 'Society Management Solutions — SmartSociety',
    description:
      'From small gated communities to large government housing schemes — SmartSociety scales to every society size and structure.',
    openGraph: {
      title: 'Society Management Solutions',
      description:
        'From small gated communities to large government housing schemes — SmartSociety scales to every society size and structure.',
      url: `${siteUrl}/solutions`,
      siteName: 'SmartSociety',
      type: 'website',
    },
  }
}

export default function SolutionsPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[var(--color-surface)] pt-20">
      <h1 className="text-[var(--color-navy)] font-semibold text-2xl">Solutions</h1>
      <p className="text-[var(--color-text-mid)] mt-2 text-base">Coming soon</p>
    </div>
  )
}
