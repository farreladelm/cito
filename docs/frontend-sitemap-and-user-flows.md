# Frontend Sitemap and User Flows

Status: v1 planning document

## Purpose

This document defines Cito's frontend surface before implementation begins. It keeps the product focused on one job: helping a User record personal spending quickly and find the resulting Expenses later.

The primary product loop is:

```text
Capture spending -> confirm Expense -> continue living -> review record when needed
```

## Product Boundaries

### In scope

- Public product introduction and conversion.
- Email magic-link and Google sign-in.
- First-use onboarding and Default Currency selection.
- Typed and spoken Expense capture.
- Expense history, search, and Category filtering.
- Expense detail, editing, undo, and restore.
- User-created Category management.

### Out of scope

- Income tracking.
- Transfers, debts, refunds, or budgets.
- Bank linking or payment-account management.
- Card balances or financial-account aggregation.
- Multi-currency Expenses.
- Automatic reassignment or recategorization after capture.

## Sitemap

```text
/
├── How Cito works                  # Public explanation
├── Sign in                         # Authentication entry
│   ├── Email magic link
│   ├── Magic link sent
│   ├── Google OAuth callback
│   └── Authentication error
├── Start tracking                  # Conversion entry
│   └── Authenticated?
│       ├── No -> Sign in
│       └── Yes -> Onboarding or Expenses
├── Onboarding                      # First authenticated session
│   └── Choose Default Currency
├── Expenses                        # Signed-in capture-first home
│   ├── Capture Expense
│   ├── Expense history
│   │   ├── Search
│   │   ├── Category filter
│   │   ├── Date/month scope
│   │   └── Empty/no-results states
│   └── Expense detail
│       ├── Edit Expense
│       ├── Undo Expense
│       └── Restore Expense
└── Settings
    └── Categories
        ├── Create Category
        ├── Edit Category
        └── Delete Category after reassignment
```

## Navigation Model

### Public navigation

- Wordmark returns to the landing page.
- `How it works` scrolls or routes to product explanation.
- `Sign in` opens authentication.
- `Start tracking` opens authentication when no User is signed in.

### Signed-in navigation

- `Capture` is the primary destination and remains easy to reach on mobile.
- `Expenses` opens history and review.
- `Settings` contains Categories and User/session controls.
- Sign out is available from the User menu.

The navigation must not make history, reports, or settings visually compete with capture. Cito is capture-first, not dashboard-first.

## Page Contracts

### Landing page `/`

**Purpose:** Explain Cito's promise and move a prospective User toward starting a private ledger.

**Primary action:** `Start tracking free`.

**Secondary action:** `See how it works`.

**Required content:**

- Capture demonstration showing short input becoming an Expense.
- Honest product boundary: personal spending, no bank linking.
- Clear examples using Description, Amount, Category, Payment Method, and Spent At.

**States:**

- Default.
- Interactive capture demonstration success.
- Invalid demonstration input.

**Mobile behavior:** Keep capture example and primary CTA visible without requiring horizontal scrolling.

### Sign in `/sign-in`

**Purpose:** Let a User access one private ledger without a password.

**Primary actions:** `Continue with Google`, `Send magic link`.

**Required states:**

- Initial form.
- Email validation error.
- Magic link sent.
- Expired or invalid magic link.
- Google authentication failure.
- Existing User linked through verified matching email.
- Unverified or missing Google email rejected.

**Behavior:** Preserve the intended destination, such as onboarding or Expenses, after successful authentication.

### Onboarding `/onboarding/currency`

**Purpose:** Establish the User's single Default Currency before the first Expense.

**Primary action:** `Choose currency` or `Continue`.

**Rules:**

- A User must choose one Default Currency before recording the first Expense.
- Foreign-currency input is rejected.
- Default Currency locks after the first Expense.
- Currency selection cannot imply currency conversion or multi-currency support.

**States:**

- No selection.
- Selected currency ready to continue.
- Save failure.
- Returning User who already completed onboarding.

### Expenses `/expenses`

**Purpose:** Provide the fastest path to recording an Expense and a lightweight view of recent history.

**Primary action:** `Log Expense`.

**Required areas:**

- Typed capture input.
- Voice capture control where supported.
- Recent Expenses.
- Current-period total that excludes undone Expenses.
- Link to full history and filters.

**States:**

- First-use empty ledger.
- Ready-to-capture.
- Parsing.
- Expense logged.
- Invalid input.
- Offline or unavailable categorization, resulting in `Uncategorized`.
- Capture failure with retry.

**Mobile behavior:** Focus capture input on entry when appropriate. Keep submit and voice controls thumb-reachable. Do not bury capture under a dashboard or drawer.

