export interface TimelineStep {
  id: string
  title: string
  description: string
  estimatedDays: number
}

export const onboardingTimeline: TimelineStep[] = [
  {
    id: 'step-1',
    title: 'Discovery & Assessment',
    description:
      'Webcom team meets with society leadership to understand governance structure, unit count, and specific management challenges.',
    estimatedDays: 3,
  },
  {
    id: 'step-2',
    title: 'Data Migration Planning',
    description:
      'We assess existing ledgers, member records, and financial data to plan a smooth import into SmartSociety.',
    estimatedDays: 5,
  },
  {
    id: 'step-3',
    title: 'System Configuration',
    description:
      'SmartSociety is configured with your society structure, fee schedules, block layout, and approval workflows.',
    estimatedDays: 7,
  },
  {
    id: 'step-4',
    title: 'User & Role Setup',
    description:
      'Accounts are created for committee members and staff with roles and permissions assigned per your hierarchy.',
    estimatedDays: 3,
  },
  {
    id: 'step-5',
    title: 'Data Import & Validation',
    description:
      'Historical member data, financial records, and unit ledgers are imported and validated for accuracy before go-live.',
    estimatedDays: 5,
  },
  {
    id: 'step-6',
    title: 'Staff Training',
    description:
      'Webcom conducts hands-on training for office staff and committee members covering all management features.',
    estimatedDays: 3,
  },
  {
    id: 'step-7',
    title: 'Soft Launch',
    description:
      'A limited rollout to a pilot block of residents to test the app experience and gather feedback before full deployment.',
    estimatedDays: 7,
  },
  {
    id: 'step-8',
    title: 'Resident Onboarding',
    description:
      'SMS and in-person promotion drives residents to download the app and activate their accounts — Webcom support on-site.',
    estimatedDays: 5,
  },
  {
    id: 'step-9',
    title: 'Live & Optimisation',
    description:
      'System goes fully live. Webcom provides dedicated support and performance optimisation for the first 30 days post-launch.',
    estimatedDays: 30,
  },
]
