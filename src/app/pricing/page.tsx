import type { Metadata } from 'next'

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://smartsociety.webcom.pk'

export function generateMetadata(): Metadata {
  return {
    title: 'Transparent Pricing & ROI Calculator — SmartSociety',
    description:
      'At Rs. 100 per unit per month, SmartSociety pays for itself. Calculate your society\'s ROI in under 60 seconds.',
    openGraph: {
      title: 'Transparent Pricing & ROI Calculator',
      description:
        'At Rs. 100 per unit per month, SmartSociety pays for itself. Calculate your society\'s ROI in under 60 seconds.',
      url: `${siteUrl}/pricing`,
      siteName: 'SmartSociety',
      type: 'website',
    },
  }
}

export default function PricingPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[var(--color-surface)] pt-20">
      <h1 className="text-[var(--color-navy)] font-semibold text-2xl">Pricing</h1>
      <p className="text-[var(--color-text-mid)] mt-2 text-base">Coming soon</p>
    </div>
  )
}
