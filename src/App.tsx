import { startTransition, useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { Link } from '@tanstack/react-router'

type ExpensePreview = {
  description: string
  amount: string
  category: string
  paymentMethod: string
}

const defaultPreview: ExpensePreview = {
  description: 'Lunch',
  amount: '$15.00',
  category: 'Food & Dining',
  paymentMethod: 'Cash',
}

const categories = [
  ['lunch', 'dinner', 'breakfast', 'coffee', 'food', 'restaurant'],
  ['train', 'taxi', 'uber', 'bus', 'parking', 'fuel'],
  ['grocer', 'market', 'supermarket'],
  ['movie', 'concert', 'game', 'streaming'],
]

const categoryNames = ['Food & Dining', 'Transport', 'Groceries', 'Entertainment']

function parseExpense(input: string): ExpensePreview | null {
  const match = input.match(/(?:\$\s*)?(\d+(?:\.\d{1,2})?)/)

  if (!match) {
    return null
  }

  const amount = Number(match[1])
  if (!Number.isFinite(amount) || amount <= 0) {
    return null
  }

  const normalized = input.toLowerCase()
  const description = input
    .replace(match[0], '')
    .replace(/\b(cash|credit|debit|e-?wallet)\b/gi, '')
    .replace(/\s+/g, ' ')
    .trim()

  const categoryIndex = categories.findIndex((words) => words.some((word) => normalized.includes(word)))
  const category = categoryIndex === -1 ? 'Uncategorized' : categoryNames[categoryIndex]
  const paymentMethod = /\bcash\b/i.test(input)
    ? 'Cash'
    : /\bcredit\b/i.test(input)
      ? 'Credit'
      : /\bdebit\b/i.test(input)
        ? 'Debit'
        : /\be-?wallet\b/i.test(input)
          ? 'E-wallet'
          : 'Not set'

  return {
    description: description || 'Expense',
    amount: `$${amount.toFixed(2)}`,
    category,
    paymentMethod,
  }
}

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

function MicIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
      <rect x="7" y="2" width="6" height="10" rx="3" stroke="currentColor" strokeWidth="1.6" />
      <path d="M4.5 9.5a5.5 5.5 0 0 0 11 0M10 15v3M7 18h6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  )
}

function MenuIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
      <path d="M3 5.5h14M3 10h14M3 14.5h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  )
}

function CloseIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
      <path d="m5 5 10 10M15 5 5 15" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  )
}