### Expense history `/expenses/history`

**Purpose:** Help a User find and review recorded Expenses.

**Primary actions:** Search, filter, open Expense.

**Supported controls:**

- Search Description and Original Input where useful.
- Filter by Category.
- Select month or date range.
- Optional undone-Expense filter.

**States:**

- History with results.
- Empty ledger.
- No matching search or filter results.
- Loading history.
- History load failure.

**Rule:** Totals exclude undone Expenses by default.

### Expense detail `/expenses/:expenseId`

**Purpose:** Show one Expense and provide correction or recovery actions.

**Visible information:**

- Amount.
- Description.
- Category.
- Payment Method.
- Spent At.
- Original Input, unchanged.
- Current status: active or undone.

**Actions:** `Edit`, `Undo`, `Restore` when applicable.

**Rules:**

- Editing changes the Expense, not Original Input.
- Corrections affect only this Expense.
- Undone Expenses are excluded from totals.
- Restore returns an undone Expense to active totals.

### Settings `/settings`

**Purpose:** Provide low-frequency controls without distracting from capture.

**Includes:**

- Category management.
- Default Currency display, locked after first Expense.
- Sign out.

### Categories `/settings/categories`

**Purpose:** Let a User maintain custom Categories.

**Actions:** `Create Category`, `Edit Category`, `Delete Category`.

**Rules:**

- Only Cito default Categories are assigned automatically.
- A Category with linked Expenses cannot be deleted until those Expenses are reassigned.
- Deleting a Category must not silently delete or alter linked Expenses.
- Corrections to Category apply only to the selected Expense.

## User Flows

### 1. Visitor starts tracking

```text
Visitor opens /
  -> Reads capture-first promise
  -> Selects Start tracking free
  -> Is authenticated?
       -> Yes: open intended app destination
       -> No: open /sign-in
```

**Success:** Visitor reaches an authenticated onboarding or Expenses screen.

### 2. User signs in with magic link

```text
User opens /sign-in
  -> Enters valid email
  -> Selects Send magic link
  -> Sees Magic link sent state
  -> Opens link
       -> Valid: authenticate User
       -> Expired/invalid: show retry action
  -> Is Default Currency configured?
       -> No: open onboarding
       -> Yes: open Expenses
```

**Failure handling:** Keep entered email available for retry. Do not expose whether unrelated email addresses belong to a User.

### 3. User signs in with Google

```text
User opens /sign-in
  -> Selects Continue with Google
  -> Google returns identity
       -> Verified matching email: authenticate or link User
       -> Unverified/missing email: reject access with explanation
       -> Provider failure/cancel: return to sign-in with retry
  -> Route to onboarding or Expenses
```

### 4. User completes onboarding

```text
Authenticated User opens onboarding
  -> Selects Default Currency
  -> Confirms selection
       -> Save succeeds: open Expenses
       -> Save fails: retain selection and show retry
```

**Invariant:** No first Expense can be created until Default Currency exists.

### 5. User captures typed Expense

```text
User opens Expenses
  -> Enters Original Input, e.g. "Lunch $15 cash"
  -> Selects Log Expense
  -> Cito extracts amount, Description, Payment Method, and Spent At
  -> Cito assigns reliable default Category or Uncategorized
  -> Cito records Expense immediately
  -> Shows Expense confirmation with Undo
```

**Success state:** Confirmation says `Logged now`, shows the resulting Expense, updates history and totals, and keeps Undo visible.

**Important behavior:** A valid capture does not require a review form before recording. Any later correction uses Edit.

### 6. User captures spoken Expense

```text
User selects voice capture
  -> Browser requests microphone permission
       -> Granted: speech transcript becomes Original Input
       -> Denied/unavailable: explain and offer typed capture
  -> User confirms/submits transcript
  -> Continue through typed capture flow
```

**Open implementation decision:** Decide whether voice capture submits automatically after a final transcript or requires an explicit confirmation. Both paths must preserve transcript as Original Input.

### 7. Capture fails validation

```text
User submits input
  -> Amount missing, zero, negative, malformed, or foreign currency
  -> No Expense created
  -> Show exact correction guidance near input
  -> Preserve Original Input for editing
  -> User corrects and retries
```

Examples:

- Missing amount: `Add an amount, like “Lunch $15 cash”.`
- Foreign currency: `Use your Default Currency: USD.`
- Unsupported input: `Cito could not find a positive amount. Check the words and try again.`

### 8. Categorization is unavailable

```text
Valid Expense facts extracted
  -> Category selection unavailable or unreliable
  -> Assign Uncategorized
  -> Record Expense without blocking capture
  -> User may edit Category later
```

