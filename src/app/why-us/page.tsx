import type { Metadata } from 'next'

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://smartsociety.webcom.pk'

export function generateMetadata(): Metadata {
  return {
    title: 'Why SmartSociety — SmartSociety',
    description:
      'Trusted by 100,000+ residents. See why housing societies choose SmartSociety over manual processes and spreadsheets.',
    openGraph: {
      title: 'Why SmartSociety',
      description:
        'Trusted by 100,000+ residents. See why housing societies choose SmartSociety over manual processes and spreadsheets.',
      url: `${siteUrl}/why-us`,
      siteName: 'SmartSociety',
      type: 'website',
    },
  }
}

export default function WhyUsPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[var(--color-surface)] pt-20">
      <h1 className="text-[var(--color-navy)] font-semibold text-2xl">Why SmartSociety</h1>
      <p className="text-[var(--color-text-mid)] mt-2 text-base">Coming soon</p>
    </div>
  )
}
