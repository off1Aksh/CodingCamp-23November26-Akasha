# Tasks — Aurum: Expense & Budget Visualizer

## Overview

Implementation is split into **5 phases**:
1. Project Setup & File Structure
2. HTML Structure
3. CSS Styling (Aurum Theme)
4. Core JavaScript Logic (MVP)
5. Optional Features (All 5)

Each task includes its status, affected files, and the specific requirements it satisfies.

---

## Phase 1 — Project Setup & File Structure

### TASK-01 · Verify file structure
- **Status:** ✅ Done
- **Files:** `index.html`, `css/style.css`, `js/app.js`
- **Description:** Confirm the three required files exist in their correct directories. No additional `.js` or `.css` files are created. The `.kiro/` directory contains steering and specs.
- **Satisfies:** TC-2

---

### TASK-02 · Add Chart.js CDN to `index.html`
- **Status:** ✅ Done
- **Files:** `index.html`
- **Description:** Add a `<script>` tag before closing `</body>` pointing to Chart.js 4.4.1 via jsDelivr CDN. Add Google Fonts (Cormorant Garamond + Manrope) in `<head>`. Add the app stylesheet `<link>` and `app.js` `<script>` references.
- **Satisfies:** TC-4, TC-5

---

## Phase 2 — HTML Structure

### TASK-03 · Build the page skeleton
- **Status:** ✅ Done
- **Files:** `index.html`
- **Description:** Create semantic HTML5 structure:
  - `<div class="ambient">` for radial gradients
  - `<main class="app">` wrapper
  - `<header class="brand">` with gold mark, title, tagline, theme toggle
  - `<footer class="foot">` with attribution
  - Correct `lang="id"`, `charset`, `viewport`, and `meta description` attributes
- **Satisfies:** NFR-2, NFR-4

---

### TASK-04 · Total Balance hero card markup
- **Status:** ✅ Done
- **Files:** `index.html`
- **Description:** Add `.card.card--hero` section containing:
  - Month filter dropdown (`.month-selector`)
  - Eyebrow label "Total Pengeluaran"
  - Balance display (`.balance`, `#total`)
  - Transaction count (`.balance__meta`, `#count`)
  - Budget limit input (`.limit-control`, `#budgetLimit`)
  - Warning text (`#warningText`)
  - Decorative line (`.hero__line`)
- **Satisfies:** FR-1.1–FR-1.4, FR-7.1, FR-9.1

---

### TASK-05 · Add Transaction form markup
- **Status:** ✅ Done
- **Files:** `index.html`
- **Description:** Add a `.card` section containing `<form id="form">` with:
  - Item Name text input (max 40 chars)
  - Amount number input
  - Category radio chips container (`#categoryChips`)
  - Add custom category row (input + button)
  - Error message element (`.error`, `#error`)
  - Submit button (`.btn`)
- **Satisfies:** FR-2.1–FR-2.8, FR-6.1

---

### TASK-06 · Chart section markup
- **Status:** ✅ Done
- **Files:** `index.html`
- **Description:** Add a `.card` section containing:
  - Title "Distribusi Kategori"
  - Chart wrapper with `<canvas id="chart">`
  - Empty state placeholder (`#chartEmpty`)
  - Custom legend (`#legend`)
- **Satisfies:** FR-4.1–FR-4.5

---

### TASK-07 · Transaction list markup
- **Status:** ✅ Done
- **Files:** `index.html`
- **Description:** Add a `.card` section containing:
  - Header with title + sort dropdown (`#sortSelect`)
  - Scrollable list (`#list`)
  - Empty state placeholder (`#listEmpty`)
- **Satisfies:** FR-3.1–FR-3.4, FR-8.1

---

## Phase 3 — CSS Styling (Aurum Theme)

