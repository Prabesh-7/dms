import type { Metadata } from 'next'
import { Brand } from '@/components/app-shell/brand'
import { LoginForm } from '@/components/login/login-form'

export const metadata: Metadata = { title: 'Sign in' }

export default function LoginPage() {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center gap-8 bg-background p-4">
      <Brand subtitle="Dental practice management" />
      <div className="flex w-full max-w-sm flex-col gap-6 rounded-xl border border-border bg-card p-6 text-card-foreground sm:p-8">
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-semibold">Sign in</h1>
          <p className="text-muted-foreground">Use the account your clinic administrator created for you.</p>
        </div>
        <LoginForm />
      </div>
      <p className="text-muted-foreground">Need an account? Contact your administrator.</p>
    </main>
  )
}
