---
inclusion: always
---

# Project Specification: Aurum — Expense & Budget Visualizer

## 1. Role & Objective
You are an expert Frontend Web Developer assisting in building **Aurum**, a luxury-themed, mobile-friendly, client-side expense tracking web application. The app helps users track daily expenses with a sophisticated gold-themed UI, view total spending, inspect transaction history, and visualize spending distribution by category with custom categories and monthly summaries.

**CRITICAL:** Strictly adhere to all Technical Constraints and Folder Rules below. Do not introduce external build tools, package managers, or frontend frameworks.

---

## 2. Strict Technical Constraints & Folder Rules

### Technology Stack (`TC-1`)
- **Structure:** Semantic HTML5 (`index.html`).
- **Styling:** Pure CSS3 (Responsive, mobile-first design with custom gold theme).
- **Logic:** Vanilla JavaScript (ES6+). **NO frameworks or libraries** like React, Vue, Angular, Svelte, or jQuery.
- **External Libraries:** Only **Chart.js 4.4.1** via jsDelivr CDN for pie chart visualization.
- **Backend:** None. 100% client-side execution.

### Data Persistence (`TC-2`)
- Use the browser **`localStorage` API** to persist all transactions, custom categories, theme preference, monthly filter, budget limit, and sort preferences.
- Data must survive page reloads without errors.

### Strict Folder & File Structure
You **MUST** follow this exact file organization. **DO NOT** create additional CSS or JS files:
```text
/
├── index.html          # Main application entry point
├── css/
│   └── style.css       # ONLY 1 CSS file allowed inside css/
├── js/
│   └── app.js          # ONLY 1 JavaScript file allowed inside js/
└── .kiro/              # Keep Kiro configuration/steering files intact
```
- **DO NOT** split JavaScript into multiple `.js` files. Keep `js/app.js` clean, modular, and well-commented using organized functions wrapped in IIFE.
- **DO NOT** split CSS into multiple `.css` files. Use CSS variables (`:root` and `body.light-mode`) inside `css/style.css` for theming.

---

## 3. Brand Identity: Aurum

