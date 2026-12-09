'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { FormField } from '@/components/shared/form-field'
import { FilterSelect } from '@/components/shared/filter-select'
import { TODAY, dentists, patients, procedures } from '@/lib/mock-data'

export function NewAppointmentDialog({
  open,
  onOpenChange,
  defaultPatientId,
  defaultDate = TODAY,
  defaultTime = '09:00',
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  defaultPatientId?: string
  defaultDate?: string
  defaultTime?: string
}) {
  const [patient, setPatient] = useState(defaultPatientId ?? patients[0].id)
  const [dentist, setDentist] = useState(dentists[0].id)
  const [procedure, setProcedure] = useState(procedures[0].name)
  const [duration, setDuration] = useState('30')

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>New appointment</DialogTitle>
          <DialogDescription>Book a chair for a patient. They will receive a confirmation SMS.</DialogDescription>
        </DialogHeader>
        <form
          className="flex flex-col gap-4"
          onSubmit={(e) => {
            e.preventDefault()
            onOpenChange(false)
          }}
        >
          <FormField id="na-patient" label="Patient">
            <FilterSelect
              id="na-patient"
              label="Patient"
              value={patient}
              onChange={setPatient}
              className="h-9 w-full"
              options={patients.map((p) => ({ label: `${p.name} · ${p.id}`, value: p.id }))}
            />
          </FormField>
          <div className="grid gap-3 sm:grid-cols-2">
            <FormField id="na-dentist" label="Dentist">
              <FilterSelect id="na-dentist" label="Dentist" value={dentist} onChange={setDentist} className="h-9 w-full" options={dentists.map((d) => ({ label: d.name, value: d.id }))} />
            </FormField>
            <FormField id="na-procedure" label="Procedure">
              <FilterSelect id="na-procedure" label="Procedure" value={procedure} onChange={setProcedure} className="h-9 w-full" options={procedures.map((p) => ({ label: p.name, value: p.name }))} />
            </FormField>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <FormField id="na-date" label="Date">
              <Input id="na-date" type="date" defaultValue={defaultDate} required />
            </FormField>
            <FormField id="na-time" label="Start">
              <Input id="na-time" type="time" step={900} defaultValue={defaultTime} required />
            </FormField>
            <FormField id="na-duration" label="Duration">
              <FilterSelect
                id="na-duration"
                label="Duration"
                value={duration}
                onChange={setDuration}
                className="h-9 w-full min-w-0"
                options={['15', '30', '45', '60', '90'].map((m) => ({ label: `${m} min`, value: m }))}
              />
            </FormField>
          </div>
          <FormField id="na-notes" label="Notes">
            <Textarea id="na-notes" rows={2} placeholder="Optional" />
          </FormField>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit">Book appointment</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
