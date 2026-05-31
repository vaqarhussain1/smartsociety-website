export interface SecurityPillar {
  id: string
  title: string
  description: string
  icon: string
  details: string[]
}

export const securityPillars: SecurityPillar[] = [
  {
    id: 'ownership',
    title: 'Data Ownership',
    description:
      'Your society owns all resident data, financial records, and operational logs. This data is never sold, shared, or used for advertising.',
    icon: 'Lock',
    details: [
      'Complete data ownership stays with your society',
      'No third-party data sales or profiling',
      'Full audit trails exportable at any time',
      'Data deletion on request — 30-day notice',
    ],
  },
  {
    id: 'encryption',
    title: 'Encryption',
    description:
      'All data in transit and at rest is protected using industry-standard encryption protocols — the same standards used by financial institutions.',
    icon: 'ShieldCheck',
    details: [
      'TLS 1.3 encryption for all data in transit',
      'AES-256 encryption for data at rest',
      'Encrypted database backups with key rotation',
      'Zero unencrypted transmission paths',
    ],
  },
  {
    id: 'hosting',
    title: 'Hosting Options',
    description:
      'Choose the infrastructure model that matches your data sovereignty requirements — from fully managed cloud to on-premise deployment.',
    icon: 'Server',
    details: [
      'Webcom-managed cloud (default): auto-scaling, 99.9% uptime SLA',
      'On-premise: deploy on your own servers in your data centre',
      'Private cloud: isolated VPC on AWS, Azure, or GCP',
      'Hybrid: split sensitive data on-premise, services in cloud',
    ],
  },
  {
    id: 'compliance',
    title: 'Compliance',
    description:
      'SmartSociety meets and exceeds international data protection and payment processing standards applicable to housing operations in Pakistan.',
    icon: 'ClipboardCheck',
    details: [
      'TLS 1.3 for secure communication',
      'AES-256 encryption at rest',
      'PCI-DSS compliant payment processing',
      'GDPR-aligned data retention policies',
      'Annual third-party security audits',
    ],
  },
  {
    id: 'incident-response',
    title: 'Incident Response',
    description:
      'A documented, tested incident response process ensures rapid detection, containment, and communication in the event of a security issue.',
    icon: 'ShieldAlert',
    details: [
      '24/7 automated security monitoring and alerting',
      'Dedicated incident response team on call',
      'Society notification within 24 hours of any breach',
      'Post-incident analysis report provided',
      'Quarterly penetration testing by third-party auditors',
    ],
  },
]
