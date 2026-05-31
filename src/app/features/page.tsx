import type { Metadata } from 'next'

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://smartsociety.webcom.pk'

export function generateMetadata(): Metadata {
  return {
    title: 'Smart Features for Housing Societies — SmartSociety',
    description:
      'Billing, security, complaints, marketplace and more — all your society\'s operations in one management platform.',
    openGraph: {
      title: 'Smart Features for Housing Societies',
      description:
        'Billing, security, complaints, marketplace and more — all your society\'s operations in one management platform.',
      url: `${siteUrl}/features`,
      siteName: 'SmartSociety',
      type: 'website',
    },
  }
}

export default function FeaturesPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[var(--color-surface)] pt-20">
      <h1 className="text-[var(--color-navy)] font-semibold text-2xl">Features</h1>
      <p className="text-[var(--color-text-mid)] mt-2 text-base">Coming soon</p>
    </div>
  )
}