### TASK-08 · CSS custom properties & design tokens
- **Status:** ✅ Done
- **Files:** `css/style.css`
- **Description:** Define all design tokens in `:root`:
  - Color palette: `--bg`, `--surface`, `--surface-2`, `--line`, `--text`, `--muted`, `--gold`, `--gold-2`, `--gold-grad`, `--food`, `--transport`, `--fun`, `--danger`
  - Typography: `--serif` (Cormorant Garamond), `--sans` (Manrope)
  - Spacing, radius (`--radius: 22px`), shadow (`--shadow`)
- **Satisfies:** NFR-3, NFR-7

---

### TASK-09 · Light mode CSS overrides
- **Status:** ✅ Done
- **Files:** `css/style.css`
- **Description:** Add `body.light-mode` overrides:
  - Background cream/beige
  - Text dark brown
  - Surface colors lighter
  - Gold darker for contrast
  - Input/selector backgrounds adjusted
- **Satisfies:** FR-10.3–FR-10.5

---

### TASK-10 · Layout & responsive grid
- **Status:** ✅ Done
- **Files:** `css/style.css`
- **Description:** Style `.app` container, `.grid` (2-column on desktop, stacked on mobile). Add `@media (min-width: 760px)` breakpoint.
- **Satisfies:** NFR-3

---

### TASK-11 · Brand header & theme toggle styles
- **Status:** ✅ Done
- **Files:** `css/style.css`
- **Description:** Style `.brand`, `.brand__mark` (gold gradient circle with "A"), `.brand__name`, `.brand__tag`. Style `.theme-toggle` (circular button with emoji icon, hover rotate effect).
- **Satisfies:** FR-10.1–FR-10.2

---

### TASK-12 · Card styles
- **Status:** ✅ Done
- **Files:** `css/style.css`
- **Description:** Style `.card` base (glassmorphism: backdrop-filter blur, semi-transparent background, border, shadow, border-radius). Add `.card--hero` variant with centered text and larger padding.
- **Satisfies:** NFR-1, NFR-7

---

### TASK-13 · Balance display & budget UI styles
- **Status:** ✅ Done
- **Files:** `css/style.css`
- **Description:** Style `.balance` (large serif font, gold gradient text). Style `.limit-control` and `.limit-input`. Style `.warning-text` with red color and ⚠️ emoji. Add `.over-limit` class with pulse animation. Add `.expensive` class for high-value transactions.
- **Satisfies:** FR-1.2, FR-9.2–FR-9.4

---

### TASK-14 · Form & input styles
- **Status:** ✅ Done
- **Files:** `css/style.css`
- **Description:** Style `.field`, `.chips` (category radio buttons), `.chip` with colored dot indicator. Style `.form-input`, `.btn` (gold gradient, hover lift effect). Style `.add-category` row for custom categories. Add `.invalid` state with red border.
- **Satisfies:** FR-2.5–FR-2.6, FR-6.1

---

### TASK-15 · Transaction list & item styles
- **Status:** ✅ Done
- **Files:** `css/style.css`
- **Description:** Style `.list` (scrollable, max-height 380px, custom scrollbar). Style `.item` with flex layout, category dot, name, amount, delete button. Add `.leaving` animation for delete. Add `.expensive` class for high-value items.
- **Satisfies:** FR-3.1–FR-3.5

---

### TASK-16 · Chart & legend styles
- **Status:** ✅ Done
- **Files:** `css/style.css`
- **Description:** Style `.chart` wrapper with centered canvas. Style `.legend` with colored dots, category names, and amounts. Style `.empty` placeholder with italic muted text.
- **Satisfies:** FR-4.2, FR-4.5

---

### TASK-17 · Animations
- **Status:** ✅ Done
- **Files:** `css/style.css`
- **Description:** Add `@keyframes rise` for card/item entrance animation. Add `@keyframes pulse` for over-budget warning. Add `.bump` class for balance update. Add `.leaving` transition for delete animation.
- **Satisfies:** NFR-7

---

## Phase 4 — Core JavaScript Logic (MVP)

