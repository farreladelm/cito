---
version: alpha
name: Cito
description: Fast personal expense capture, made tactile and calm.
colors:
  background: "oklch(1 0 0)"
  surface: "oklch(0.96 0.012 85)"
  ink: "oklch(0.18 0.02 80)"
  muted: "oklch(0.48 0.025 80)"
  mustard: "oklch(0.48 0.13 80)"
  mustard-light: "oklch(0.82 0.14 85)"
  border: "oklch(0.84 0.02 80)"
typography:
  display:
    fontFamily: "Bricolage Grotesque, Arial, sans-serif"
    fontSize: "clamp(3.65rem, 11vw, 5.75rem)"
    fontWeight: 700
    lineHeight: 0.94
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Bricolage Grotesque, Arial, sans-serif"
    fontSize: "clamp(2rem, 4vw, 3.5rem)"
    fontWeight: 650
    lineHeight: 1
    letterSpacing: "-0.03em"
  body:
    fontFamily: "Archivo, Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.55
  utility:
    fontFamily: "Azeret Mono, monospace"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "0.02em"
rounded:
  compact: "8px"
  surface: "14px"
  full: "999px"
spacing:
  micro: "4px"
  tight: "8px"
  base: "16px"
  room: "24px"
  section: "clamp(4rem, 9vw, 9rem)"
components:
  button-primary:
    backgroundColor: "{colors.mustard}"
    textColor: "{colors.background}"
    typography: "{typography.body}"
    rounded: "{rounded.compact}"
    padding: "14px 20px"
  button-secondary:
    backgroundColor: "{colors.background}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.compact}"
    padding: "14px 20px"
  capture-input:
    backgroundColor: "{colors.background}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.compact}"
    padding: "16px"
---

# Design System: Cito

## Overview

**Creative North Star: "The Useful Pocket Receipt"**

Cito feels like a receipt transformed from clutter into a clear personal record. It is clean but not sterile: one deep mustard action surface, precise amounts, and small receipt-like details make expense capture tangible. The page communicates rather than performs. It shows a short input becoming an Expense, then gives the eye room to understand why that matters.

The system rejects dashboard-first finance marketing, beige personal-finance calm, and generic SaaS metric blocks. White is literal white, not warmed paper. Mustard does the emotional work; structure and typography do the rest.

**Key Characteristics:**
- Capture is hero imagery.
- Mustard signals deliberate action, not decoration.
- Large direct display type meets compact, factual Expense data.
- Dense data lives only where it serves a receipt or ledger purpose.
- Motion confirms a completed action; it never delays reading.

## Colors

The palette pairs a neutral-white field with dense mustard action, like an ink stamp on a clean receipt.

### Primary
- **Stamp Mustard** (`mustard`): Primary CTA fills, the hero capture field surround, active states, and successful recording moments. Mustard must carry white text.
- **Fresh Marker** (`mustard-light`): Small highlights and selected states where dark ink remains readable.

### Neutral
- **Literal White** (`background`): Main page field. Never replace with cream, paper, sand, or beige.
- **Receipt Surface** (`surface`): Quiet background behind history and process content. Use only as a contained surface, never as the page ground.
- **Ledger Ink** (`ink`): Headlines, main copy, amount values, and hard borders.
- **Receipt Gray** (`muted`): Secondary copy and metadata only; never body copy below accessible contrast.
- **Soft Rule** (`border`): Input outlines, separators, and quiet structural guides.

**The Mustard Rule.** Mustard marks intent: one primary action, the capture demonstration, or a completed state. Do not scatter it across every section.

## Typography

**Display Font:** Bricolage Grotesque, Arial, sans-serif
**Body Font:** Archivo, Arial, sans-serif
**Label/Mono Font:** Azeret Mono, monospace

**Character:** Bricolage Grotesque gives the promise a blunt, human shape; Archivo keeps explanatory copy neutral and quick. Azeret Mono is reserved for amounts, time, and Expense metadata, where receipt language has a real job.

### Hierarchy
- **Display** (700, `clamp(3.65rem, 11vw, 5.75rem)`, 0.94): Hero statement only. Use tight grouping and balanced wrapping; never allow words to overflow.
- **Headline** (650, `clamp(2rem, 4vw, 3.5rem)`, 1): Section claims and final CTA.
- **Body** (400, 1rem, 1.55): Explanatory copy at 65-75ch maximum measure.
- **Utility** (500, 0.75rem, 0.02em): Expense metadata, time, Category, and Payment Method. Do not use utility type as a decorative technical costume.

**The Receipt Rule.** Monospace appears only when representing a fact a User could find on an Expense. Never use it for section labels or marketing copy.

## Elevation

Cito is flat by default. Hierarchy comes from white space, hard ink rules, and mustard surfaces rather than floating cards. Use one soft, broad shadow only beneath an active capture result or a mobile sheet, so depth feels like paper lifting from a table rather than generic UI chrome.

**The Stamp Rule.** Elevation is feedback, not decoration. If a surface has a shadow at rest, it must have a clear physical reason.

## Components

### Buttons
- **Shape:** Gently squared (`8px`) with no pill CTA styling.
- **Primary:** Stamp Mustard fill, white text, 14px vertical and 20px horizontal padding. Label uses a direct action verb.
- **Secondary:** Literal White fill, Ledger Ink border, and Ledger Ink text.
- **Hover / Focus:** A short color shift and 1-2px upward translation on hover; focus uses a high-contrast ink outline with offset. Reduced-motion mode removes translation.

### Capture Input
- **Style:** White field with a 1px Soft Rule outline, a direct prompt, and one obvious submit action. It must look ready to accept plain language, not like a banking form.
- **Focus:** Ink outline replaces border and keeps visible offset.
- **Behavior:** Parsed results can stamp into view after submit. Default content remains visible before any animation runs.

### Expense Result
- **Style:** A compact receipt block: Description leads, Amount holds visual weight, Category and Payment Method appear as factual utility rows.
- **Surface:** White on mustard hero field, or Receipt Surface on white page field. Never nest it inside a second decorative card.
- **States:** `Logged now` is confirmation, not a modal gate. Undo is visible and clearly labeled.

### Expense Tape
- **Style:** A full-bleed Stamp Mustard capture trail with torn-edge white receipt fragments. Each fragment contains real plain-language input examples and a single amount.
- **Role:** The page-scale graphic evidence that small spending moments form a useful record. It is the only decorative-scale use of mustard because it represents capture itself.

### Navigation
- **Style:** Wordmark left, concise actions right. No opaque sticky glass treatment.
- **Mobile:** Preserve one visible primary CTA; collapse secondary links into a simple disclosure only when needed.

## Do's and Don'ts

### Do:
- **Do** make the capture-to-Expense transformation the page's visual proof.
- **Do** use Literal White as the full page ground and Stamp Mustard for decisive moments.
- **Do** keep all body and placeholder text contrast-safe, with visible keyboard focus and reduced-motion alternatives.
- **Do** use words User recognizes: Expense, Category, Payment Method, and Spent At.
- **Do** make mobile capture reach the primary CTA without a dense finance dashboard.

### Don't:
- **Don't** use generic fintech navy, beige money-management pages, or dashboard-first marketing.
- **Don't** invent testimonials, user counts, ratings, bank connections, budgets, or financial-account features.
- **Don't** use gradient text, glassmorphism, colored side stripes, or repeated icon-card grids.
- **Don't** use mustard as decorative confetti or put dark text on a saturated mustard fill.
- **Don't** let motion hide page content, delay reading, or run without a reduced-motion alternative.
