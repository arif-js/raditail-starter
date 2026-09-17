import { useState } from 'react'
import type { FormEvent } from 'react'
import { Chrome, Eye, EyeOff, Github, ShieldCheck } from 'lucide-react'
import {
  Button,
  Checkbox,
  Input,
  Progress,
  RadioGroup,
  RadioGroupItem,
  Separator,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
  cn,
} from 'raditail'
import { AuthLayout } from '../components/layout/auth-layout'
import { Field, FormError } from '../components/ui/field'
import { Badge } from '../components/ui/badge'
import { useAuth } from '../theme/auth-context'
import { useToast } from '../theme/toast-context'
import type { RouteId } from '../lib/nav'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const plans = [
  { value: 'Free', name: 'Free', price: '$0', detail: '1 seat, community support' },
  { value: 'Pro', name: 'Pro', price: '$29', detail: '1 seat, email support' },
  { value: 'Team', name: 'Team', price: '$99', detail: 'Shared billing, roles, SSO' },
]

type Strength = { score: number; label: string; colorScheme: 'destructive' | 'warning' | 'success' }

/** Length plus character variety, mirroring what a real policy check would do. */
function scorePassword(value: string): Strength {
  if (value.length === 0) return { score: 0, label: 'Empty', colorScheme: 'destructive' }
  let points = 0
  if (value.length >= 8) points += 1
  if (value.length >= 12) points += 1
  if (/[A-Z]/.test(value) && /[a-z]/.test(value)) points += 1
  if (/\d/.test(value)) points += 1
  if (/[^A-Za-z0-9]/.test(value)) points += 1

  if (points <= 2) return { score: 25, label: 'Weak', colorScheme: 'destructive' }
  if (points === 3) return { score: 50, label: 'Fair', colorScheme: 'warning' }
  if (points === 4) return { score: 75, label: 'Good', colorScheme: 'warning' }
  return { score: 100, label: 'Strong', colorScheme: 'success' }
}

type Errors = {
  name?: string
  email?: string
  password?: string
  confirm?: string
  terms?: string
}

export function SignupPage({ onNavigate }: { onNavigate: (route: RouteId) => void }) {
  const { signUp } = useAuth()
  const { toast } = useToast()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [plan, setPlan] = useState('Team')
  const [terms, setTerms] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [formError, setFormError] = useState<string | null>(null)
  const [errors, setErrors] = useState<Errors>({})

  const strength = scorePassword(password)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nextErrors: Errors = {}
    if (!name.trim()) nextErrors.name = 'Enter your full name.'
    if (!email.trim()) nextErrors.email = 'Enter your work email.'
    else if (!emailPattern.test(email.trim())) nextErrors.email = 'That does not look like an email address.'
    if (password.length < 8) nextErrors.password = 'Use at least 8 characters.'
    if (confirm !== password) nextErrors.confirm = 'Both passwords must match.'
    if (!terms) nextErrors.terms = 'Accept the terms to continue.'

    setErrors(nextErrors)
    setFormError(null)
    if (Object.keys(nextErrors).length > 0) return

    setSubmitting(true)
    try {
      await signUp({ name, email, password, plan })
      toast({
        title: 'Workspace created',
        description: `Welcome, ${name.trim().split(' ')[0]}. You are on the ${plan} plan.`,
        colorScheme: 'success',
      })
      onNavigate('dashboard')
    } catch (error) {
      setFormError(error instanceof Error ? error.message : 'Something went wrong.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <AuthLayout
      title="Create your account"
      description="Spin up a workspace in a few fields. Everything here runs against a local stub, so no email is sent."
      footer="Raditail Admin · an example app for the raditail component library"
      aside={
        <>
          Already have an account?{' '}
          <a href="#/login" className="font-medium text-brand-700 hover:underline dark:text-brand-300">
            Sign in
          </a>
        </>
      }
    >
      <form className="space-y-4" onSubmit={handleSubmit} noValidate>
        {formError ? <FormError>{formError}</FormError> : null}

        <Field label="Full name" htmlFor="signup-name" error={errors.name}>
          <Input
            id="signup-name"
            autoComplete="name"
            placeholder="Ada Lovelace"
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
        </Field>

        <Field label="Work email" htmlFor="signup-email" error={errors.email}>
          <Input
            id="signup-email"
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
        </Field>

        <Field
          label="Password"
          htmlFor="signup-password"
          error={errors.password}
          hint={password.length === 0 ? 'At least 8 characters.' : undefined}
        >
          <div className="relative">
            <Input
              id="signup-password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="new-password"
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

          {password.length > 0 ? (
            <div className="flex items-center gap-3 pt-1">
              <Progress value={strength.score} size="sm" className="flex-1" />
              <Badge colorScheme={strength.colorScheme} variant="subtle">
                {strength.label}
              </Badge>
            </div>
          ) : null}
        </Field>

        <Field label="Confirm password" htmlFor="signup-confirm" error={errors.confirm}>
          <Input
            id="signup-confirm"
            type={showPassword ? 'text' : 'password'}
            autoComplete="new-password"
            placeholder="••••••••"
            value={confirm}
            onChange={(event) => setConfirm(event.target.value)}
          />
        </Field>

        <div className="space-y-2">
          <span className="text-sm font-medium text-[var(--rt-fg)]">Plan</span>
          <RadioGroup value={plan} onValueChange={setPlan} className="grid gap-2 sm:grid-cols-3">
            {plans.map((option) => (
              <label
                key={option.value}
                htmlFor={`signup-plan-${option.value}`}
                className={cn(
                  'flex cursor-pointer flex-col gap-1 rounded-[var(--rt-radius-md)] border p-3 transition-colors',
                  plan === option.value
                    ? 'border-brand-500 bg-brand-500/5'
                    : 'border-[var(--rt-border-color)] hover:border-brand-400/60',
                )}
              >
                <span className="flex items-center justify-between gap-2">
                  <span className="text-sm font-medium text-[var(--rt-fg)]">{option.name}</span>
                  <RadioGroupItem id={`signup-plan-${option.value}`} value={option.value} size="sm" />
                </span>
                <span className="text-sm font-semibold text-[var(--rt-fg)]">{option.price}</span>
                <span className="text-xs text-[var(--rt-muted-fg)]">{option.detail}</span>
              </label>
            ))}
          </RadioGroup>
        </div>

        <div className="space-y-1">
          <Checkbox
            id="signup-terms"
            checked={terms}
            onCheckedChange={(checked) => setTerms(checked === true)}
            label="I agree to the terms of service and privacy policy."
          />
          {errors.terms ? (
            <p className="pl-7 text-xs text-[var(--rt-destructive-color)]">{errors.terms}</p>
          ) : null}
        </div>

        <Button type="submit" colorScheme="primary" className="w-full" isLoading={submitting}>
          {submitting ? 'Creating workspace…' : 'Create account'}
        </Button>

        <p className="flex items-start gap-2 text-xs text-[var(--rt-muted-fg)]">
          <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0" />
          Try an email that already exists (for example{' '}
          <span className="font-mono">diego@northwind.io</span>) to see the duplicate-account error.
        </p>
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
      </div>
    </AuthLayout>
  )
}