### TASK-18 · Constants, state & DOM references
- **Status:** ✅ Done
- **Files:** `js/app.js`
- **Description:** Wrap all code in IIFE. Define `STORAGE_KEY`, `DEFAULT_CATEGORIES`, `EXPENSIVE_THRESHOLD`. Cache all DOM element references at top of file. Initialize state variables (`transactions`, `categories`, `chart`, `currentSort`, `isDarkMode`, `budgetLimit`, `currentMonthFilter`).
- **Satisfies:** TC-2, NFR-1

---

### TASK-19 · localStorage helpers
- **Status:** ✅ Done
- **Files:** `js/app.js`
- **Description:** Implement:
  - `load()` → parse `aurum.transactions` with try/catch, backward compat for missing timestamps
  - `save()` → stringify transactions to localStorage
  - `loadCategories()`, `saveCategories()`
  - `loadTheme()`, `saveTheme()`
  - `loadBudgetLimit()`, `saveBudgetLimit()`
- **Satisfies:** FR-5.1–FR-5.5

---

### TASK-20 · Utility functions
- **Status:** ✅ Done
- **Files:** `js/app.js`
- **Description:** Implement:
  - `formatRp(n)` → "Rp " + localeString("id-ID")
  - `escapeHtml(s)` → prevent XSS
  - `generateColor()` → HSL color for custom categories
  - `getMonthKey(timestamp)` → "YYYY-MM"
  - `getMonthLabel(monthKey)` → "Nov 2026" in Indonesian
- **Satisfies:** FR-3.2, NFR-6, FR-6.4

---

### TASK-21 · Filter & sort helpers
- **Status:** ✅ Done
- **Files:** `js/app.js`
- **Description:** Implement:
  - `filterTransactions()` → filter by `currentMonthFilter`
  - `sortTransactions(arr)` → sort by `currentSort` value
  - `buildMonthOptions()` → populate month dropdown from transaction timestamps
  - `totalsByCategory()` → calculate totals per category (filtered)
- **Satisfies:** FR-7.4, FR-8.3

---

### TASK-22 · Form validation
- **Status:** ✅ Done
- **Files:** `js/app.js`
- **Description:** Validate on form submit:
  - Item Name not empty
  - Amount is positive number
  - Category selected
  - Toggle `.invalid` class on inputs
  - Show error message in `#error`
- **Satisfies:** FR-2.4–FR-2.6

---

### TASK-23 · Add & delete transaction logic
- **Status:** ✅ Done
- **Files:** `js/app.js`
- **Description:** 
  - On valid submit: generate ID + timestamp, push to transactions, save, render, reset form
  - On delete click: add `.leaving` class, setTimeout, filter out transaction, save, render
- **Satisfies:** FR-2.7–FR-2.8, FR-3.3

---

### TASK-24 · Render functions
- **Status:** ✅ Done
- **Files:** `js/app.js`
- **Description:** Implement:
  - `renderCategories()` → rebuild category radio chips from `categories` array
  - `renderList()` → render filtered/sorted transaction items with expensive class
  - `renderTotal()` → calculate balance, check budget limit, show warning
  - `renderChart()` → create or update Chart.js pie chart with dynamic colors
  - `render()` → master orchestrator calling all renders
- **Satisfies:** FR-1.2–FR-1.3, FR-3.1–FR-3.5, FR-4.1–FR-4.6

---

### TASK-25 · Event listeners
- **Status:** ✅ Done
- **Files:** `js/app.js`
- **Description:** Bind event listeners:
  - Form submit → validate + addTransaction
  - List click (delegated) → deleteTransaction
  - Sort select change → update currentSort + renderList
  - Month filter change → update currentMonthFilter + render
  - Theme toggle click → toggle theme + applyTheme + saveTheme
  - Budget limit change → update budgetLimit + renderTotal
  - Add category button click → validate + push to categories + save + render
- **Satisfies:** FR-2.7, FR-3.3, FR-6.1, FR-7.4, FR-8.3, FR-9.1, FR-10.1

---

## Phase 5 — Optional Features (All 5 Implemented)

