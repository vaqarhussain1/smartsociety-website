import type { Metadata } from 'next'

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://smartsociety.webcom.pk'

export function generateMetadata(): Metadata {
  return {
    title: 'Book a Demo — SmartSociety',
    description:
      'See SmartSociety in action. Book a live demo with Webcom\'s team — we\'ll contact you on WhatsApp within 24 hours.',
    openGraph: {
      title: 'Book a Demo',
      description:
        'See SmartSociety in action. Book a live demo with Webcom\'s team — we\'ll contact you on WhatsApp within 24 hours.',
      url: `${siteUrl}/contact`,
      siteName: 'SmartSociety',
      type: 'website',
    },
  }
}

export default function ContactPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[var(--color-surface)] pt-20">
      <h1 className="text-[var(--color-navy)] font-semibold text-2xl">Book a Demo</h1>
      <p className="text-[var(--color-text-mid)] mt-2 text-base">Coming soon</p>
    </div>
  )
}
