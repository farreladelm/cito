import { Link, Outlet, createRootRoute, createRoute, createRouter, useNavigate } from '@tanstack/react-router'
import { useEffect, useRef, useState } from 'react'
import type { FormEvent, ReactNode } from 'react'
import App from './App'

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
      <path d="M3 10h13M11 5l5 5-5 5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function CheckIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
      <path d="m4 10.5 3.5 3.5L16 5.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function GoogleIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
      <path d="M18 10.2c0-.65-.06-1.13-.18-1.63H10v3.04h4.59a3.9 3.9 0 0 1-1.7 2.56v2.03h2.61c1.53-1.4 2.5-3.48 2.5-6Z" fill="#4285F4" />
      <path d="M10 18.3c2.24 0 4.11-.74 5.48-2.01l-2.61-2.03c-.72.48-1.65.77-2.87.77-2.16 0-4-1.46-4.66-3.42H2.65v2.1A8.28 8.28 0 0 0 10 18.3Z" fill="#34A853" />
      <path d="M5.34 11.61A4.98 4.98 0 0 1 5.08 10c0-.56.1-1.1.26-1.61v-2.1H2.65A8.25 8.25 0 0 0 1.7 10c0 1.33.32 2.59.95 3.71l2.69-2.1Z" fill="#FBBC05" />
      <path d="M10 4.97c1.33 0 2.52.46 3.46 1.36l2.6-2.54C14.1 1.96 12.24 1.2 10 1.2a8.28 8.28 0 0 0-7.35 4.59l2.69 2.1C6 6.43 7.84 4.97 10 4.97Z" fill="#EA4335" />
    </svg>
  )
}

type AuthIntent = 'new' | 'returning'

type AuthLayoutProps = {
  step: 1 | 2
  title: ReactNode
  description: string
  children: ReactNode
}

function AuthLayout({ step, title, description, children }: AuthLayoutProps) {
  const titleRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    titleRef.current?.focus()
  }, [])

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <header className="auth-header">
        <Link className="wordmark" to="/" aria-label="Cito home">cito<span>.</span></Link>
        <Link className="auth-back" to="/">Return home</Link>
      </header>

      <main className="auth-main" id="main-content">
        <section className="auth-shell" aria-labelledby="auth-title">
          <aside className="auth-rail" aria-label="Getting started progress">
            <p>Getting started</p>
            <ol>
              <li aria-current={step === 1 ? 'step' : undefined} className={step === 1 ? 'is-current' : 'is-complete'}><span>1</span><div><strong>Sign in</strong><small>Open your private ledger</small></div></li>
              <li aria-current={step === 2 ? 'step' : undefined} className={step === 2 ? 'is-current' : ''}><span>2</span><div><strong>Set currency</strong><small>Use one for every Expense</small></div></li>
            </ol>
            <p className="auth-rail-note">Then capture your first Expense.</p>
          </aside>
          <div className="auth-task">
            <h1 id="auth-title" ref={titleRef} tabIndex={-1}>{title}</h1>
            <p>{description}</p>
            {children}
          </div>
        </section>
      </main>
    </>
  )
}

function ReturnLayout({ title, description, children }: Omit<AuthLayoutProps, 'step'>) {
  const titleRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    titleRef.current?.focus()
  }, [])

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <header className="auth-header">
        <Link className="wordmark" to="/" aria-label="Cito home">cito<span>.</span></Link>
        <Link className="auth-back" to="/">Return home</Link>
      </header>

      <main className="auth-return-main" id="main-content">
        <section className="auth-return" aria-labelledby="auth-title">
          <h1 id="auth-title" ref={titleRef} tabIndex={-1}>{title}</h1>
          <p>{description}</p>
          {children}
        </section>
      </main>
    </>
  )
}

