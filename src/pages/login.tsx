import { useState } from 'react'
import type { FormEvent } from 'react'
import { Chrome, Eye, EyeOff, Github, KeyRound, Wand2 } from 'lucide-react'
import {
  Button,
  Checkbox,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  Input,
  Separator,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from 'raditail'
import { AuthLayout } from '../components/layout/auth-layout'
import { Field, FormError } from '../components/ui/field'
import { DEMO_CREDENTIALS, useAuth } from '../theme/auth-context'
import { useToast } from '../theme/toast-context'
import type { RouteId } from '../lib/nav'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function LoginPage({ onNavigate }: { onNavigate: (route: RouteId) => void }) {
  const { signIn } = useAuth()
  const { toast } = useToast()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [remember, setRemember] = useState(true)
  const [showPassword, setShowPassword] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [formError, setFormError] = useState<string | null>(null)
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({})
  const [resetOpen, setResetOpen] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nextErrors: { email?: string; password?: string } = {}
    if (!email.trim()) nextErrors.email = 'Enter your email address.'
    else if (!emailPattern.test(email.trim())) nextErrors.email = 'That does not look like an email address.'
    if (!password) nextErrors.password = 'Enter your password.'

    setErrors(nextErrors)
    setFormError(null)
    if (Object.keys(nextErrors).length > 0) return

    setSubmitting(true)
    try {
      await signIn({ email, password, remember })
      toast({ title: 'Welcome back', description: 'Signed in to Northwind Labs.', colorScheme: 'success' })
      onNavigate('dashboard')
    } catch (error) {
      setFormError(error instanceof Error ? error.message : 'Something went wrong.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <AuthLayout
      title="Sign in"
      description="Use the demo credentials to explore the admin panel, or continue with a provider."
      footer="Raditail Admin · an example app for the raditail component library"
      aside={
        <>
          Don&apos;t have an account?{' '}
          <a href="#/signup" className="font-medium text-brand-700 hover:underline dark:text-brand-300">
            Create one
          </a>
        </>
      }
    >
      <form className="space-y-4" onSubmit={handleSubmit} noValidate>
        {formError ? <FormError>{formError}</FormError> : null}

        <Field label="Email" htmlFor="login-email" error={errors.email}>
          <Input
            id="login-email"
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
        </Field>

        <Field
          label="Password"
          htmlFor="login-password"
          error={errors.password}
          action={
            <button
              type="button"
              onClick={() => setResetOpen(true)}
              className="text-xs font-medium text-brand-700 hover:underline dark:text-brand-300"
            >
              Forgot password?
            </button>
          }
        >
          <div className="relative">
            <Input
              id="login-password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              placeholder="••••••••"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="pr-10"
            />
            <Tooltip>
              <TooltipTrigger asChild>
                <button
                  type="button"
                  onClick={() => setShowPassword((value) => !value)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-1.5 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-[var(--rt-radius-sm)] text-[var(--rt-muted-fg)] transition-colors hover:bg-[var(--rt-muted-bg)] hover:text-[var(--rt-fg)]"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </TooltipTrigger>
              <TooltipContent content={showPassword ? 'Hide password' : 'Show password'} placement="top" />
            </Tooltip>
          </div>
        </Field>

        <Checkbox
          id="login-remember"
          checked={remember}
          onCheckedChange={(checked) => setRemember(checked === true)}
          label="Remember me for 30 days"
        />

        <Button type="submit" colorScheme="primary" className="w-full" isLoading={submitting}>
          {submitting ? 'Signing in…' : 'Sign in'}
        </Button>

        <div className="rounded-[var(--rt-radius-md)] border border-[var(--rt-border-color)] bg-[var(--rt-muted-bg)] p-3">
          <div className="flex items-center gap-2 text-xs font-medium text-[var(--rt-fg)]">
            <KeyRound className="h-3.5 w-3.5" />
            Demo credentials
          </div>
          <p className="mt-1 font-mono text-xs text-[var(--rt-muted-fg)]">
            {DEMO_CREDENTIALS.email} · {DEMO_CREDENTIALS.password}
          </p>
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="mt-2 w-full"
            icon={<Wand2 className="h-3.5 w-3.5" />}
            onClick={() => {
              setEmail(DEMO_CREDENTIALS.email)
              setPassword(DEMO_CREDENTIALS.password)
              setErrors({})
              setFormError(null)
            }}
          >
            Fill demo credentials
          </Button>
        </div>
      </form>

      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <Separator className="flex-1" />
          <span className="text-xs uppercase tracking-wide text-[var(--rt-muted-fg)]">or</span>
          <Separator className="flex-1" />
        </div>

        <div className="grid gap-2 sm:grid-cols-2">
          <Button
            variant="outline"
            icon={<Github className="h-4 w-4" />}
            onClick={() => toast({ title: 'GitHub OAuth', description: 'Not wired up in this example.' })}
          >
            GitHub
          </Button>
          <Button
            variant="outline"
            icon={<Chrome className="h-4 w-4" />}
            onClick={() => toast({ title: 'Google OAuth', description: 'Not wired up in this example.' })}
          >
            Google
          </Button>
        </div>

        <p className="text-center text-xs text-[var(--rt-muted-fg)]">
          By signing in you agree to the example terms. No request leaves your browser — the fake
          backend lives in <span className="font-mono">src/theme/auth-provider.tsx</span>.
        </p>
      </div>

      <Dialog open={resetOpen} onOpenChange={setResetOpen}>
        <DialogContent
          size="sm"
          footer={
            <>
              <Button variant="ghost" onClick={() => setResetOpen(false)}>
                Cancel
              </Button>
              <Button
                colorScheme="primary"
                onClick={() => {
                  setResetOpen(false)
                  toast({
                    title: 'Reset link sent',
                    description: 'Check your inbox for the example link.',
                    colorScheme: 'primary',
                  })
                }}
              >
                Send reset link
              </Button>
            </>
          }
        >
          <DialogHeader>
            <DialogTitle>Reset your password</DialogTitle>
            <DialogDescription>
              We will send a one-time link to the address on your account.
            </DialogDescription>
          </DialogHeader>
          <Field label="Email" htmlFor="reset-email">
            <Input id="reset-email" type="email" placeholder="you@company.com" defaultValue={email} />
          </Field>
        </DialogContent>
      </Dialog>
    </AuthLayout>
  )
}