### TASK-26 · Custom Categories (#1)
- **Status:** ✅ Done
- **Files:** `js/app.js`, `index.html`, `css/style.css`
- **Description:** 
  - Add input + button for new category name below chips
  - Validate uniqueness (case-insensitive)
  - Generate random HSL color
  - Save to localStorage
  - Dynamically render chips
  - Chart auto-updates
- **Satisfies:** FR-6.1–FR-6.6

---

### TASK-27 · Monthly Summary / Filter (#2)
- **Status:** ✅ Done
- **Files:** `js/app.js`, `index.html`, `css/style.css`
- **Description:**
  - Month dropdown auto-populated from transaction timestamps
  - Labels in Indonesian (Nov 2026, Okt 2026, etc.)
  - Filter affects: list, balance, chart
  - "Semua Waktu" shows all
  - Does NOT persist (resets on reload)
  - Backward compat for old transactions
- **Satisfies:** FR-7.1–FR-7.6

---

### TASK-28 · Sort Transactions (#3)
- **Status:** ✅ Done
- **Files:** `js/app.js`, `index.html`, `css/style.css`
- **Description:**
  - Sort dropdown in Transactions header
  - Options: Terbaru, Terlama, Jumlah Tertinggi, Jumlah Terendah, Kategori A-Z
  - Re-renders list immediately
  - Does NOT persist
- **Satisfies:** FR-8.1–FR-8.3

---

### TASK-29 · Budget Limit & Highlights (#4)
- **Status:** ✅ Done
- **Files:** `js/app.js`, `index.html`, `css/style.css`
- **Description:**
  - Budget limit input in hero card
  - Warning text when over budget
  - Pulse animation on balance
  - `.expensive` class on transactions ≥ Rp 100,000
  - Persists in localStorage
- **Satisfies:** FR-9.1–FR-9.6

---

### TASK-30 · Dark/Light Mode Toggle (#5)
- **Status:** ✅ Done
- **Files:** `js/app.js`, `css/style.css`
- **Description:**
  - Toggle button in header with emoji icon (☀️/🌙)
  - Toggles `body.light-mode` class
  - CSS variables override colors
  - Persists in localStorage
  - Default: dark mode
- **Satisfies:** FR-10.1–FR-10.7

---

## Verification Checklist

Before considering the project complete, verify each of the following:

### File Structure
- [x] Only `index.html`, `css/style.css`, and `js/app.js` exist as application files
- [x] No frameworks or npm packages are referenced
- [x] Chart.js loaded via CDN only
- [x] Google Fonts loaded via CDN

### MVP Features
- [x] Balance displays `Rp 0` on first load and updates on every add/delete with bump animation
- [x] Form validates all 3 fields with inline error messages
- [x] Form resets after successful submission
- [x] Transactions appear in list with name, amount, category dot, delete button
- [x] Deleting a transaction updates balance, list, and chart immediately
- [x] Pie chart renders with legend and tooltips showing Rupiah amounts
- [x] Empty states show for both transaction list and chart when no data exists
- [x] All data persists across page reloads (localStorage)

### Optional Features (All 5)
- [x] Custom category can be added, appears in chips and chart, persists on reload
- [x] Month filter updates transaction list, balance, and chart
- [x] Sort dropdown correctly reorders transaction list in all 5 modes
- [x] Budget limit shows warning and pulse animation when exceeded
- [x] High-value transactions (≥100k) highlighted with red border
- [x] Dark mode applies to all UI elements including Chart.js tooltip
- [x] Light mode provides high-contrast alternative
- [x] Theme preference persists on reload

### Mobile Responsiveness
- [x] Layout stacks on mobile (< 760px)
- [x] Two-column grid on desktop (≥ 760px)
- [x] No horizontal scroll on 320px viewport
- [x] Transaction list scrollable with custom scrollbar

### Browser Compatibility
- [x] Renders correctly on Chrome, Firefox, Edge, Safari
- [x] Touch-friendly interactions on mobile
