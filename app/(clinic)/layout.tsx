import { AppShell } from '@/components/app-shell/app-shell'

export default function ClinicLayout({ children }: { children: React.ReactNode }) {
  return <AppShell variant="clinic">{children}</AppShell>
}
