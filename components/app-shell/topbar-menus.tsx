'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Bell, CalendarPlus, FilePlus2, LogOut, Plus, ShieldCheck, Stethoscope, UserPlus } from 'lucide-react'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { NewAppointmentDialog } from '@/components/dialogs/new-appointment-dialog'
import { NewInvoiceDialog } from '@/components/dialogs/new-invoice-dialog'
import { NewPatientSheet } from '@/components/dialogs/new-patient-sheet'
import { notifications } from '@/lib/mock-data'
import { initials } from '@/lib/format'
import { cn } from '@/lib/utils'

export function NewMenu() {
  const [dialog, setDialog] = useState<'patient' | 'appointment' | 'invoice' | null>(null)
  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger render={<Button />}>
          <Plus data-icon="inline-start" />
          <span className="hidden sm:inline">New</span>
          <span className="sr-only sm:hidden">New</span>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-48">
          <DropdownMenuItem onClick={() => setDialog('patient')}>
            <UserPlus />
            Patient
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => setDialog('appointment')}>
            <CalendarPlus />
            Appointment
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => setDialog('invoice')}>
            <FilePlus2 />
            Invoice
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <NewPatientSheet open={dialog === 'patient'} onOpenChange={(o) => !o && setDialog(null)} />
      <NewAppointmentDialog open={dialog === 'appointment'} onOpenChange={(o) => !o && setDialog(null)} />
      <NewInvoiceDialog open={dialog === 'invoice'} onOpenChange={(o) => !o && setDialog(null)} />
    </>
  )
}

export function NotificationsMenu() {
  const [items, setItems] = useState(notifications)
  const unread = items.filter((n) => n.unread).length
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="ghost" size="icon" className="relative" aria-label={`Notifications, ${unread} unread`} />}>
        <Bell />
        {unread > 0 && <span aria-hidden className="absolute top-2 right-2 size-2 rounded-full bg-destructive ring-2 ring-card" />}
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-80">
        <DropdownMenuGroup>
          <DropdownMenuLabel className="flex items-center justify-between">
            Notifications
            {unread > 0 && (
              <button type="button" className="rounded text-xs font-normal text-primary hover:underline" onClick={() => setItems((ns) => ns.map((n) => ({ ...n, unread: false })))}>
                Mark all read
              </button>
            )}
          </DropdownMenuLabel>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        {items.map((n) => (
          <DropdownMenuItem key={n.id} className="items-start gap-3 py-2">
            <span aria-hidden className={cn('mt-1.5 size-1.5 shrink-0 rounded-full', n.unread ? 'bg-primary' : 'bg-transparent')} />
            <span className="flex min-w-0 flex-col gap-0.5">
              <span className="font-medium">{n.title}</span>
              <span className="text-xs text-muted-foreground">{n.detail}</span>
              <span className="text-xs text-muted-foreground">{n.time}</span>
            </span>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export function UserMenu({ variant }: { variant: 'clinic' | 'admin' }) {
  const router = useRouter()
  const [role, setRole] = useState('Owner')
  const user = variant === 'admin' ? { name: 'Maya Torres', email: 'maya@dentaflow.io', role: 'Super admin' } : { name: 'Dr. Sarah Chen', email: 'sarah.chen@brightsmile.dental', role }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <button
            type="button"
            className="flex items-center gap-2 rounded-lg p-1 text-left transition-colors hover:bg-muted"
            aria-label={`Account menu for ${user.name}`}
          />
        }
      >
        <Avatar size="sm">
          <AvatarFallback className="bg-accent text-xs font-medium text-accent-foreground">{initials(user.name)}</AvatarFallback>
        </Avatar>
        <span className="hidden flex-col leading-tight lg:flex">
          <span className="text-sm font-medium">{user.name}</span>
        </span>
        <Badge variant="secondary" className="hidden bg-primary/10 text-primary sm:inline-flex">
          {user.role}
        </Badge>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-60">
        <DropdownMenuGroup>
          <DropdownMenuLabel className="flex flex-col gap-0.5">
            <span className="text-sm font-medium text-foreground">{user.name}</span>
            <span className="font-normal">{user.email}</span>
          </DropdownMenuLabel>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        {variant === 'clinic' && (
          <>
            <DropdownMenuGroup>
              <DropdownMenuLabel>Preview as role</DropdownMenuLabel>
              <DropdownMenuRadioGroup value={role} onValueChange={(v) => setRole(v as string)}>
                {['Owner', 'Dentist', 'Receptionist'].map((r) => (
                  <DropdownMenuRadioItem key={r} value={r}>
                    {r}
                  </DropdownMenuRadioItem>
                ))}
              </DropdownMenuRadioGroup>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
          </>
        )}
        <DropdownMenuItem onClick={() => router.push(variant === 'clinic' ? '/admin' : '/dashboard')}>
          {variant === 'clinic' ? <ShieldCheck /> : <Stethoscope />}
          {variant === 'clinic' ? 'Platform Admin' : 'Open clinic app'}
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => router.push('/login')}>
          <LogOut />
          Sign out
          <DropdownMenuShortcut>⇧⌘Q</DropdownMenuShortcut>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
