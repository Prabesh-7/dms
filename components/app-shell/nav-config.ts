import {
  BarChart3,
  Boxes,
  Building2,
  CalendarDays,
  ClipboardList,
  FileSignature,
  LayoutDashboard,
  LifeBuoy,
  Pill,
  Receipt,
  Repeat,
  Settings2,
  Stethoscope,
  Tags,
  Users,
  UsersRound,
  Wallet,
  type LucideIcon,
} from 'lucide-react'

export type NavItem = { label: string; href: string; icon: LucideIcon }
export type NavGroup = { label?: string; items: NavItem[] }

export const clinicNav: NavGroup[] = [
  { items: [{ label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard }] },
  {
    label: 'Clinical',
    items: [
      { label: 'Patients', href: '/patients', icon: Users },
      { label: 'Appointments', href: '/appointments', icon: CalendarDays },
      { label: 'Follow-ups', href: '/follow-ups', icon: Repeat },
      { label: 'Treatments', href: '/treatments', icon: Stethoscope },
    ],
  },
  {
    label: 'Records',
    items: [
      { label: 'Prescriptions', href: '/prescriptions', icon: Pill },
      { label: 'Consent Forms', href: '/consent-forms', icon: FileSignature },
    ],
  },
  {
    label: 'Finance',
    items: [
      { label: 'Billing', href: '/billing', icon: Receipt },
      { label: 'Expenses', href: '/expenses', icon: Wallet },
      { label: 'Inventory', href: '/inventory', icon: Boxes },
    ],
  },
  { label: 'Insights', items: [{ label: 'Reports', href: '/reports', icon: BarChart3 }] },
  {
    label: 'Settings',
    items: [
      { label: 'Staff & Roles', href: '/settings/staff', icon: UsersRound },
      { label: 'Clinic Profile', href: '/settings/clinic', icon: Settings2 },
    ],
  },
]

export const adminNav: NavGroup[] = [
  {
    items: [
      { label: 'Dashboard', href: '/admin', icon: LayoutDashboard },
      { label: 'Clinics', href: '/admin/clinics', icon: Building2 },
      { label: 'Plans', href: '/admin/plans', icon: Tags },
      { label: 'Support Logs', href: '/admin/support-logs', icon: LifeBuoy },
    ],
  },
]

export const searchablePages = [...clinicNav.flatMap((g) => g.items)]

export { ClipboardList }