function App() {
  const [capture, setCapture] = useState('Lunch $15 cash')
  const [preview, setPreview] = useState(defaultPreview)
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    if (!isMenuOpen) return

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setIsMenuOpen(false)
    }

    document.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [isMenuOpen])

  function handleCapture(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const parsed = parseExpense(capture)

    if (!parsed) {
      setStatus('error')
      return
    }

    startTransition(() => {
      setPreview(parsed)
      setStatus('success')
    })
  }

  function resetCapture() {
    setCapture('Lunch $15 cash')
    setPreview(defaultPreview)
    setStatus('idle')
  }

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Cito home">cito<span>.</span></a>
        <nav className="desktop-nav" aria-label="Main navigation">
          <a href="#how-it-works">How it works</a>
          <a href="#why-cito">Why Cito</a>
          <Link className="nav-sign-in nav-button" to="/sign-in" search={{ intent: 'returning' }}>Sign in</Link>
          <Link className="button button-small" to="/sign-in" search={{ intent: 'new' }}>Start tracking</Link>
        </nav>
        <button
          className="menu-toggle"
          type="button"
          aria-controls="mobile-navigation"
          aria-expanded={isMenuOpen}
          aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setIsMenuOpen(true)}
        >
          <MenuIcon />
        </button>
      </header>

      {isMenuOpen && (
        <>
          <button className="menu-backdrop" type="button" aria-label="Close menu" onClick={() => setIsMenuOpen(false)} />
          <aside className="mobile-drawer" id="mobile-navigation" aria-label="Mobile navigation">
            <div className="drawer-header">
              <span>Menu</span>
              <button className="drawer-close" type="button" aria-label="Close menu" onClick={() => setIsMenuOpen(false)}><CloseIcon /></button>
            </div>
            <nav className="drawer-nav">
              <a href="#how-it-works" onClick={() => setIsMenuOpen(false)}>How it works <ArrowIcon /></a>
              <a href="#why-cito" onClick={() => setIsMenuOpen(false)}>Why Cito <ArrowIcon /></a>
              <Link to="/sign-in" search={{ intent: 'returning' }} onClick={() => setIsMenuOpen(false)}>Sign in <ArrowIcon /></Link>
              <Link className="button drawer-cta" to="/sign-in" search={{ intent: 'new' }} onClick={() => setIsMenuOpen(false)}>Start tracking <ArrowIcon /></Link>
            </nav>
            <p className="drawer-note">Spend. Say it. Done.</p>
          </aside>
        </>
      )}

      <main id="main-content">
        <section className="hero" id="top">
          <div className="hero-copy">
            <p className="hero-note">Personal spending, without ceremony</p>
            <h1>Spend.<br /><em>Say it.</em><br />Done.</h1>
            <p className="hero-description">Cito turns a few quick words into a clear Expense. No forms. No budgets. No losing track.</p>
            <div className="hero-actions">
              <Link className="button" to="/sign-in" search={{ intent: 'new' }}>Start tracking free <ArrowIcon /></Link>
              <a className="text-link" href="#how-it-works">See how it works <ArrowIcon /></a>
            </div>
            <p className="hero-assurance">One private ledger. No bank linking.</p>
          </div>

          <section className="capture-stage" id="capture" aria-labelledby="capture-title">
            <div className="stage-topline">
              <p id="capture-title">Try a quick capture</p>
              <span><MicIcon /> Voice ready</span>
            </div>
            <form onSubmit={handleCapture} noValidate>
              <label htmlFor="expense-input">What did you spend?</label>
              <div className={`capture-field ${status === 'error' ? 'is-error' : ''}`}>
                <input
                  id="expense-input"
                  value={capture}
                  onChange={(event) => {
                    setCapture(event.target.value)
                    if (status === 'error') setStatus('idle')
                  }}
                  placeholder="Lunch $15 cash"
                  aria-describedby={status === 'error' ? 'capture-error' : undefined}
                />
                <button type="submit" aria-label="Log Expense"><ArrowIcon /></button>
              </div>
              {status === 'error' && <p className="capture-error" id="capture-error">Enter a positive amount, like “Lunch $15 cash”.</p>}
            </form>

            <div className={`expense-slip ${status === 'success' ? 'is-stamped' : ''}`} aria-live="polite">
              <div className="slip-header">
                <span>New Expense</span>
                <span>Today, 12:42</span>
              </div>
              <div className="slip-total">
                <p>{preview.description}</p>
                <strong>{preview.amount}</strong>
              </div>
              <dl>
                <div><dt>Category</dt><dd>{preview.category}</dd></div>
                <div><dt>Paid with</dt><dd>{preview.paymentMethod}</dd></div>
              </dl>
              <div className="slip-footer">
                <span><CheckIcon /> {status === 'success' ? 'Logged now' : 'Ready to log'}</span>
                {status === 'success' && <button type="button" onClick={resetCapture}>Undo</button>}
              </div>
            </div>
          </section>
        </section>

        <section className="expense-tape" aria-labelledby="tape-title">
          <div className="expense-tape-inner">
            <div className="tape-intro">
              <h2 id="tape-title">Quick words.<br />Real record.</h2>
            </div>
            <div className="tape-content">
              <p className="tape-label">One day, one trail</p>
              <div className="tape-window" aria-label="Examples of quick expense inputs">
                <div className="tape-row">
                  <article className="tape-item"><span>07:42</span><strong>Coffee</strong><b>$4.50</b></article>
                  <article className="tape-item"><span>12:18</span><strong>Lunch, cash</strong><b>$15.00</b></article>
                  <article className="tape-item"><span>17:36</span><strong>Metro pass</strong><b>$32.00</b></article>
                  <article className="tape-item"><span>19:10</span><strong>Tickets</strong><b>$18.00</b></article>
                </div>
              </div>
              <p className="tape-note">Four small moments. Nothing to reconstruct later.</p>
            </div>
          </div>
        </section>

        <section className="how-it-works" id="how-it-works" aria-labelledby="how-title">
          <div className="section-intro">
            <h2 id="how-title">Less tracking.<br />More knowing.</h2>
          </div>
          <ol className="steps">
            <li><span>01</span><div><h3>Type or speak</h3><p>“Lunch $15 cash.” Cito understands the words you already use.</p></div></li>
            <li><span>02</span><div><h3>It becomes an Expense</h3><p>Amount, Description, Category, Payment Method, and Spent At are clear at a glance.</p></div></li>
            <li><span>03</span><div><h3>Keep moving</h3><p>See your month take shape without turning your life into a spreadsheet.</p></div></li>
          </ol>
        </section>

        <section className="month-view" aria-labelledby="month-title">
          <div className="month-copy">
            <h2 id="month-title">Your month,<br />without the noise.</h2>
            <p>Every Expense stays easy to find. Search a Description, filter a Category, or scan what you spent this month.</p>
            <Link className="text-link" to="/sign-in" search={{ intent: 'new' }}>Start your first Expense <ArrowIcon /></Link>
          </div>
          <div className="ledger" aria-label="Example expense history">
            <div className="ledger-heading"><span>June</span><strong>$248.60</strong></div>
            <div className="ledger-row"><div><b>Lunch</b><span>Food & Dining</span></div><strong>$15.00</strong></div>
            <div className="ledger-row"><div><b>Metro pass</b><span>Transport</span></div><strong>$32.00</strong></div>
            <div className="ledger-row"><div><b>Corner shop</b><span>Groceries</span></div><strong>$21.60</strong></div>
            <div className="ledger-row"><div><b>Tickets</b><span>Entertainment</span></div><strong>$180.00</strong></div>
            <div className="ledger-total"><span>Four Expenses</span><span>Example data</span></div>
          </div>
        </section>

        <section className="boundary" id="why-cito" aria-labelledby="boundary-title">
          <div>
            <h2 id="boundary-title">Cito is for what you spent. Full stop.</h2>
          </div>
          <p>It does not manage bank accounts, budgets, bills, income, or investments. It gives your everyday spending a place to land.</p>
        </section>

        <section className="closing" aria-labelledby="closing-title">
          <div className="closing-copy">
            <h2 id="closing-title">Make room for<br />what matters.</h2>
            <Link className="button button-inverse" to="/sign-in" search={{ intent: 'new' }}>Start tracking free <ArrowIcon /></Link>
          </div>
          <aside className="closing-receipt" aria-label="Cito capture example">
            <div className="closing-receipt-top"><span>Cito is ready</span><span>Now</span></div>
            <p>Your next Expense</p>
            <strong>Lunch $15 cash</strong>
            <div className="closing-receipt-rule" />
            <div className="closing-receipt-bottom"><span>One line in.</span><span>Clear record out.</span></div>
          </aside>
        </section>
      </main>

      <footer>
        <a className="wordmark" href="#top" aria-label="Cito home">cito<span>.</span></a>
        <p>Spend. Say it. Done.</p>
        <p>© 2026 Cito</p>
      </footer>
    </>
  )
}

export default App