function SignInPage() {
  const [email, setEmail] = useState('')
  const [emailError, setEmailError] = useState('')
  const navigate = useNavigate({ from: '/sign-in' })
  const { intent } = signInRoute.useSearch()

  function handleMagicLink(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!event.currentTarget.checkValidity()) {
      setEmailError('Enter a valid email address.')
      return
    }

    navigate({ to: '/sign-in/check-email', search: { email, intent } })
  }

  const form = (
    <form className="auth-form" onSubmit={handleMagicLink} noValidate>
      <div>
        <label htmlFor="email">Email address</label>
        <input
          id="email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value)
            if (emailError) setEmailError('')
          }}
          aria-invalid={emailError ? true : undefined}
          aria-describedby={emailError ? 'email-error' : 'email-help'}
          required
        />
        <p className="field-help" id="email-help">We will email a sign-in link.</p>
        {emailError && <p className="field-error" id="email-error" role="alert">{emailError}</p>}
      </div>
      <button className="button auth-submit" type="submit">Send magic link <ArrowIcon /></button>
      <div className="auth-divider" aria-hidden="true"><span>or</span></div>
      {intent === 'new' ? (
        <Link className="provider-button" to="/onboarding"><GoogleIcon /> Continue with Google</Link>
      ) : (
        <Link className="provider-button" to="/" hash="capture"><GoogleIcon /> Continue with Google</Link>
      )}
    </form>
  )

  return intent === 'new' ? (
    <AuthLayout step={1} title="Open your ledger." description="Use a magic link or Google. Cito never asks you to remember a password.">
      {form}
    </AuthLayout>
  ) : (
    <ReturnLayout title="Welcome back." description="Sign in and continue tracking where you left off.">
      {form}
    </ReturnLayout>
  )
}

function MagicLinkSentPage() {
  const { email, intent } = magicLinkSentRoute.useSearch()

  const sentState = (
    <div className="sent-state" aria-live="polite">
      <CheckIcon />
      <h2>Check your inbox.</h2>
      <p>We sent a sign-in link to <strong>{email || 'your email'}</strong>. Open it here to continue.</p>
      {intent === 'new' ? (
        <Link className="button auth-submit" to="/onboarding">I opened the link <ArrowIcon /></Link>
      ) : (
        <Link className="button auth-submit" to="/" hash="capture">Continue to capture <ArrowIcon /></Link>
      )}
      <Link className="text-button" to="/sign-in" search={{ intent }}>Use another email</Link>
    </div>
  )

  return intent === 'new' ? (
    <AuthLayout step={1} title="Your link is on its way." description="Open the message from Cito to continue to your Default Currency.">
      {sentState}
    </AuthLayout>
  ) : (
    <ReturnLayout title="Your link is on its way." description="Open the message from Cito, then continue tracking.">
      {sentState}
    </ReturnLayout>
  )
}

function OnboardingPage() {
  const [currency, setCurrency] = useState('')
  const navigate = useNavigate({ from: '/onboarding' })

  function completeOnboarding(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    navigate({ to: '/', hash: 'capture' })
  }

  return (
    <AuthLayout
      step={2}
      title="Choose one currency."
      description="Every Expense uses this currency. It locks after your first Expense."
    >
      <form className="auth-form currency-form" onSubmit={completeOnboarding}>
        <fieldset>
          <legend>Choose currency</legend>
          <label className={`currency-option ${currency === 'USD' ? 'is-selected' : ''}`}>
            <input type="radio" name="currency" value="USD" checked={currency === 'USD'} onChange={(event) => setCurrency(event.target.value)} />
            <span><strong>USD</strong><small>United States dollar</small></span>
          </label>
        </fieldset>
        <p className="field-help">USD is available in this prototype. Cito does not convert currencies.</p>
        <button className="button auth-submit" type="submit" disabled={!currency}>Continue to capture <ArrowIcon /></button>
      </form>
    </AuthLayout>
  )
}

const rootRoute = createRootRoute({ component: Outlet })
const landingRoute = createRoute({ getParentRoute: () => rootRoute, path: '/', component: () => <App /> })
const signInRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/sign-in',
  validateSearch: (search: Record<string, unknown>) => ({ intent: search.intent === 'new' ? 'new' as AuthIntent : 'returning' as AuthIntent }),
  component: SignInPage,
})
const magicLinkSentRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/sign-in/check-email',
  validateSearch: (search: Record<string, unknown>) => ({
    email: typeof search.email === 'string' ? search.email : '',
    intent: search.intent === 'new' ? 'new' as AuthIntent : 'returning' as AuthIntent,
  }),
  component: MagicLinkSentPage,
})
const onboardingRoute = createRoute({ getParentRoute: () => rootRoute, path: '/onboarding', component: OnboardingPage })

const routeTree = rootRoute.addChildren([landingRoute, signInRoute, magicLinkSentRoute, onboardingRoute])

export const router = createRouter({ routeTree })

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}