### Visual Design Language
- **Primary palette:** Dark mode default with gold (#d9b26f, #f3dcaa) accents and warm neutrals
- **Typography:** 
  - Display/Headings: Cormorant Garamond (serif, elegant)
  - Body/UI: Manrope (sans-serif, modern)
- **Theme:** Luxury expense ledger aesthetic with ambient gradients, glassmorphism cards, and smooth animations
- **Currency:** Indonesian Rupiah (Rp) formatted with `id-ID` locale

### Key Visual Elements
- Gold gradient brand mark with "A" initial
- Radial ambient background gradients (gold and teal)
- Glass-morphic cards with backdrop-filter blur
- Balance display with large serif numerals and gold gradient text
- Smooth rise-in animations for all cards and list items

---

## 4. Required MVP Features

### A. Total Balance / Spending Display
- Placed prominently in hero card section at top
- Large serif display with gold gradient text effect
- Shows formatted Rupiah total (e.g., `Rp 0`)
- Updates automatically in real time with bump animation
- Shows transaction count below balance

### B. Add Transaction Form
- Input fields required:
  1. **Item Name** (Text input, e.g., `"Kopi pagi"`, max 40 chars)
  2. **Amount** (Number input, e.g., `25000`)
  3. **Category** (Dynamic radio chips rendered from categories array)
- **Validation:**
  - Ensure all fields are filled before submission
  - Ensure Amount is a valid positive number (`> 0`)
  - Provide inline error message in `.error` element
  - Invalid fields get `.invalid` class with red border
- **Behavior:** Upon valid submission, add transaction with timestamp, save to `localStorage`, update all UI components, reset form

### C. Transaction History List
- Scrollable container (max-height 380px with custom scrollbar)
- Each transaction item shows:
  - **Category dot icon** (first letter with category color)
  - **Item Name** (truncated with ellipsis if too long)
  - **Category** name (small muted text)
  - **Formatted Amount** (Rp with id-ID formatting)
  - **Delete Button** (× icon, hover danger state)
- Delete triggers leaving animation, removes from state and localStorage, updates all UI
- Empty state: "Belum ada transaksi. Mulai catat pengeluaran pertamamu."

### D. Visual Chart (Spending by Category)
- **Pie Chart** using Chart.js 4.4.1
- Shows spending distribution grouped by category (including custom categories)
- Legend rendered separately below chart with custom HTML (category name, color dot, amount)
- Chart colors match category colors from state
- Automatically re-renders when transactions change
- Empty state: "Belum ada data untuk divisualisasikan."
- Tooltips show formatted Rupiah amounts

---

## 5. Mandatory Optional Features (All 5 Implemented)

Unlike the original spec that required choosing 3 out of 5, Aurum implements **ALL 5 optional features**:

### 1. Custom Categories
- Users can add custom categories via inline input + "Tambah" button below category chips
- Custom categories receive auto-generated HSL colors with random hue/saturation/lightness
- Duplicate category names (case-insensitive) are rejected with error message
- Custom categories persist in `localStorage` under key `aurum.categories`
- Category chips are dynamically rendered from categories array
- Chart and legend update automatically when new category is added

### 2. Monthly Summary / Filter
- Month dropdown at top of balance hero card
- Options: "Semua Waktu" (all time) + individual months extracted from transaction timestamps
- Month labels in Indonesian: "Nov 2026", "Okt 2026", etc.
- Selecting a month filters:
  - Transaction list (only shows txs from that month)
  - Total balance (sum of filtered txs)
  - Chart data (only categories with spending in that month)
- Filter state does NOT persist (resets to "Semua Waktu" on reload)
- Backward compatibility: old transactions without timestamp get random timestamp in last 30 days on load

### 3. Sort Transactions
- Sort dropdown in Transactions card header with label "URUTKAN"
- Options:
  - Terbaru (newest first, default)
  - Terlama (oldest first)
  - Jumlah Tertinggi (amount high to low)
  - Jumlah Terendah (amount low to high)
  - Kategori A-Z (category alphabetical)
- Changing sort re-renders transaction list immediately
- Sort state does NOT persist (always defaults to "newest" on reload)

### 4. Budget Limit & Spending Highlights
- Budget limit input at bottom of balance hero card (optional, number input)
- When set:
  - If total > limit: warning text appears showing excess amount ("Melebihi budget Rp X")
  - Balance amount gets `.over-limit` class → red color + pulse animation
- Individual transactions:
  - Any tx with amount ≥ 100,000 gets `.expensive` class → red border + danger background tint
- Budget limit persists in `localStorage` under key `aurum.budgetLimit`

### 5. Dark/Light Mode Toggle
- Toggle button in header with sun/moon emoji icon (☀️ in dark mode, 🌙 in light mode)
- Clicking toggles `body.light-mode` class
- Light mode overrides CSS variables:
  - Background becomes cream/beige (#faf8f5)
  - Text becomes dark brown (#2a2420)
  - Cards use lighter semi-transparent whites
  - All gold colors darken for better contrast
- Theme preference persists in `localStorage` under key `aurum.theme` ("dark" or "light")
- Default: dark mode

---

## 6. Data Model

### Transaction Object
```js
{
  id: string,         // e.g. "lmno1234" (Date.now().toString(36))
  name: string,       // user-entered item name, max 40 chars
  amount: number,     // positive float, Rupiah
  category: string,   // e.g. "Food", "Transport", "Fun", or custom
  timestamp: number   // Date.now() milliseconds
}
```

### Category Object
```js
{
  name: string,   // e.g. "Food"
  color: string   // e.g. "#d9b26f" or "hsl(45, 60%, 65%)"
}
```

### localStorage Keys
| Key | Type | Purpose |
|-----|------|---------|
| `aurum.transactions` | JSON string | Array of Transaction objects |
| `aurum.categories` | JSON string | Array of Category objects |
| `aurum.theme` | string | `"dark"` or `"light"` |
| `aurum.budgetLimit` | string | Stringified float (`"0"` = no limit) |

---

## 7. UI Layout & Responsive Design

### Desktop Layout (≥ 760px)
```
<header> Brand + Theme Toggle
<main>
  <section.card--hero> Balance + Month Filter + Budget Limit
  <div.grid> (2 columns)
    <section.card> Add Transaction Form
    <section.card> Chart + Legend
  <section.card> Transactions List (full-width, with Sort dropdown)
<footer> Attribution
```

### Mobile Layout (< 760px)
- All cards stack vertically in single column
- Form fields remain full-width
- Chart remains centered
- Transaction list scrollable with custom thin scrollbar

### Responsive Breakpoints
- **759px:** Grid switches from 2-column to stacked
- **400px:** Further spacing/padding adjustments

---

## 8. Accessibility & Security

### Accessibility
- All interactive elements have proper `aria-label` attributes
- Delete buttons: `aria-label="Hapus {item name}"`
- Error messages use `role="alert"` for screen reader announcements
- Theme toggle: `aria-label="Toggle tema"`
- Form inputs have visible labels (small uppercase above input)

### Security
- **XSS prevention:** All user-supplied strings (item names, category names) are passed through `escapeHtml()` before `.innerHTML` injection
- **Input validation:** Amount and budget inputs validated as positive floats before storage
- **localStorage:** Data is JSON-parsed inside `try/catch` to handle corrupted or tampered storage gracefully

---

## 9. Browser Compatibility
Must render properly on:
- Chrome/Edge (Chromium)
- Firefox
- Safari (desktop and iOS)

Minimum viewport width supported: 320px (iPhone SE)

---

## 10. Execution Workflow for AI Agent

When asked to build or modify this project, follow this order:
1. **Verify Structure:** Confirm `index.html`, `css/style.css`, and `js/app.js` exist and respect single-file rules
2. **HTML:** Build semantic markup with Chart.js CDN, Google Fonts (Cormorant Garamond + Manrope)
3. **CSS:** Implement Aurum design system with `:root` variables, dark/light mode overrides, responsive breakpoints
4. **Core JS:** Implement state management, localStorage sync, form validation, DOM rendering, Chart.js integration in IIFE wrapper
5. **All 5 Features:** Ensure custom categories, monthly filter, sort, budget limit, and dark/light mode are fully integrated
6. **Mobile Responsive:** Test and fix any horizontal overflow issues on mobile viewports
7. **Verification:** Double-check no extra files, no frameworks, all features work, data persists across reloads
