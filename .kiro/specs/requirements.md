# Requirements — Aurum: Expense & Budget Visualizer

## Overview

A luxury-themed, mobile-first, client-side web application that lets users record daily expenses in Indonesian Rupiah, monitor their total spending and optional budget limits, review transaction history with sorting and filtering, visualize spending distribution by category (including custom categories), and switch between elegant dark and light themes — all without a backend or build tools.

---

## Functional Requirements

### FR-1 · Total Balance Display

| ID | Requirement |
|----|-------------|
| FR-1.1 | The app SHALL display a **TOTAL BALANCE** hero card prominently at the top of the page with gold gradient background. |
| FR-1.2 | The balance SHALL reflect the sum of all recorded transactions formatted as Indonesian Rupiah currency (e.g., `Rp 0`). |
| FR-1.3 | The balance SHALL update in real time with a "bump" scale animation whenever a transaction is added or deleted — no page reload required. |
| FR-1.4 | The card SHALL display transaction count below the balance (e.g., "5 transaksi tercatat"). |

---

### FR-2 · Add Transaction Form

| ID | Requirement |
|----|-------------|
| FR-2.1 | The form SHALL include an **Item Name** text input (free text, max 40 chars, e.g., "Kopi pagi"). |
| FR-2.2 | The form SHALL include an **Amount** numeric input accepting positive integers/decimals (e.g., `25000`). |
| FR-2.3 | The form SHALL include a **Category** radio chip group dynamically rendered from the categories array (default: Food, Transport, Fun). |
| FR-2.4 | Submission SHALL be blocked if any field is empty or if Amount is `≤ 0`. |
| FR-2.5 | Inline error messages SHALL appear in the `.error` element below the form with red text. |
| FR-2.6 | Invalid fields SHALL receive the `.invalid` class (red border). |
| FR-2.7 | On successful submission the form SHALL reset, the transaction list and balance SHALL update immediately, and the pie chart SHALL re-render. |
| FR-2.8 | Each new transaction SHALL receive a unique ID (generated via `Date.now().toString(36)`) and a timestamp (via `Date.now()`). |

---

### FR-3 · Transaction History List

| ID | Requirement |
|----|-------------|
| FR-3.1 | All transactions SHALL be displayed in a scrollable list (max-height 380px, custom gold-tinted scrollbar) labeled **Riwayat Transaksi**. |
| FR-3.2 | Each item SHALL show: Category dot icon (first letter, colored background), Item Name (truncated with ellipsis), Category name (muted small text), formatted Amount (Rp), and Date. |
| FR-3.3 | Each item SHALL have a **Delete** button (× character). Clicking it triggers a "leaving" slide-out animation, removes the transaction from state and `localStorage`, and triggers an immediate UI + chart update. |
| FR-3.4 | When no transactions exist, an empty-state placeholder SHALL be displayed: "Belum ada transaksi. Mulai catat pengeluaran pertamamu." |
| FR-3.5 | Transactions with amount ≥ Rp 100,000 SHALL receive the `.expensive` class (red border, danger background tint, bold red amount). |

---

### FR-4 · Spending by Category Pie Chart

| ID | Requirement |
|----|-------------|
| FR-4.1 | A **Pie Chart** (Chart.js 4.4.1) SHALL visualize spending grouped by category. |
| FR-4.2 | A custom HTML legend SHALL be rendered below the chart showing each category with a colored dot, name, and formatted amount. |
| FR-4.3 | Tooltips SHALL display the formatted Rupiah amount on hover. |
| FR-4.4 | The chart SHALL re-render automatically whenever transactions are added, deleted, or the month filter changes. |
| FR-4.5 | When no transactions exist, an empty-state placeholder SHALL be shown: "Belum ada data untuk divisualisasikan." |
| FR-4.6 | Chart background and border colors SHALL match the current theme (dark `#0b0a09`, light transparent). |

---

### FR-5 · Data Persistence

| ID | Requirement |
|----|-------------|
| FR-5.1 | All transaction data SHALL be persisted in `localStorage` under key `aurum.transactions` and survive page reloads without errors. |
| FR-5.2 | Custom categories SHALL be persisted in `localStorage` under key `aurum.categories`. |
| FR-5.3 | User theme preference (dark/light) SHALL be persisted in `localStorage` under key `aurum.theme`. |
| FR-5.4 | Budget limit SHALL be persisted in `localStorage` under key `aurum.budgetLimit`. |
| FR-5.5 | Old transactions without a `timestamp` field SHALL be auto-migrated on load with a random timestamp within the last 30 days. |

---

### FR-6 · Custom Categories

| ID | Requirement |
|----|-------------|
| FR-6.1 | Users SHALL be able to add custom categories via an inline input field and "Tambah" button below the category chip group. |
| FR-6.2 | Custom categories SHALL appear as new radio chips immediately after being added. |
| FR-6.3 | Duplicate category names (case-insensitive) SHALL be rejected with an error message: "Kategori sudah ada." |
| FR-6.4 | Custom categories SHALL receive distinct, auto-generated HSL colors via `generateColor()` (random hue, 35-60% saturation, 60-75% lightness). |
| FR-6.5 | Custom categories SHALL persist across page reloads via `localStorage`. |
| FR-6.6 | The pie chart and legend SHALL automatically include custom categories. |

---

