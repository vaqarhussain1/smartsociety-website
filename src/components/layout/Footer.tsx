import Link from 'next/link'
import { Download, MessageCircle } from 'lucide-react'
import { footerNav, brochureCTA, whatsappFooter } from '@/data/navigation'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer
      aria-label="Site footer"
      className="[background-color:var(--color-navy)] text-[var(--color-white)]"
    >
      <div className="mx-auto max-w-[1200px] px-6 py-16 md:px-12">
        {/* Site map grid */}
        <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-3">
          {footerNav.map((section) => (
            <div key={section.title}>
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-widest text-[var(--color-teal)]">
                {section.title}
              </h3>
              <ul className="flex flex-col gap-2">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-[var(--color-white)]/80 transition-colors hover:text-[var(--color-teal)]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="my-10 border-t border-[var(--color-white)]/10" />

        {/* Bottom row: CTAs + copyright */}
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-4">
            {/* Brochure download — static <a>, upgraded to BrochureDownload component in Story 2.3 */}
            <a
              href={brochureCTA.href}
              download
              className="flex min-h-[44px] items-center gap-2 rounded-lg border border-[var(--color-teal)] px-5 py-2.5 text-sm font-semibold text-[var(--color-teal)] transition-colors hover:bg-[var(--color-teal)] hover:text-[var(--color-navy)]"
            >
              <Download size={16} aria-hidden="true" />
              {brochureCTA.label}
            </a>

            {/* WhatsApp link */}
            <a
              href={whatsappFooter.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[44px] items-center gap-2 rounded-lg bg-[var(--color-teal)] px-5 py-2.5 text-sm font-semibold text-[var(--color-navy)] transition-colors hover:bg-[var(--color-teal-dark)]"
            >
              <MessageCircle size={16} aria-hidden="true" />
              {whatsappFooter.label}
            </a>
          </div>

          {/* Copyright */}
          <p className="text-sm text-[var(--color-white)]/50">
            © {currentYear} Webcom Technologies. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
