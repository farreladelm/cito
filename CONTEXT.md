# Cito

Cito is a fast personal money-tracking context centered on capturing spending with minimal effort. It records Expenses, not income, transfers, debts, budgets, or refunds.

## Language

**User**:
A person with a private Cito ledger. A User owns their Expenses.
_Avoid_: account, customer, member

**Expense**:
A confirmed record of money spent with an amount, created immediately from one user's text or speech input. An Expense may be edited or undone after creation; undone Expenses are excluded from totals and may be restored.
_Avoid_: draft, pending transaction

**Original Input**:
Exact text submitted by a User or transcript produced from their speech when creating an Expense. It remains unchanged when that Expense is edited.
_Avoid_: audio recording, parser payload

**Description**:
Optional free-form words describing an Expense. It may identify a merchant, purpose, or both.
_Avoid_: merchant, category

**Category**:
Classification automatically assigned to an Expense during capture. Categories may be immutable Cito defaults (`Food & Dining`, `Groceries`, `Transport`, `Shopping`, `Bills & Utilities`, `Entertainment`, `Health`, `Travel`, and `Uncategorized`) or user-created; corrections affect only one Expense. Only Cito defaults are assigned automatically. Cito assigns `Uncategorized` when no reliable Category exists. A Category with linked Expenses must be reassigned before deletion.
_Avoid_: tag, label

**Payment Method**:
Optional selection from Cito's predefined common ways to pay, such as Credit, Debit, Cash, and E-wallet. Cito does not manage payment accounts, cards, or balances.
_Avoid_: account, card account

**Spent At**:
Time an Expense occurred. It defaults to capture time in the device's local time zone unless Original Input specifies another time, and may be corrected later.
_Avoid_: recorded at, created at

**Default Currency**:
Single Currency used by every Expense in a User's ledger. It is selected during onboarding, locks after first Expense, and rejects foreign-currency input.
_Avoid_: base currency, home currency