### FR-7 · Monthly Summary / Filter

| ID | Requirement |
|----|-------------|
| FR-7.1 | A **Month Filter** dropdown SHALL appear at the top of the balance hero card with label "PERIODE". |
| FR-7.2 | The dropdown SHALL be populated from unique month values extracted from transaction timestamps, plus an "Semua Waktu" (all time) option. |
| FR-7.3 | Month options SHALL be displayed in Indonesian format (e.g., "Nov 2026", "Okt 2026") and sorted newest-first. |
| FR-7.4 | Selecting a month SHALL filter the transaction list, balance total, transaction count, and pie chart to show only transactions from that month. |
| FR-7.5 | Selecting "Semua Waktu" SHALL show aggregate data across all transactions. |
| FR-7.6 | The month filter state SHALL NOT persist (resets to "Semua Waktu" on page reload). |

---

### FR-8 · Sort Transactions

| ID | Requirement |
|----|-------------|
| FR-8.1 | A **Sort** dropdown SHALL appear in the Transactions card header with label "URUTKAN". |
| FR-8.2 | Available sort options SHALL be: Terbaru (newest first, default), Terlama (oldest first), Jumlah Tertinggi (amount high→low), Jumlah Terendah (amount low→high), Kategori A-Z (alphabetical by category). |
| FR-8.3 | Changing the sort order SHALL re-render the transaction list immediately without altering stored data or persisting the sort preference. |

---

### FR-9 · Budget Limit & Highlights

| ID | Requirement |
|----|-------------|
| FR-9.1 | Users SHALL be able to set a budget limit via a number input in the balance hero card labeled "Budget Limit". |
| FR-9.2 | When the total spending exceeds the budget limit, a warning message SHALL appear below the limit input showing the excess amount: "Melebihi budget Rp X". |
| FR-9.3 | The balance amount SHALL receive the `.over-limit` class when over budget, triggering a red color and infinite pulse animation (opacity 1 → 0.7 → 1 over 1.5s). |
| FR-9.4 | Individual transactions with amount ≥ Rp 100,000 SHALL be highlighted with the `.expensive` class (red border, danger background, bold red amount text). |
| FR-9.5 | The budget limit SHALL persist in `localStorage` and restore on page load. |
| FR-9.6 | Setting the budget limit to 0 or empty SHALL clear the budget and hide the warning. |

---

### FR-10 · Dark/Light Mode Toggle

| ID | Requirement |
|----|-------------|
| FR-10.1 | A circular toggle button in the header SHALL switch between dark and light themes. |
| FR-10.2 | The button SHALL display ☀️ emoji in dark mode and 🌙 emoji in light mode. |
| FR-10.3 | The theme SHALL be applied via toggling `body.light-mode` class and driven by CSS custom properties. |
| FR-10.4 | Light mode SHALL override background, surface, text, muted, gold, and line colors to provide high contrast on a cream background. |
| FR-10.5 | The Chart.js chart border color SHALL remain dark (`#0b0a09`) in dark mode and transparent in light mode. |
| FR-10.6 | Theme preference SHALL persist in `localStorage` and restore on page load. |
| FR-10.7 | Default theme SHALL be dark mode. |

---

## Non-Functional Requirements

| ID | Requirement |
|----|-------------|
| NFR-1 | **Performance:** All UI interactions (add, delete, sort, filter) SHALL complete with zero perceptible lag on modern mobile devices. |
| NFR-2 | **Accessibility:** All interactive elements SHALL have proper ARIA labels; dynamic regions (error messages) SHALL use `role="alert"` for screen reader announcements. |
| NFR-3 | **Responsiveness:** Layout SHALL be mobile-first. The two-column form/chart grid SHALL stack on mobile (< 760px) and display side-by-side on desktop (≥ 760px). |
| NFR-4 | **Browser Compatibility:** App SHALL render correctly on Chrome, Firefox, Edge, and Safari (desktop and mobile). Minimum supported viewport: 320px (iPhone SE). |
| NFR-5 | **No Build Tools:** Zero configuration, build steps, or package managers. The app SHALL run by opening `index.html` directly in a browser. |
| NFR-6 | **Security:** All user-supplied strings rendered to DOM SHALL be HTML-escaped via `escapeHtml()` to prevent XSS. |
| NFR-7 | **Visual Polish:** All cards and list items SHALL animate in with a "rise" animation (translateY + opacity). The balance SHALL "bump" (scale 1.04) on update. Deleted items SHALL slide out with a "leaving" animation. |

---

## Technical Constraints

| Constraint | Rule |
|------------|------|
| TC-1 | Vanilla JS (ES6+) only — no frameworks or libraries except Chart.js 4.4.1 via CDN. |
| TC-2 | Single files: exactly one `css/style.css` and one `js/app.js`. Code wrapped in IIFE. |
| TC-3 | Data persistence via browser `localStorage` only — no server, database, or cookies. |
| TC-4 | Chart.js loaded via CDN (`https://cdn.jsdelivr.net/npm/chart.js@4.4.1/dist/chart.umd.min.js`). |
| TC-5 | Google Fonts loaded via CDN: Cormorant Garamond (serif) and Manrope (sans-serif). |
| TC-6 | Currency formatted with `id-ID` locale via `toLocaleString()`. |
| TC-7 | All text content in Bahasa Indonesia. |
