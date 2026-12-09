import type { Metadata } from 'next'
import { AppShell } from '@/components/app-shell/app-shell'

export const metadata: Metadata = { title: { default: 'Platform Admin', template: '%s · Platform Admin · DentaFlow' } }

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <AppShell variant="admin">{children}</AppShell>
}
