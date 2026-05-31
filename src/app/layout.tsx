import type { Metadata } from 'next'
import { Plus_Jakarta_Sans, Inter } from 'next/font/google'
import { LazyMotion, domAnimation } from 'framer-motion'
import { StickyNav, NavSentinel } from '@/components/layout/StickyNav'
import { Footer } from '@/components/layout/Footer'
import './globals.css'

const jakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-jakarta',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'SmartSociety — Intelligent Society Management',
  description:
    'SmartSociety by Webcom Technologies helps housing societies manage billing, security, complaints, and communication — all in one platform.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${jakartaSans.variable} ${inter.variable} antialiased`}
    >
      <body>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:font-semibold focus:bg-[var(--color-teal)] focus:text-[var(--color-navy)]"
        >
          Skip to main content
        </a>
        <LazyMotion features={domAnimation} strict>
          <StickyNav />
          <main id="main-content">
            <NavSentinel />
            {children}
          </main>
          <Footer />
        </LazyMotion>
      </body>
    </html>
  )
}
