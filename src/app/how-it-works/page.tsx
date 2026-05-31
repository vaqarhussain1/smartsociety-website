import type { Metadata } from 'next'

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://smartsociety.webcom.pk'

export function generateMetadata(): Metadata {
  return {
    title: '9-Step Onboarding Journey — SmartSociety',
    description:
      'From discovery to live in 4–6 weeks. Webcom handles data migration, staff training, and resident onboarding.',
    openGraph: {
      title: '9-Step Onboarding Journey',
      description:
        'From discovery to live in 4–6 weeks. Webcom handles data migration, staff training, and resident onboarding.',
      url: `${siteUrl}/how-it-works`,
      siteName: 'SmartSociety',
      type: 'website',
    },
  }
}

export default function HowItWorksPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[var(--color-surface)] pt-20">
      <h1 className="text-[var(--color-navy)] font-semibold text-2xl">How It Works</h1>
      <p className="text-[var(--color-text-mid)] mt-2 text-base">Coming soon</p>
    </div>
  )
}