This follows Cito's hybrid extraction decision: deterministic facts remain predictable, and categorization failure does not prevent recording.

### 9. User reviews history

```text
User opens Expenses or history
  -> Sees active Expenses and totals
  -> Searches Description or Original Input, or filters Category/date
  -> Opens matching Expense
  -> Reads detail and chooses next action
```

**Empty state:** Explain that no Expenses exist yet and place capture action directly in the state.

**No-results state:** Preserve search/filter controls and offer clear reset action.

### 10. User edits Expense

```text
User opens Expense detail
  -> Selects Edit
  -> Changes Description, Amount, Category, Payment Method, or Spent At
  -> Saves changes
       -> Valid: update Expense, preserve Original Input
       -> Invalid: show field-level guidance, keep edits
```

**Rules:**

- Corrections affect one Expense only.
- Amount must remain positive and in Default Currency.
- Original Input is read-only and unchanged.
- Updated Expense recalculates relevant totals.

### 11. User undoes and restores Expense

```text
User sees Logged now confirmation or Expense detail
  -> Selects Undo
  -> Expense becomes undone
  -> Remove from active totals and default active history
  -> Show Restore action
  -> User selects Restore
  -> Expense returns to active status and totals
```

**Open implementation decision:** Choose whether undone Expenses remain visible in history by default with a status treatment, or appear only through an undone filter.

### 12. User manages Categories

```text
User opens Settings -> Categories
  -> Creates or edits custom Category
  -> Uses Category while editing an Expense
  -> Attempts to delete Category
       -> No linked Expenses: delete
       -> Linked Expenses: require reassignment first
```

**Required protection:** Deletion cannot silently move linked Expenses to another Category. Reassignment must be explicit.

## State and Error Matrix

| Surface | State | Frontend response |
| --- | --- | --- |
| Sign in | Initial | Offer magic link and Google actions |
| Sign in | Invalid email | Show inline correction |
| Sign in | Magic link sent | Explain next step and offer resend |
| Sign in | Link expired | Explain expiry and offer new link |
| Sign in | Google rejected | Explain verified-email requirement and offer retry |
| Onboarding | Currency missing | Disable continuation and explain requirement |
| Onboarding | Save failed | Keep choice and offer retry |
| Capture | Empty input | Keep form active; request short spending phrase |
| Capture | Invalid amount | Explain required positive amount |
| Capture | Foreign currency | Reject input and name Default Currency |
| Capture | Parsing/categorization unavailable | Record with `Uncategorized` when facts are valid |
| Capture | Save failed | Keep input, avoid duplicate Expense, offer retry |
| Capture | Microphone denied | Explain permission and provide typed fallback |
| Expenses | Empty ledger | Place capture action in empty state |
| History | No results | Explain query/filter and offer reset |
| History | Loading | Preserve structure and show non-blocking loading state |
| History | Load failed | Explain failure and offer retry |
| Expense detail | Undone | Show status and Restore action |
| Category delete | Linked Expenses | Block deletion and require reassignment |

## Frontend Invariants

- Use `Expense`, not transaction, entry, or record, in user-facing product copy.
- Use `Description`, not merchant, for free-form Expense text.
- Use `Spent At`, not created-at language, for when spending occurred.
- Original Input remains exact and immutable after capture.
- Only Cito default Categories are assigned automatically.
- Reliable facts are not blocked by unavailable categorization; use `Uncategorized`.
- Every active Expense belongs to one User's private ledger.
- Undone Expenses do not contribute to totals.
- Default Currency is single-ledger and locks after first Expense.
- Capture is the primary action on signed-in screens.
- Keyboard focus, semantic labels, contrast-safe text, and reduced-motion behavior are required.

## Open Decisions Before Implementation

1. Confirm route strategy and whether public anchors become separate routes.
2. Decide voice submission behavior: automatic final-transcript submit or explicit confirmation.
3. Decide default visibility and filtering behavior for undone Expenses.
4. Define supported Default Currency list and formatting rules.
5. Define exact duplicate-submit protection and retry behavior for failed saves.
6. Confirm whether User/session controls need a dedicated settings page in v1.

## Frontend Build Order

1. Establish app shell, route guards, responsive navigation, and accessibility primitives.
2. Build sign-in states and authenticated redirect handling.
3. Build Default Currency onboarding and locked-currency display.
4. Build typed capture and immediate Expense confirmation with Undo.
5. Add spoken capture and permission fallback.
6. Build active Expense history, totals, search, and Category/date filters.
7. Build Expense detail, edit, undo, and restore.
8. Build Category management and reassignment protection.
9. Add loading, empty, error, offline, and reduced-motion states across flows.
10. Validate mobile capture speed and keyboard accessibility before visual polish.
