'use client'

import { useState } from 'react'
import { FileSignature, PenLine } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { DataTable, type Column } from '@/components/shared/data-table'
import { FormField } from '@/components/shared/form-field'
import { StatusBadge } from '@/components/shared/status-badge'
import { consentTemplates, signedConsents as seed, type ConsentTemplate, type SignedConsent } from '@/lib/mock-data'
import { formatDate } from '@/lib/format'

const signedColumns: Column<SignedConsent>[] = [
  { key: 'id', header: 'Record', cell: (s) => <span className="font-medium">{s.id}</span> },
  { key: 'patient', header: 'Patient', cell: (s) => s.patientName },
  { key: 'form', header: 'Form', cell: (s) => s.templateName },
  { key: 'tooth', header: 'Tooth', cell: (s) => s.tooth },
  { key: 'signed', header: 'Signed', cell: (s) => <span className="whitespace-nowrap">{formatDate(s.signedAt)}</span> },
  { key: 'witness', header: 'Witness', cell: (s) => s.witness },
  { key: 'status', header: 'Status', cell: () => <StatusBadge status="signed" /> },
]

export function ConsentView() {
  const [signed, setSigned] = useState(seed)
  const [active, setActive] = useState<ConsentTemplate | null>(null)
  const [agreed, setAgreed] = useState(false)

  return (
    <>
      <Tabs defaultValue="templates" className="flex flex-col gap-4">
        <TabsList>
          <TabsTrigger value="templates">Templates ({consentTemplates.length})</TabsTrigger>
          <TabsTrigger value="signed">Signed ({signed.length})</TabsTrigger>
        </TabsList>
        <TabsContent value="templates">
          <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {consentTemplates.map((t) => (
              <li key={t.id} className="flex flex-col gap-4 rounded-xl border border-border bg-card p-5">
                <div className="flex items-start gap-3">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                    <FileSignature className="size-4" aria-hidden />
                  </span>
                  <div className="flex flex-col">
                    <h3 className="font-medium">{t.name}</h3>
                    <p className="text-xs text-muted-foreground">
                      {t.procedure} · Updated {formatDate(t.updatedAt)}
                    </p>
                  </div>
                </div>
                <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">{t.body}</p>
                <Button
                  variant="outline"
                  className="mt-auto self-start"
                  onClick={() => {
                    setAgreed(false)
                    setActive(t)
                  }}
                >
                  <PenLine data-icon="inline-start" />
                  Collect signature
                </Button>
              </li>
            ))}
          </ul>
        </TabsContent>
        <TabsContent value="signed">
          <DataTable columns={signedColumns} rows={signed} getRowId={(s) => s.id} empty={{ title: 'No signed forms yet' }} />
        </TabsContent>
      </Tabs>

      <Dialog open={active !== null} onOpenChange={(o) => !o && setActive(null)}>
        <DialogContent className="sm:max-w-lg">
          {active && (
            <form
              className="flex flex-col gap-4"
              onSubmit={(e) => {
                e.preventDefault()
                const fd = new FormData(e.currentTarget)
                setSigned((prev) => [
                  {
                    id: `SC-${882 + prev.length - seed.length}`,
                    templateId: active.id,
                    templateName: active.name,
                    patientName: String(fd.get('patient')),
                    tooth: String(fd.get('tooth') || '—'),
                    signedAt: '2026-12-09',
                    witness: 'Dr. Sarah Chen',
                  },
                  ...prev,
                ])
                setActive(null)
              }}
            >
              <DialogHeader>
                <DialogTitle>{active.name}</DialogTitle>
                <DialogDescription>Read the form with the patient before signing.</DialogDescription>
              </DialogHeader>
              <div className="flex max-h-56 flex-col gap-3 overflow-y-auto rounded-lg bg-muted p-4 text-sm leading-relaxed">
                <p>{active.body}</p>
                <div className="flex flex-col gap-1">
                  <p className="font-medium">Known risks</p>
                  <ul className="list-disc pl-5 text-muted-foreground">
                    {active.risks.map((r) => (
                      <li key={r}>{r}</li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-3">
                <FormField id="consent-patient" label="Patient name" className="sm:col-span-2">
                  <Input id="consent-patient" name="patient" required />
                </FormField>
                <FormField id="consent-tooth" label="Tooth">
                  <Input id="consent-tooth" name="tooth" placeholder="e.g. 36" />
                </FormField>
              </div>
              <label className="flex items-start gap-2 text-sm">
                <Checkbox checked={agreed} onCheckedChange={(v) => setAgreed(Boolean(v))} className="mt-0.5" />
                The patient has read and understood this form and consents to the procedure.
              </label>
              <DialogFooter>
                <Button type="button" variant="outline" onClick={() => setActive(null)}>
                  Cancel
                </Button>
                <Button type="submit" disabled={!agreed}>
                  Record signature
                </Button>
              </DialogFooter>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </>
  )
}
