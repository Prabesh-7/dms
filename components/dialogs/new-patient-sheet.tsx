'use client'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Sheet, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import { FormField } from '@/components/shared/form-field'
import { FilterSelect } from '@/components/shared/filter-select'
import { dentists } from '@/lib/mock-data'
import { useState } from 'react'

export function NewPatientSheet({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const [gender, setGender] = useState('Female')
  const [dentist, setDentist] = useState(dentists[0].id)

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-full gap-0 sm:max-w-md">
        <SheetHeader className="border-b border-border">
          <SheetTitle>New patient</SheetTitle>
          <SheetDescription>Register a patient. They will get the next available patient ID.</SheetDescription>
        </SheetHeader>
        <form
          className="flex flex-1 flex-col overflow-y-auto"
          onSubmit={(e) => {
            e.preventDefault()
            onOpenChange(false)
          }}
        >
          <div className="flex flex-col gap-4 p-4">
            <div className="grid grid-cols-2 gap-3">
              <FormField id="np-first" label="First name">
                <Input id="np-first" required autoComplete="given-name" />
              </FormField>
              <FormField id="np-last" label="Last name">
                <Input id="np-last" required autoComplete="family-name" />
              </FormField>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <FormField id="np-dob" label="Date of birth">
                <Input id="np-dob" type="date" required />
              </FormField>
              <FormField id="np-gender" label="Gender">
                <FilterSelect
                  id="np-gender"
                  label="Gender"
                  value={gender}
                  onChange={setGender}
                  className="h-9 w-full"
                  options={['Female', 'Male', 'Other'].map((g) => ({ label: g, value: g }))}
                />
              </FormField>
            </div>
            <FormField id="np-phone" label="Phone">
              <Input id="np-phone" type="tel" required autoComplete="tel" placeholder="+1 (555) 000-0000" />
            </FormField>
            <FormField id="np-email" label="Email">
              <Input id="np-email" type="email" autoComplete="email" placeholder="name@example.com" />
            </FormField>
            <FormField id="np-address" label="Address">
              <Input id="np-address" autoComplete="street-address" />
            </FormField>
            <FormField id="np-dentist" label="Primary dentist">
              <FilterSelect
                id="np-dentist"
                label="Primary dentist"
                value={dentist}
                onChange={setDentist}
                className="h-9 w-full"
                options={dentists.map((d) => ({ label: d.name, value: d.id }))}
              />
            </FormField>
            <FormField id="np-allergies" label="Allergies" hint="Separate multiple allergies with commas.">
              <Input id="np-allergies" placeholder="e.g. Penicillin, Latex" />
            </FormField>
            <FormField id="np-notes" label="Medical notes">
              <Textarea id="np-notes" rows={3} placeholder="Conditions, medications, anything the dentist should know" />
            </FormField>
          </div>
          <SheetFooter className="mt-auto flex-row justify-end border-t border-border">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit">Create patient</Button>
          </SheetFooter>
        </form>
      </SheetContent>
    </Sheet>
  )
}
