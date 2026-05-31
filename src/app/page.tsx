import type { Metadata } from 'next'

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://smartsociety.webcom.pk'

export function generateMetadata(): Metadata {
  return {
    title: "Pakistan's First Smart Society Platform — SmartSociety",
    description:
      'SmartSociety by Webcom Technologies helps housing societies improve billing collection by 40%, manage security, and engage residents — all from one platform.',
    openGraph: {
      title: "Pakistan's First Smart Society Platform",
      description:
        '40% billing recovery improvement. 100,000+ residents managed. Discover how SmartSociety transforms housing society operations.',
      url: `${siteUrl}/`,
      siteName: 'SmartSociety',
      type: 'website',
    },
  }
}

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[var(--color-surface)] pt-20">
      <h1 className="text-[var(--color-navy)] font-semibold text-2xl">
        SmartSociety
      </h1>
      <p className="text-[var(--color-text-mid)] mt-2 text-base">
        Coming soon — design system established
      </p>
    </div>
  )
}
