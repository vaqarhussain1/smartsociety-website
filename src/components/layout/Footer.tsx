import Link from 'next/link'
import { MessageCircle } from 'lucide-react'

const footerLinks = [
  { label: 'Features', href: '/features' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
]

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer
      aria-label="Site footer"
      className="[background-color:var(--color-navy)] text-[var(--color-white)] border-t border-white/5"
    >
      <div className="mx-auto max-w-[1200px] px-6 py-16 md:px-12">
        <div className="flex flex-col gap-12 md:flex-row md:items-start md:justify-between">

          {/* Brand */}
          <div className="max-w-xs">
            <p className="text-xl font-bold text-white mb-3">SmartSociety</p>
            <p className="text-sm text-white/50 leading-relaxed">
              Pakistan&apos;s first intelligent society management platform.
              Built by Webcom Technologies — 20+ years of enterprise software delivery.
            </p>
            <a
              href="https://wa.me/923218513500?text=Hi%2C%20I'm%20interested%20in%20SmartSociety"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[var(--color-teal)] px-4 py-2 text-sm font-semibold text-[var(--color-navy)] transition-colors hover:bg-[var(--color-teal-dark)]"
            >
              <MessageCircle size={16} aria-hidden="true" />
              Chat on WhatsApp
            </a>
          </div>

          {/* Nav links */}
          <div className="flex flex-wrap gap-10">
            <div>
              <h3 className="mb-4 text-xs font-semibold uppercase tracking-widest text-[var(--color-teal)]">
                Platform
              </h3>
              <ul className="flex flex-col gap-2.5">
                {footerLinks.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="text-sm text-white/60 transition-colors hover:text-[var(--color-teal)]"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="mb-4 text-xs font-semibold uppercase tracking-widest text-[var(--color-teal)]">
                Company
              </h3>
              <ul className="flex flex-col gap-2.5">
                <li>
                  <a
                    href="https://webcom.pk"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-white/60 transition-colors hover:text-[var(--color-teal)]"
                  >
                    Webcom Technologies
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:info@webcom-technologies.com"
                    className="text-sm text-white/60 transition-colors hover:text-[var(--color-teal)]"
                  >
                    info@webcom-technologies.com
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 border-t border-white/10 pt-8 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-white/40">
            © {currentYear} Webcom Technologies (Pvt.) Ltd. All rights reserved.
          </p>
          <p className="text-sm text-white/40">
            Lahore, Pakistan
          </p>
        </div>
      </div>
    </footer>
  )
}
