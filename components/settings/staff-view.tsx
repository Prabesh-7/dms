'use client'

import { useState } from 'react'
import { MoreHorizontal, UserPlus } from 'lucide-react'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { DataTable, type Column } from '@/components/shared/data-table'
import { FormField } from '@/components/shared/form-field'
import { StatusBadge } from '@/components/shared/status-badge'
import { staff as seed, type Role, type StaffMember } from '@/lib/mock-data'
import { initials } from '@/lib/format'

const roles: { role: Role; summary: string }[] = [
  { role: 'Owner', summary: 'Full access, billing, staff and clinic settings' },
  { role: 'Dentist', summary: 'Patients, treatments, prescriptions, own schedule' },
  { role: 'Receptionist', summary: 'Appointments, patient intake, invoices and payments' },
]

export function StaffView() {
  const [members, setMembers] = useState(seed)
  const [inviteOpen, setInviteOpen] = useState(false)
  const [role, setRole] = useState<Role>('Receptionist')

  const update = (id: string, patch: Partial<StaffMember>) => setMembers((prev) => prev.map((m) => (m.id === id ? { ...m, ...patch } : m)))

  const columns: Column<StaffMember>[] = [
    {
      key: 'name',
      header: 'Member',
      cell: (m) => (
        <div className="flex items-center gap-3">
          <Avatar className="size-8">
            <AvatarFallback className="text-xs">{initials(m.name)}</AvatarFallback>
          </Avatar>
          <div className="flex flex-col">
            <span className="font-medium">{m.name}</span>
            <span className="text-xs text-muted-foreground">{m.email}</span>
          </div>
        </div>
      ),
    },
    { key: 'role', header: 'Role', cell: (m) => m.role },
    { key: 'status', header: 'Status', cell: (m) => <StatusBadge status={m.status} /> },
    { key: 'last', header: 'Last active', cell: (m) => <span className="text-muted-foreground">{m.lastActive}</span> },
    {
      key: 'actions',
      header: <span className="sr-only">Actions</span>,
      align: 'right',
      cell: (m) =>
        m.role === 'Owner' ? null : (
          <DropdownMenu>
            <DropdownMenuTrigger render={<Button size="icon-sm" variant="ghost" aria-label={`Actions for ${m.name}`} />}>
              <MoreHorizontal />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {(['Dentist', 'Receptionist'] as Role[])
                .filter((r) => r !== m.role)
                .map((r) => (
                  <DropdownMenuItem key={r} onClick={() => update(m.id, { role: r })}>
                    Change role to {r}
                  </DropdownMenuItem>
                ))}
              {m.status === 'deactivated' ? (
                <DropdownMenuItem onClick={() => update(m.id, { status: 'active' })}>Reactivate</DropdownMenuItem>
              ) : (
                <DropdownMenuItem variant="destructive" onClick={() => update(m.id, { status: 'deactivated' })}>
                  Deactivate
                </DropdownMenuItem>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
        ),
    },
  ]

  return (
    <>
      <div className="grid gap-4 md:grid-cols-3">
        {roles.map((r) => (
          <div key={r.role} className="flex flex-col gap-1 rounded-xl border border-border bg-card p-4">
            <div className="flex items-center justify-between">
              <span className="font-medium">{r.role}</span>
              <span className="text-sm text-muted-foreground tabular-nums">{members.filter((m) => m.role === r.role && m.status !== 'deactivated').length}</span>
            </div>
            <p className="text-sm text-muted-foreground">{r.summary}</p>
          </div>
        ))}
      </div>
      <DataTable
        columns={columns}
        rows={members}
        getRowId={(m) => m.id}
        toolbar={
          <Button className="ml-auto" onClick={() => setInviteOpen(true)}>
            <UserPlus data-icon="inline-start" />
            Invite member
          </Button>
        }
      />
      <Dialog open={inviteOpen} onOpenChange={setInviteOpen}>
        <DialogContent className="sm:max-w-sm">
          <form
            className="flex flex-col gap-4"
            onSubmit={(e) => {
              e.preventDefault()
              const fd = new FormData(e.currentTarget)
              setMembers((prev) => [...prev, { id: `S-${prev.length + 1}`, name: String(fd.get('name')), email: String(fd.get('email')), role, status: 'invited', lastActive: '—' }])
              setInviteOpen(false)
            }}
          >
            <DialogHeader>
              <DialogTitle>Invite team member</DialogTitle>
              <DialogDescription>They&apos;ll receive an email to join Brightsmile Dental.</DialogDescription>
            </DialogHeader>
            <FormField id="inv-name" label="Full name">
              <Input id="inv-name" name="name" required />
            </FormField>
            <FormField id="inv-email" label="Email">
              <Input id="inv-email" name="email" type="email" required />
            </FormField>
            <FormField id="inv-role" label="Role">
              <Select value={role} onValueChange={(v) => setRole(v as Role)}>
                <SelectTrigger id="inv-role" className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Dentist">Dentist</SelectItem>
                  <SelectItem value="Receptionist">Receptionist</SelectItem>
                </SelectContent>
              </Select>
            </FormField>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setInviteOpen(false)}>
                Cancel
              </Button>
              <Button type="submit">Send invite</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </>
  )
}
