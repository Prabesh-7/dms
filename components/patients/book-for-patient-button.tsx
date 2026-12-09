'use client'

import { useState } from 'react'
import { CalendarPlus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { NewAppointmentDialog } from '@/components/dialogs/new-appointment-dialog'

export function BookForPatientButton({ patientId }: { patientId?: string }) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <Button onClick={() => setOpen(true)}>
        <CalendarPlus data-icon="inline-start" />
        Book appointment
      </Button>
      <NewAppointmentDialog open={open} onOpenChange={setOpen} defaultPatientId={patientId} />
    </>
  )
}
