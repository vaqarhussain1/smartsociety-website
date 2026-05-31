import type { Metadata } from 'next'

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://smartsociety.webcom.pk'

export function generateMetadata(): Metadata {
  return {
    title: 'Webcom Technologies — SmartSociety',
    description:
      'Webcom Technologies is the technology partner behind SmartSociety — building intelligent software for housing societies across Pakistan.',
    openGraph: {
      title: 'Webcom Technologies',
      description:
        'Webcom Technologies is the technology partner behind SmartSociety — building intelligent software for housing societies across Pakistan.',
      url: `${siteUrl}/webcom`,
      siteName: 'SmartSociety',
      type: 'website',
    },
  }
}

export default function WebcomPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[var(--color-surface)] pt-20">
      <h1 className="text-[var(--color-navy)] font-semibold text-2xl">Webcom Technologies</h1>
      <p className="text-[var(--color-text-mid)] mt-2 text-base">Coming soon</p>
    </div>
  )
}
