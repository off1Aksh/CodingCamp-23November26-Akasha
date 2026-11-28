# Design — Aurum: Expense & Budget Visualizer

## 1. Architecture Overview

Aurum is a fully client-side Single Page Application (SPA) with zero server dependency. All logic, state, and persistence live in the browser. The application features a luxury gold-themed design with glassmorphism effects, custom animations, and support for both dark and light modes.

```
Browser
├── index.html          → Semantic markup, layout skeleton, CDN script tags
├── css/style.css       → All styling: design tokens, layout, components, animations
└── js/app.js           → All logic: state, persistence, rendering, events (IIFE-wrapped)
```

External dependency: **Chart.js 4.4.1** loaded via jsDelivr CDN with the `defer` attribute, ensuring it is available before `app.js` runs.

---

## 2. File Structure

```
/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── app.js
└── .kiro/
    ├── steering/
    │   └── project-instructions.md
    └── specs/
        ├── requirements.md
        ├── design.md        ← this file
        └── tasks.md
```

**Rule:** No additional `.js` or `.css` files are permitted. All code lives in exactly one of each.

---

## 3. Data Model

### 3.1 Transaction

```js
/**
 * @typedef {{
 *   id:        string,   // e.g. "lmno1234" (Date.now().toString(36))
 *   name:      string,   // user-entered item name, max 40 chars (HTML-escaped on render)
 *   amount:    number,   // positive float, Rupiah
 *   category:  string,   // e.g. "Food", "Transport", "Fun", or custom
 *   timestamp: number,   // Date.now() milliseconds
 * }} Transaction
 */
```

### 3.2 Category

```js
/**
 * @typedef {{
 *   name:  string,   // e.g. "Food"
 *   color: string    // e.g. "#d9b26f" or "hsl(45, 60%, 65%)"
 * }} Category
 */
```

### 3.3 Application State (Global Variables)

```js
var transactions = [];      // source of truth for all tx data
var categories = [];        // includes defaults + custom; persisted
var isDarkMode = true;      // persisted
var currentSort = "newest"; // 'newest'|'oldest'|'amountHigh'|'amountLow'|'category'
var currentMonthFilter = "all"; // 'all' or 'YYYY-MM' (not persisted)
var budgetLimit = 0;        // 0 = no limit set; persisted
var chart = null;           // Chart.js instance
```

### 3.4 localStorage Keys

| Key | Type | Purpose |
|-----|------|---------|
| `aurum.transactions` | JSON string | Array of Transaction objects |
| `aurum.categories` | JSON string | Array of Category objects |
| `aurum.theme` | string | `'dark'` or `'light'` |
| `aurum.budgetLimit` | string | Stringified float (`'0'` = no limit) |

---

## 4. Module Breakdown (`js/app.js`)

The file is organized into clearly commented sections wrapped in an IIFE:

```js
(function () {
  "use strict";
  
  // 1. Constants & State
  // 2. DOM References
  // 3. Storage Helpers
  // 4. Utility Functions
  // 5. Category Helpers
  // 6. Filter & Sort Helpers
  // 7. Render Functions
  // 8. Event Handlers
  // 9. Initialization
  
  render();
})();
```

### Section Breakdown:

1. **Constants & State** → `STORAGE_KEY`, `DEFAULT_CATEGORIES`, `EXPENSIVE_THRESHOLD`, global state variables
2. **DOM References** → Cache all `document.getElementById()` calls at top
3. **Storage Helpers** → `load()`, `save()`, `loadTheme()`, `saveTheme()`, `loadBudgetLimit()`, `saveBudgetLimit()`, `loadCategories()`, `saveCategories()`
4. **Utility Functions** → `formatRp()`, `escapeHtml()`, `getMonthKey()`, `getMonthLabel()`, `generateColor()`
5. **Category Helpers** → Logic for custom categories
6. **Filter & Sort** → `filterTransactions()`, `sortTransactions()`, `buildMonthOptions()`
7. **Render Functions** → `renderCategories()`, `renderList()`, `renderTotal()`, `renderChart()`, `render()` (master)
8. **Event Handlers** → Form submit, delete, sort change, month filter change, theme toggle, add category
9. **Initialization** → `render()` on page load

---

## 5. Rendering Pipeline

Every state mutation (add / delete / filter / sort / theme change) calls **`render()`**, which orchestrates all render functions in a fixed order:

