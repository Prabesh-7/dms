'use client'

import { useState } from 'react'
import { Plus, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { FormField } from '@/components/shared/form-field'
import { FilterSelect } from '@/components/shared/filter-select'
import { patients, procedures } from '@/lib/mock-data'
import { formatCurrency } from '@/lib/format'

type Line = { key: number; procedure: string; tooth: string; qty: number }

export function NewInvoiceDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const [patient, setPatient] = useState(patients[0].id)
  const [lines, setLines] = useState<Line[]>([{ key: 1, procedure: 'Consultation', tooth: '', qty: 1 }])
  const [discount, setDiscount] = useState(0)

  const subtotal = lines.reduce((s, l) => s + (procedures.find((p) => p.name === l.procedure)?.price ?? 0) * l.qty, 0)
  const total = Math.max(subtotal - discount, 0)

  function update(key: number, patch: Partial<Line>) {
    setLines((ls) => ls.map((l) => (l.key === key ? { ...l, ...patch } : l)))
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>New invoice</DialogTitle>
          <DialogDescription>Add procedures to bill. Prices come from the clinic fee schedule.</DialogDescription>
        </DialogHeader>
        <form
          className="flex flex-col gap-4"
          onSubmit={(e) => {
            e.preventDefault()
            onOpenChange(false)
          }}
        >
          <FormField id="ni-patient" label="Patient">
            <FilterSelect id="ni-patient" label="Patient" value={patient} onChange={setPatient} className="h-9 w-full" options={patients.map((p) => ({ label: `${p.name} · ${p.id}`, value: p.id }))} />
          </FormField>

          <fieldset className="flex flex-col gap-2">
            <legend className="mb-1.5 text-sm font-medium">Line items</legend>
            {lines.map((l, i) => (
              <div key={l.key} className="grid grid-cols-[1fr_4.5rem_4rem_auto] items-end gap-2">
                <FilterSelect
                  label={`Procedure, line ${i + 1}`}
                  value={l.procedure}
                  onChange={(v) => update(l.key, { procedure: v })}
                  className="h-9 w-full min-w-0"
                  options={procedures.map((p) => ({ label: `${p.name} — ${formatCurrency(p.price)}`, value: p.name }))}
                />
                <Input aria-label={`Tooth, line ${i + 1}`} placeholder="Tooth" value={l.tooth} onChange={(e) => update(l.key, { tooth: e.target.value })} />
                <Input aria-label={`Quantity, line ${i + 1}`} type="number" min={1} value={l.qty} onChange={(e) => update(l.key, { qty: Math.max(1, Number(e.target.value)) })} />
                <Button type="button" variant="ghost" size="icon" aria-label={`Remove line ${i + 1}`} disabled={lines.length === 1} onClick={() => setLines((ls) => ls.filter((x) => x.key !== l.key))}>
                  <Trash2 />
                </Button>
              </div>
            ))}
            <Button type="button" variant="outline" size="sm" className="w-fit" onClick={() => setLines((ls) => [...ls, { key: Date.now(), procedure: 'Filling', tooth: '', qty: 1 }])}>
              <Plus data-icon="inline-start" />
              Add line
            </Button>
          </fieldset>

          <div className="flex flex-col gap-2 rounded-lg bg-muted p-4 tabular-nums">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Subtotal</span>
              <span>{formatCurrency(subtotal, true)}</span>
            </div>
            <div className="flex items-center justify-between gap-4">
              <label htmlFor="ni-discount" className="text-muted-foreground">
                Discount
              </label>
              <Input id="ni-discount" type="number" min={0} value={discount} onChange={(e) => setDiscount(Math.max(0, Number(e.target.value)))} className="h-8 w-28 bg-card text-right" />
            </div>
            <div className="flex justify-between border-t border-border pt-2 font-semibold">
              <span>Total</span>
              <span>{formatCurrency(total, true)}</span>
            </div>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit">Create invoice</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
