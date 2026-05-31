export interface Feature {
  id: string
  title: string
  description: string
  icon: string
}

export const management: Feature[] = [
  {
    id: 'billing-engine',
    title: 'Billing Engine',
    description:
      'Automated monthly billing with customisable fee schedules, late payment penalties, and bulk invoice generation for all residential units.',
    icon: 'ReceiptText',
  },
  {
    id: 'payment-reconciliation',
    title: 'Payment Reconciliation',
    description:
      'Real-time reconciliation of bank transfers, online payments, and cash collections with automated ledger updates and discrepancy alerts.',
    icon: 'BadgeCheck',
  },
  {
    id: 'tenant-registration',
    title: 'Tenant Registration',
    description:
      'Digital onboarding for owners and tenants with document uploads, approval workflows, and occupancy tracking per unit.',
    icon: 'UserPlus',
  },
  {
    id: 'home-worker-tracking',
    title: 'Home Worker Tracking',
    description:
      'Centralised registry of domestic helpers, drivers, and maintenance staff with entry/exit logs and background verification status.',
    icon: 'HardHat',
  },
  {
    id: 'vehicle-tagging',
    title: 'Vehicle Tagging',
    description:
      'RFID and manual vehicle registration with parking slot assignments, visitor vehicle passes, and automated gate access integration.',
    icon: 'Car',
  },
  {
    id: 'complaint-management',
    title: 'Complaint Management',
    description:
      'Structured ticketing system for resident complaints with SLA tracking, department routing, escalation rules, and resolution analytics.',
    icon: 'MessageSquareWarning',
  },
  {
    id: 'security-module',
    title: 'Security Module',
    description:
      'Visitor management with pre-approved passes, guard duty logs, incident reporting, and CCTV integration hooks for the main gate.',
    icon: 'ShieldCheck',
  },
  {
    id: 'sos-alerts',
    title: 'SOS Alerts',
    description:
      'One-tap emergency alerts from resident app to security desk with GPS location, instant broadcast to guards, and incident logging.',
    icon: 'Siren',
  },
  {
    id: 'advertisement-management',
    title: 'Advertisement Management',
    description:
      'Controlled notice board for society-approved commercial listings, event announcements, and local business promotions.',
    icon: 'Megaphone',
  },
  {
    id: 'marketplace-admin',
    title: 'Marketplace Admin',
    description:
      'Oversight dashboard for the resident-to-resident marketplace — approve listings, manage categories, and monitor transaction activity.',
    icon: 'Store',
  },
  {
    id: 'commercial-registration',
    title: 'Commercial Registration',
    description:
      'Registry of all commercial units within the society — shops, clinics, offices — with separate billing, NOC tracking, and renewal management.',
    icon: 'Building2',
  },
  {
    id: 'revenue-analytics',
    title: 'Revenue Analytics',
    description:
      'Real-time dashboards for collection rates, outstanding dues, revenue trends, and budget vs. actual comparisons across all income streams.',
    icon: 'TrendingUp',
  },
  {
    id: 'communication-hub',
    title: 'Communication Hub',
    description:
      'Multi-channel broadcasts via app push notifications, SMS, and email to all residents, specific blocks, or individual units.',
    icon: 'Radio',
  },
  {
    id: 'roles-permissions',
    title: 'Roles & Permissions',
    description:
      'Granular role-based access control for committee members, accounts staff, security staff, and property managers — per-feature permission assignment.',
    icon: 'KeyRound',
  },
  {
    id: 'data-sovereignty',
    title: 'Data Sovereignty',
    description:
      'Your society data stays under your control — choose Webcom-managed cloud, on-premise, or private cloud hosting with full data export at any time.',
    icon: 'DatabaseZap',
  },
]

export const resident: Feature[] = [
  {
    id: 'bill-payment',
    title: 'Bill Payment',
    description:
      'View monthly maintenance bills, outstanding dues, and payment history — pay directly in-app via bank transfer or card.',
    icon: 'CreditCard',
  },
  {
    id: 'complaint-submission',
    title: 'Complaint Submission',
    description:
      'Raise complaints for common area issues, security concerns, or neighbour disputes with photo attachments and real-time status tracking.',
    icon: 'ClipboardPen',
  },
  {
    id: 'visitor-passes',
    title: 'Visitor Pass Management',
    description:
      'Pre-authorise guests with digital passes sent via WhatsApp — gate guards scan to grant access without calling the resident.',
    icon: 'QrCode',
  },
  {
    id: 'sos-resident',
    title: 'Emergency SOS',
    description:
      'Single-tap SOS button alerts security immediately with your unit location — for medical emergencies, intrusions, or safety incidents.',
    icon: 'TriangleAlert',
  },
  {
    id: 'marketplace-access',
    title: 'Marketplace',
    description:
      'Buy and sell within your society — second-hand furniture, appliances, and services from verified neighbours only.',
    icon: 'ShoppingBag',
  },
  {
    id: 'community-notices',
    title: 'Community Notices',
    description:
      'Receive management announcements, meeting schedules, maintenance shutdowns, and event invitations directly in the app.',
    icon: 'BellRing',
  },
  {
    id: 'maintenance-requests',
    title: 'Maintenance Requests',
    description:
      'Request plumbing, electrical, or general repairs from the society maintenance team with scheduling confirmation and completion sign-off.',
    icon: 'Wrench',
  },
  {
    id: 'vehicle-management',
    title: 'Vehicle Management',
    description:
      'Register owned vehicles and request visitor parking passes — manage multiple vehicles per unit from one screen.',
    icon: 'CarFront',
  },
  {
    id: 'home-worker-passes',
    title: 'Home Worker Passes',
    description:
      'Issue digital entry authorisation for your maids, drivers, and domestic helpers — gate logs every entry and exit automatically.',
    icon: 'IdCard',
  },
  {
    id: 'document-vault',
    title: 'Document Vault',
    description:
      'Access your tenancy agreement, NOC letters, receipts, and society bylaws digitally — always available without visiting the office.',
    icon: 'FolderOpen',
  },
]

export const additional: Feature[] = [
  {
    id: 'white-label',
    title: 'White Label Platform',
    description:
      "Launch SmartSociety under your own brand — custom app name, icon, colour scheme, and domain for your entire housing portfolio.",
    icon: 'Palette',
  },
  {
    id: 'api-integrations',
    title: 'API & Integrations',
    description:
      "Connect with payment gateways, ERP systems, CCTV platforms, and access control hardware via SmartSociety's open REST API.",
    icon: 'Plug',
  },
  {
    id: 'multi-society',
    title: 'Multi-Society Management',
    description:
      'Manage a portfolio of housing societies from a single admin panel — consolidated reporting across all properties.',
    icon: 'LayoutGrid',
  },
  {
    id: 'offline-mode',
    title: 'Offline Mode',
    description:
      'Critical guard and resident functions work without internet — gate logs and emergency alerts sync when connectivity is restored.',
    icon: 'WifiOff',
  },
]
