export interface Stat {
  id: string
  value: number
  suffix: string
  label: string
  context?: string
}

export interface ClientProof {
  id: string
  name: string
  stat: string
  outcome: string
  logoAlt: string
  logoSrc?: string
}

export const stats: Stat[] = [
  {
    id: 'residents',
    value: 100000,
    suffix: '+',
    label: 'Active Residents',
    context: 'across all managed societies',
  },
  {
    id: 'societies',
    value: 12,
    suffix: '+',
    label: 'Societies Managed',
    context: 'across Pakistan',
  },
  {
    id: 'complaints',
    value: 50000,
    suffix: '+',
    label: 'Complaints Resolved',
    context: 'with average 48hr resolution',
  },
  {
    id: 'transactions',
    value: 2000000,
    suffix: '+',
    label: 'Monthly Transactions',
    context: 'processed through SmartSociety',
  },
]

export const clientProof: ClientProof[] = [
  {
    id: 'wechs',
    name: 'W.E.C.H.S Multan',
    stat: '100,000+ Active Residents',
    outcome: '40% Improvement in Billing Recovery',
    logoAlt: 'W.E.C.H.S logo',
  },
  {
    id: 'sahar-villas',
    name: 'Sahar Villas',
    stat: '500+ Units',
    outcome: 'Digitised from manual ledgers in 30 days',
    logoAlt: 'Sahar Villas logo',
  },
]
