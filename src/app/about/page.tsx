import type { Metadata } from 'next'

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://smartsociety.webcom.pk'

export function generateMetadata(): Metadata {
  return {
    title: 'About SmartSociety — SmartSociety',
    description:
      'SmartSociety is Pakistan\'s leading society management platform, helping housing societies digitalise their operations.',
    openGraph: {
      title: 'About SmartSociety',
      description:
        'SmartSociety is Pakistan\'s leading society management platform, helping housing societies digitalise their operations.',
      url: `${siteUrl}/about`,
      siteName: 'SmartSociety',
      type: 'website',
    },
  }
}

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[var(--color-surface)] pt-20">
      <h1 className="text-[var(--color-navy)] font-semibold text-2xl">About SmartSociety</h1>
      <p className="text-[var(--color-text-mid)] mt-2 text-base">Coming soon</p>
    </div>
  )
}
