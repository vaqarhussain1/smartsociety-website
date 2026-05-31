import type { Metadata } from 'next'

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://smartsociety.webcom.pk'

export function generateMetadata(): Metadata {
  return {
    title: 'Role-Based Access Control — SmartSociety',
    description:
      'Granular per-feature permissions for committee members, accounts staff, security teams, and property managers.',
    openGraph: {
      title: 'Role-Based Access Control',
      description:
        'Granular per-feature permissions for committee members, accounts staff, security teams, and property managers.',
      url: `${siteUrl}/features/roles-permissions`,
      siteName: 'SmartSociety',
      type: 'website',
    },
  }
}

export default function RolesPermissionsPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[var(--color-surface)] pt-20">
      <h1 className="text-[var(--color-navy)] font-semibold text-2xl">Roles & Permissions</h1>
      <p className="text-[var(--color-text-mid)] mt-2 text-base">Coming soon</p>
    </div>
  )
}
