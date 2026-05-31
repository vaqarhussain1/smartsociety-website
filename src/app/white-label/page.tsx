import type { Metadata } from 'next'

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://smartsociety.webcom.pk'

export function generateMetadata(): Metadata {
  return {
    title: 'White Label Programme — SmartSociety',
    description:
      'Launch SmartSociety under your own brand. Three tiers for every scale — from emerging developers to government housing schemes.',
    openGraph: {
      title: 'White Label Programme',
      description:
        'Launch SmartSociety under your own brand. Three tiers for every scale — from emerging developers to government housing schemes.',
      url: `${siteUrl}/white-label`,
      siteName: 'SmartSociety',
      type: 'website',
    },
  }
}

export default function WhiteLabelPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[var(--color-surface)] pt-20">
      <h1 className="text-[var(--color-navy)] font-semibold text-2xl">White Label Programme</h1>
      <p className="text-[var(--color-text-mid)] mt-2 text-base">Coming soon</p>
    </div>
  )
}
