'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Eye, EyeOff, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { FormField } from '@/components/shared/form-field'

export function LoginForm() {
  const router = useRouter()
  const [show, setShow] = useState(false)
  const [loading, setLoading] = useState(false)
  const [forgotOpen, setForgotOpen] = useState(false)
  const [sent, setSent] = useState(false)

  return (
    <>
      <form
        className="flex flex-col gap-4"
        onSubmit={(e) => {
          e.preventDefault()
          setLoading(true)
          const email = String(new FormData(e.currentTarget).get('email') ?? '')
          setTimeout(() => router.push(email.endsWith('@dentaflow.io') ? '/admin' : '/dashboard'), 600)
        }}
      >
        <FormField id="email" label="Email">
          <Input id="email" name="email" type="email" autoComplete="email" required defaultValue="sarah.chen@brightsmile.dental" />
        </FormField>
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between">
            <label htmlFor="password" className="text-sm font-medium">
              Password
            </label>
            <button type="button" onClick={() => setForgotOpen(true)} className="rounded text-sm text-primary hover:underline">
              Forgot password?
            </button>
          </div>
          <div className="relative">
            <Input id="password" name="password" type={show ? 'text' : 'password'} autoComplete="current-password" required defaultValue="demo-password" className="pr-10" />
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              className="absolute top-1/2 right-1 -translate-y-1/2 text-muted-foreground"
              onClick={() => setShow((s) => !s)}
              aria-label={show ? 'Hide password' : 'Show password'}
            >
              {show ? <EyeOff /> : <Eye />}
            </Button>
          </div>
        </div>
        <Button type="submit" className="mt-2 h-9" disabled={loading}>
          {loading && <Loader2 className="animate-spin" data-icon="inline-start" />}
          {loading ? 'Signing in…' : 'Sign in'}
        </Button>
        <p className="text-center text-xs text-muted-foreground">Tip: use an @dentaflow.io email to open Platform Admin.</p>
      </form>

      <Dialog
        open={forgotOpen}
        onOpenChange={(o) => {
          setForgotOpen(o)
          if (!o) setSent(false)
        }}
      >
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>Reset your password</DialogTitle>
            <DialogDescription>
              {sent ? 'If an account exists for that email, a reset link is on its way.' : 'Enter your work email and we’ll send you a reset link.'}
            </DialogDescription>
          </DialogHeader>
          {sent ? (
            <DialogFooter>
              <Button onClick={() => setForgotOpen(false)}>Back to sign in</Button>
            </DialogFooter>
          ) : (
            <form
              className="flex flex-col gap-4"
              onSubmit={(e) => {
                e.preventDefault()
                setSent(true)
              }}
            >
              <FormField id="reset-email" label="Email">
                <Input id="reset-email" type="email" required autoComplete="email" />
              </FormField>
              <DialogFooter>
                <Button type="submit">Send reset link</Button>
              </DialogFooter>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </>
  )
}
