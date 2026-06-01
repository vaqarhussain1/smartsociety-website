export interface NavLink {
  label: string
  href: string
}

export interface NavCTA {
  label: string
  href: string
  variant: 'primary' | 'secondary'
}

export interface FooterSection {
  title: string
  links: NavLink[]
}

export interface BrochureCTA {
  label: string
  subLabel: string
  href: string
}

// Main navigation links — rendered in StickyNav header
export const mainNav: NavLink[] = [
  { label: 'Features', href: '/features' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
]

// CTA buttons in header — primary only
export const ctaButtons: NavCTA[] = [
  {
    label: 'Book a Demo',
    href: '/contact',
    variant: 'primary',
  },
]

// Footer site map sections
export const footerNav: FooterSection[] = [
  {
    title: 'Platform',
    links: [
      { label: 'Features', href: '/features' },
      { label: 'Contact Us', href: '/contact' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Webcom', href: '/about' },
      { label: 'Webcom Technologies', href: 'https://webcom.pk', },
    ],
  },
]

// Brochure download CTA (used in footer and contact page)
export const brochureCTA: BrochureCTA = {
  label: 'Download Brochure (PDF)',
  subLabel: 'For your committee presentation',
  href: '/brochure.pdf',
}

export interface WhatsAppContact {
  href: string
  label: string
  message: string
}

export const whatsappFooter: WhatsAppContact = {
  href: "https://wa.me/923218513500?text=Hi%2C%20I'm%20interested%20in%20SmartSociety",
  label: 'Chat on WhatsApp',
  message: "Hi, I'm interested in SmartSociety",
}
