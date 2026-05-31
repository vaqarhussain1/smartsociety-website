// ROI Methodology Constants — LOCKED per PRD spec
// Source: W.E.C.H.S Multan case study (100,000+ residents)
export const SUBSCRIPTION_RATE = 100 // Rs per unit per month
export const BASELINE_COLLECTION_RATE = 0.6 // 60% before SmartSociety
export const IMPROVED_COLLECTION_RATE = 0.84 // 84% with SmartSociety
export const CONSERVATIVE_REVENUE_PER_UNIT = 500 // Rs new revenue per unit/month
export const AVG_MONTHLY_BILL = 3000 // Rs, average monthly maintenance bill per unit

export const ROI_CITATION =
  'Recovery improvement derived from W.E.C.H.S Multan: 100,000+ residents, 40% billing recovery improvement.'

export const ENTERPRISE_UNITS_THRESHOLD = 10000 // units — show "Contact us" above this

export interface PricingTier {
  id: string
  name: string
  description: string
  pricePerUnit: number
  features: string[]
  cta: {
    label: string
    href: string
  }
  recommended: boolean
}

export const pricingTiers: PricingTier[] = [
  {
    id: 'standard',
    name: 'Standard',
    description: 'Everything your society needs to go fully digital — billing, security, communications, and resident app.',
    pricePerUnit: SUBSCRIPTION_RATE,
    features: [
      'Full billing and payment reconciliation',
      'Resident and management mobile apps',
      'Complaint management with SLA tracking',
      'Security module with visitor passes',
      'Communication hub (push, SMS, email)',
      'Revenue analytics dashboard',
      'Up to 5,000 units',
      'Email support',
    ],
    cta: {
      label: 'Book a Demo',
      href: '/contact?type=demo',
    },
    recommended: false,
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    description: 'For large housing schemes and property groups that need unlimited scale, dedicated support, and custom integrations.',
    pricePerUnit: SUBSCRIPTION_RATE,
    features: [
      'Everything in Standard',
      'Unlimited units across multiple societies',
      'Dedicated account manager',
      'Priority 4-hour support response',
      'Custom API integrations',
      'Advanced roles and permissions',
      'Custom reporting and data exports',
      'On-premise or private cloud hosting option',
    ],
    cta: {
      label: 'Contact Sales',
      href: '/contact?type=enterprise',
    },
    recommended: true,
  },
]
