'use client'

import { useState } from 'react'
import { Check } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Switch } from '@/components/ui/switch'
import { Textarea } from '@/components/ui/textarea'
import { FormField } from '@/components/shared/form-field'
import { SectionCard } from '@/components/shared/section-card'
import { branches, clinic } from '@/lib/mock-data'

const reminders = [
  { id: 'r-sms', label: 'SMS appointment reminders', hint: '24 hours before each appointment', on: true },
  { id: 'r-email', label: 'Email appointment reminders', hint: '48 hours before each appointment', on: true },
  { id: 'r-recall', label: 'Recall follow-ups', hint: 'Notify patients due for a 6-month check-up', on: false },
]

export function ClinicSettingsForm() {
  const [saved, setSaved] = useState(false)
  return (
    <form
      className="flex flex-col gap-6"
      onChange={() => setSaved(false)}
      onSubmit={(e) => {
        e.preventDefault()
        setSaved(true)
      }}
    >
      <SectionCard title="Clinic profile" description="Shown on invoices and prescriptions." bodyClassName="grid gap-4 p-5 sm:grid-cols-2">
        <FormField id="c-name" label="Clinic name">
          <Input id="c-name" defaultValue={clinic.name} required />
        </FormField>
        <FormField id="c-reg" label="Registration no.">
          <Input id="c-reg" defaultValue={clinic.registration} />
        </FormField>
        <FormField id="c-phone" label="Phone">
          <Input id="c-phone" type="tel" defaultValue={clinic.phone} />
        </FormField>
        <FormField id="c-email" label="Email">
          <Input id="c-email" type="email" defaultValue={clinic.email} />
        </FormField>
        <FormField id="c-address" label="Address" className="sm:col-span-2">
          <Textarea id="c-address" rows={2} defaultValue={clinic.address} />
        </FormField>
      </SectionCard>

      <SectionCard title="Branches" description="Locations patients can be booked at.">
        <ul className="divide-y divide-border">
          {branches.map((b, i) => (
            <li key={b} className="flex items-center justify-between px-5 py-3 text-sm">
              <span className="font-medium">{b}</span>
              <span className="text-muted-foreground">{i === 0 ? 'Main branch' : 'Branch'}</span>
            </li>
          ))}
        </ul>
      </SectionCard>

      <SectionCard title="Patient reminders" bodyClassName="divide-y divide-border">
        {reminders.map((r) => (
          <label key={r.id} htmlFor={r.id} className="flex items-center justify-between gap-4 px-5 py-3">
            <span className="flex flex-col">
              <span className="text-sm font-medium">{r.label}</span>
              <span className="text-xs text-muted-foreground">{r.hint}</span>
            </span>
            <Switch id={r.id} defaultChecked={r.on} />
          </label>
        ))}
      </SectionCard>

      <div className="flex items-center justify-end gap-3">
        {saved && (
          <span role="status" className="flex items-center gap-1.5 text-sm text-success">
            <Check className="size-4" aria-hidden />
            Changes saved
          </span>
        )}
        <Button type="submit">Save changes</Button>
      </div>
    </form>
  )
}
