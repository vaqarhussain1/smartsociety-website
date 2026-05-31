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
  { label: 'Pricing', href: '/pricing' },
  { label: 'How It Works', href: '/how-it-works' },
  { label: 'White Label', href: '/white-label' },
  { label: 'Security', href: '/security' },
]

// CTA buttons in header — primary and secondary
export const ctaButtons: NavCTA[] = [
  {
    label: 'Book a Demo',
    href: '/contact?type=demo',
    variant: 'primary',
  },
  {
    label: 'White Label Enquiry',
    href: '/contact?type=whitelabel',
    variant: 'secondary',
  },
]

// Footer site map sections
export const footerNav: FooterSection[] = [
  {
    title: 'Platform',
    links: [
      { label: 'Features', href: '/features' },
      { label: 'Pricing', href: '/pricing' },
      { label: 'How It Works', href: '/how-it-works' },
      { label: 'ROI Calculator', href: '/pricing#roi' },
      { label: 'Marketplace', href: '/marketplace' },
    ],
  },
  {
    title: 'Solutions',
    links: [
      { label: 'Housing Societies', href: '/solutions' },
      { label: 'White Label', href: '/white-label' },
      { label: 'Data Security', href: '/security' },
      { label: 'Why SmartSociety', href: '/why-us' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Webcom', href: '/webcom' },
      { label: 'Contact Us', href: '/contact' },
      { label: 'Download Brochure', href: '/brochure.pdf' },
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