```
render()
  ├── buildMonthOptions()     → rebuild month dropdown from tx timestamps
  ├── renderCategories()      → rebuild category radio chips
  ├── renderList()            → sorted + filtered tx list items
  ├── renderTotal()           → recalculate and display balance + budget warnings
  └── renderChart()           → update or create Chart.js instance
```

For lightweight interactions (sort change, month filter) only the affected render functions are called directly to avoid unnecessary Chart.js redraws.

---

## 6. Category Color System

### Default Categories
| Category | Color | CSS Variable |
|----------|-------|--------------|
| Food | `#d9b26f` | `--food` |
| Transport | `#8fb3a6` | `--transport` |
| Fun | `#c98c7b` | `--fun` |

### Custom Categories
Custom categories receive auto-generated HSL colors via `generateColor()`:
- **Hue:** Random from pool: `[30, 45, 160, 180, 200, 280, 320, 15, 350]`
- **Saturation:** Random `35-60%`
- **Lightness:** Random `60-75%`

Formula: `hsl(hue, sat%, light%)`

This ensures visual distinction from default categories and from each other.

---

## 7. HTML Structure

```html
<body>
  <div class="ambient" aria-hidden="true"></div>  <!-- Radial gradients -->
  
  <main class="app">
    <header class="brand">                          
      <span class="brand__mark">A</span>
      <div>
        <h1 class="brand__name">Aurum</h1>
        <p class="brand__tag">Private Expense Ledger</p>
      </div>
      <button class="theme-toggle">☀️</button>
    </header>

    <section class="card card--hero">             <!-- Total balance + month filter + budget limit -->
      <div class="month-selector">...</div>
      <p class="eyebrow">Total Pengeluaran</p>
      <h2 class="balance">Rp 0</h2>
      <p class="balance__meta">...</p>
      <div class="limit-control">...</div>
      <p class="warning-text">...</p>
    </section>

    <div class="grid">                            <!-- 2-column on desktop, stacked on mobile -->
      <section class="card">                      <!-- Add Transaction form -->
        <form id="form">...</form>
      </section>
      
      <section class="card">                      <!-- Chart -->
        <div class="chart">
          <canvas id="chart"></canvas>
        </div>
        <ul class="legend">...</ul>
      </section>
    </div>

    <section class="card">                        <!-- Transaction list -->
      <div class="list-header">
        <h3 class="card__title">Riwayat Transaksi</h3>
        <select id="sortSelect">...</select>
      </div>
      <ul class="list" id="list"></ul>
    </section>

    <footer class="foot">...</footer>
  </main>
</body>
```

---

## 8. CSS Architecture (`css/style.css`)

The stylesheet is organized into labeled sections:

```
 1. Design Tokens (:root)       → all CSS custom properties (colors, spacing, fonts, shadows)
 2. Light Mode Overrides        → body.light-mode overrides for all color tokens
 3. Reset & Base                → box-sizing, body flex column, ambient gradients
 4. Layout                      → .app container, .grid responsive 2-column
 5. Brand Header                → .brand, .brand__mark, .brand__name, .theme-toggle
 6. Cards                       → .card base, .card--hero, shadows, border-radius
 7. Balance Display             → .balance with gold gradient text, .eyebrow, .balance__meta
 8. Budget UI                   → .limit-control, .limit-input, .warning-text, .over-limit pulse animation
 9. Form & Inputs               → .field, input styles, .chips (category radio buttons), .btn
10. Transaction List            → .list (scrollable), .item, .item__dot, .item__del, .expensive class
11. Chart Section               → .chart, .legend, .empty state
12. Footer                      → .foot
13. Animations                  → @keyframes rise, pulse, leaving
14. Utility & Responsive        → .hidden, @media (min-width: 760px)
```

### Theme System

All colors are defined as CSS custom properties on `:root`. Light mode overrides them under `body.light-mode`:

```css
:root {
  --bg: #0b0a09;
  --surface: rgba(255, 248, 235, 0.035);
  --text: #f4ede1;
  --gold: #d9b26f;
  --gold-grad: linear-gradient(135deg, #f3dcaa 0%, #d9b26f 45%, #a87b3c 100%);
  /* ... */
}

body.light-mode {
  --bg: #faf8f5;
  --surface: rgba(217, 178, 111, 0.08);
  --text: #2a2420;
  --gold: #a87b3c;
  /* ... */
}
```

No JavaScript class toggling — only a `classList.toggle('light-mode')` on `<body>`.

