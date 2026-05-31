export interface WhiteLabelTier {
  id: string
  name: string
  description: string
  features: string[]
  cta: {
    label: string
    href: string
  }
  highlighted: boolean
}

export const whiteLabelTiers: WhiteLabelTier[] = [
  {
    id: 'starter',
    name: 'Brand Starter',
    description:
      'For emerging property developers and housing projects looking to launch a branded society management platform.',
    features: [
      'Full SmartSociety platform under your brand name',
      'Custom app icon and colour scheme',
      'Up to 3 societies, 2,000 units total',
      'Resident and management apps included',
      'Email support (48-hour response)',
      'Webcom-managed cloud hosting',
    ],
    cta: {
      label: 'Get Started',
      href: '/contact?type=whitelabel',
    },
    highlighted: false,
  },
  {
    id: 'pro',
    name: 'Brand Pro',
    description:
      'For established housing authorities and property groups that need full branding, multi-society scale, and priority support.',
    features: [
      'Everything in Brand Starter',
      'Custom domain (app.yourcompany.com)',
      'Up to 20 societies, 50,000 units total',
      'Advanced marketplace customisation',
      'Custom branding: fonts, splash screens, emails',
      'Priority support (4-hour response)',
      'Dedicated onboarding manager',
    ],
    cta: {
      label: 'Choose Pro',
      href: '/contact?type=whitelabel',
    },
    highlighted: true,
  },
  {
    id: 'enterprise',
    name: 'Brand Enterprise',
    description:
      'For government housing schemes, large real estate corporations, and multi-city portfolio operators requiring unlimited scale.',
    features: [
      'Everything in Brand Pro',
      'Unlimited societies and units',
      'Dedicated account manager',
      '24/7 phone and WhatsApp support',
      'Custom API integrations',
      'White-label partner portal for sub-clients',
      'On-premise or private cloud hosting option',
      'Custom SLA and data residency agreements',
    ],
    cta: {
      label: 'Contact Sales',
      href: '/contact?type=whitelabel',
    },
    highlighted: false,
  },
]
