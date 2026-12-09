'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { CreditCard } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { FormField } from '@/components/shared/form-field'
import { formatCurrency } from '@/lib/format'

const methods = ['Cash', 'Card', 'Bank transfer', 'Insurance']

export function RecordPaymentButton({ balance }: { balance: number }) {
  const [open, setOpen] = useState(false)
  const [method, setMethod] = useState('Card')
  const router = useRouter()
  return (
    <>
      <Button onClick={() => setOpen(true)}>
        <CreditCard data-icon="inline-start" />
        Record payment
      </Button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-sm">
          <form
            className="flex flex-col gap-4"
            onSubmit={(e) => {
              e.preventDefault()
              setOpen(false)
              router.refresh()
            }}
          >
            <DialogHeader>
              <DialogTitle>Record payment</DialogTitle>
              <DialogDescription>Balance due {formatCurrency(balance)}</DialogDescription>
            </DialogHeader>
            <FormField id="pay-amount" label="Amount">
              <Input id="pay-amount" name="amount" type="number" min={1} max={balance} step="0.01" defaultValue={balance} required />
            </FormField>
            <FormField id="pay-method" label="Method">
              <Select value={method} onValueChange={(v) => setMethod(String(v))}>
                <SelectTrigger id="pay-method" className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {methods.map((m) => (
                    <SelectItem key={m} value={m}>
                      {m}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </FormField>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <Button type="submit">Save payment</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </>
  )
}