---

## 9. Key Interaction Flows

### 9.1 Add Transaction

```
User fills form → clicks "Tambah Transaksi"
  → Validation checks all 3 fields
      ↳ Error? → Show inline error, add .invalid class, stop here
  → Generate ID (Date.now().toString(36)) + timestamp (Date.now())
  → transactions.push({id, name, amount, category, timestamp})
  → save() → localStorage
  → render() → updates balance, list, chart
  → form.reset() + focus nameInput
```

### 9.2 Delete Transaction

```
User clicks ✕ on a transaction item
  → event delegation on #list catches click
  → reads data-id from button
  → item.classList.add('leaving') → slide-out animation
  → setTimeout 220ms
      → transactions = filter(id out)
      → save() → localStorage
      → render()
```

### 9.3 Month Filter

```
User changes #monthFilter
  → currentMonthFilter = selected value
  → (NOT saved to localStorage)
  → render() → filters list, balance, chart
```

### 9.4 Budget Set

```
User enters value in #budgetLimit → change event
  → budgetLimit = parsed value or 0
  → saveBudgetLimit() → localStorage
  → renderTotal() → checks if over limit → shows warning + pulse animation
```

### 9.5 Add Custom Category

```
User enters category name → clicks "Tambah"
  → Validate: not empty, not duplicate (case-insensitive)
  → categories.push({name, color: generateColor()})
  → saveCategories() → localStorage
  → renderCategories() → new chip appears
  → renderChart() → chart includes new category
```

### 9.6 Theme Toggle

```
User clicks theme-toggle button
  → isDarkMode = !isDarkMode
  → applyTheme(isDarkMode)
      → document.body.classList.toggle('light-mode', !isDarkMode)
      → themeIcon.textContent = isDarkMode ? "☀️" : "🌙"
  → saveTheme(isDarkMode) → localStorage
```

---

## 10. Responsive Layout Strategy

| Viewport | Layout |
|----------|--------|
| `< 760px` (mobile) | All cards stacked vertically; form fields single-column; transaction list scrollable |
| `≥ 760px` (desktop) | `.grid` switches to `1fr 1fr` two-column (form left, chart right) |

Grid CSS:
```css
.grid { display: grid; gap: 20px; grid-template-columns: 1fr; }
@media (min-width: 760px) { .grid { grid-template-columns: 1fr 1fr; } }
```

---

## 11. Accessibility Decisions

| Element | Approach |
|---------|----------|
| Theme toggle | `aria-label="Toggle tema"` |
| Balance card | Semantic `<section>` with heading structure |
| Form errors | `role="alert"` on `.error` element for screen reader announcements |
| Delete buttons | `aria-label="Hapus {item name}"` dynamically generated |
| Chart canvas | `aria-label="Pie chart pengeluaran per kategori"` |
| Category chips | Radio inputs with visible labels (category name on chip) |

---

## 12. Security Considerations

- **XSS prevention:** All user-supplied strings (item names, category names) are passed through `escapeHtml()` before being injected via `.innerHTML`. Direct DOM property assignment (`textContent`) is used where no HTML markup is needed.
- **Input validation:** Amount and budget inputs are validated as positive floats before being stored. Category selection is validated before submission.
- **localStorage:** Data is JSON-parsed inside a `try/catch` to handle corrupted or tampered storage gracefully. Invalid data returns empty arrays/defaults.

---

## 13. Animations

### rise (card entrance)
```css
@keyframes rise {
  from { opacity: 0; transform: translateY(12px); }
  to { opacity: 1; transform: none; }
}
```
Applied to: `.card`, `.item`

### pulse (over-budget warning)
```css
@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}
```
Applied to: `.balance.over-limit` (1.5s infinite)

### leaving (transaction delete)
```css
.item.leaving {
  opacity: 0;
  transform: translateX(20px);
  transition: all 0.25s;
}
```
Applied temporarily before DOM removal

### bump (balance update)
```css
.balance.bump { transform: scale(1.04); }
```
Applied temporarily (250ms) on balance change

---

## 14. Performance Optimizations

- Chart.js instance reused (`.update()` instead of recreate)
- Event delegation on transaction list (single listener for all delete buttons)
- DocumentFragment not used (direct `.innerHTML` with `.join("")` is faster for small lists)
- CSS transitions GPU-accelerated (transform, opacity)
- Debouncing NOT needed (interactions are discrete button clicks, not rapid input)
