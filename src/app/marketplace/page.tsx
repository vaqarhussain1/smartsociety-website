import type { Metadata } from 'next'

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://smartsociety.webcom.pk'

export function generateMetadata(): Metadata {
  return {
    title: 'Society Marketplace — SmartSociety',
    description:
      'Buy and sell within your society — second-hand furniture, appliances, and services from verified neighbours only.',
    openGraph: {
      title: 'Society Marketplace',
      description:
        'Buy and sell within your society — second-hand furniture, appliances, and services from verified neighbours only.',
      url: `${siteUrl}/marketplace`,
      siteName: 'SmartSociety',
      type: 'website',
    },
  }
}

export default function MarketplacePage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[var(--color-surface)] pt-20">
      <h1 className="text-[var(--color-navy)] font-semibold text-2xl">Marketplace</h1>
      <p className="text-[var(--color-text-mid)] mt-2 text-base">Coming soon</p>
    </div>
  )
}
