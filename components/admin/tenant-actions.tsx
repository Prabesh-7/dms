'use client'

import { useState } from 'react'
import { LifeBuoy, PauseCircle, PlayCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Textarea } from '@/components/ui/textarea'
import { FormField } from '@/components/shared/form-field'
import { StatusBadge } from '@/components/shared/status-badge'
import type { PlatformClinic } from '@/lib/mock-data'

export function TenantActions({ clinic }: { clinic: PlatformClinic }) {
  const [status, setStatus] = useState(clinic.status)
  const [supportOpen, setSupportOpen] = useState(false)
  const [sessionActive, setSessionActive] = useState(false)
  const suspended = status === 'suspended'

  return (
    <div className="flex flex-wrap items-center gap-2">
      <StatusBadge status={sessionActive ? 'in-progress' : status} />
      <Button variant="outline" onClick={() => setStatus(suspended ? 'active' : 'suspended')}>
        {suspended ? <PlayCircle data-icon="inline-start" /> : <PauseCircle data-icon="inline-start" />}
        {suspended ? 'Reactivate' : 'Suspend'}
      </Button>
      <Button onClick={() => setSupportOpen(true)} disabled={sessionActive}>
        <LifeBuoy data-icon="inline-start" />
        {sessionActive ? 'Support session active' : 'Start support session'}
      </Button>
      <Dialog open={supportOpen} onOpenChange={setSupportOpen}>
        <DialogContent className="sm:max-w-md">
          <form
            className="flex flex-col gap-4"
            onSubmit={(e) => {
              e.preventDefault()
              setSessionActive(true)
              setSupportOpen(false)
            }}
          >
            <DialogHeader>
              <DialogTitle>Start support session</DialogTitle>
              <DialogDescription>
                Access to {clinic.name} is logged and visible to the clinic owner. Give a reason.
              </DialogDescription>
            </DialogHeader>
            <FormField id="support-reason" label="Reason">
              <Textarea id="support-reason" name="reason" rows={3} minLength={10} required placeholder="e.g. Owner asked for help reconciling invoices" />
            </FormField>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setSupportOpen(false)}>
                Cancel
              </Button>
              <Button type="submit">Start session</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}
