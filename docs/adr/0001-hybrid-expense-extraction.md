# Hybrid Expense Extraction

Cito extracts Expense facts from text and speech transcripts with deterministic parsing, while an LLM selects only a predefined Category. This keeps amounts, dates, and Payment Methods predictable and validates them locally for offline capture; when categorization is unavailable or fails, Cito records the Expense as `Uncategorized` without retrying or recategorizing it later.
