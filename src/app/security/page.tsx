import type { Metadata } from 'next'

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://smartsociety.webcom.pk'

export function generateMetadata(): Metadata {
  return {
    title: 'Data Security & Sovereignty — SmartSociety',
    description:
      'Your society owns all its data. TLS 1.3, AES-256 encryption, and hosting options from managed cloud to on-premise.',
    openGraph: {
      title: 'Data Security & Sovereignty',
      description:
        'Your society owns all its data. TLS 1.3, AES-256 encryption, and hosting options from managed cloud to on-premise.',
      url: `${siteUrl}/security`,
      siteName: 'SmartSociety',
      type: 'website',
    },
  }
}

export default function SecurityPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[var(--color-surface)] pt-20">
      <h1 className="text-[var(--color-navy)] font-semibold text-2xl">Data Security</h1>
      <p className="text-[var(--color-text-mid)] mt-2 text-base">Coming soon</p>
    </div>
  )
}
