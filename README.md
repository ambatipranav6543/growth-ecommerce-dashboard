# Growth Ecommerce Store Global – Sales Overview Dashboard

A responsive single-page React sales overview dashboard built for internal ecommerce administrators of Growth Commerce. It presents the November 2026 reporting summary and all 48 sales transactions in INR (`₹`) using a 12-column CSS Grid layout with zero external UI component libraries.

## Features

- **Brand & Overview Navigation:** Displays the supplied `growth-mark.svg` icon with the live `Growth` wordmark (`Commerce / Admin`), active `Overview` item, and `Sales workspace` label.
- **Static Sales Summary Cards:** Renders four KPI cards (`Net sales`, `Transactions`, `Paid orders`, `Pending orders`) directly from `src/metrics.json` without recalculation.
- **Complete Transaction Log:** Displays all 48 records from `src/transactions.json` in latest-first order across six columns (`ID`, `Date`, `Product`, `Qty`, `Amount`, `Status`), formatted with `en-IN` INR currency (`₹1,797`) and readable UTC-safe dates (`30 Nov 2026`).
- **Subtle Status Badges:** Visually differentiates `Paid`, `Pending`, and `Refunded` transactions while preserving the original status strings.
- **Accessible & Keyboard-Friendly:** Uses semantic landmarks (`<aside>`, `<nav>`, `<main>`, `<header>`, `<table>`, `<th scope="col">`), `useId` region labeling, `useState` mobile navigation disclosure (`aria-expanded`, `aria-controls`), a keyboard-focusable table scroll region (`tabIndex={0}`), and high-contrast `:focus-visible` outlines.

## Technologies Used

- **React:** `18.3.1` (`react`, `react-dom`)
- **Build Tool / Dev Server:** Vite `5.4.21`
- **Styling:** Plain CSS3 with CSS Custom Properties, CSS Grid, Flexbox, and media queries (no Bootstrap, MUI, or external styling libraries)

## Project Folder Structure

```text
react_starter/
├── .gitignore
├── COMPLETION_NOTE.txt
├── README.md
├── index.html
├── package.json
├── package-lock.json
├── public/
│   └── growth-mark.svg
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── metrics.json
    ├── styles.css
    ├── transactions.json
    └── components/
        ├── DashboardLayout.jsx
        ├── MetricCard.jsx
        └── TransactionTable.jsx
```

## Installation & Run Commands

### Prerequisites

- Node.js 22 (verified with Node `v24.13.0` and npm `11.6.2`)

### Steps

1. Open a terminal inside `INPUT_FILES/react_starter`.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
4. Open the local development URL printed by Vite in your browser:
   - Local URL: `http://localhost:5173/`
5. Create a production build:
   ```bash
   npm run build
   ```
6. Optionally preview the production build locally:
   ```bash
   npm run preview
   ```

## Component Structure

- **`DashboardLayout` (`src/components/DashboardLayout.jsx`):** Provides the responsive shell with the forest-green (`#123B30`) sidebar/top bar, brand mark (`public/growth-mark.svg`), `Growth` live wordmark, mobile navigation disclosure (`useState` + `useId`), page header (`Sales overview` / `November 2026 / All transactions`), and the 12-column `<main>` content grid.
- **`MetricCard` (`src/components/MetricCard.jsx`):** Reusable summary card accepting `label` and `value` props with semantic `<article>` markup and `.metric-card` grid sizing.
- **`TransactionTable` (`src/components/TransactionTable.jsx`):** Receives all 48 transactions, formats dates and INR amounts (`Intl.NumberFormat('en-IN')`), maps status pills (`Paid`, `Pending`, `Refunded`), associates the heading with the scroll region via `useId` and `aria-labelledby`, and contains table scrolling within `.table-scroll-container` (`tabIndex={0}`).
- **`App` (`src/App.jsx`):** Imports `src/metrics.json` and `src/transactions.json` directly and composes `DashboardLayout`, four `MetricCard` instances, and `TransactionTable`.

## Responsive Viewport Support

- **Desktop (`1200px` and above, verified target `1440px`):** `220px` left sidebar, `32px` content padding, 12-column grid with `20px` gaps, four metric cards in one row (`span 3`), and a full-width 12-column transaction table card.
- **Tablet (`768px–1199px`, target `768px`):** Navigation adapts into a compact top bar, `24px` content padding, metric cards wrap into a 2×2 grid (`span 6`), and the table remains scrollable within its container with no page overflow.
- **Mobile (`390px` and below, target `390px`):** Compact top bar with an accessible `Menu` / `Close` navigation toggle, `16px` padding, `12px` grid gaps, 2×2 metric cards (`span 6`), and horizontal/vertical scrolling confined to `.table-scroll-container` (`overflow: auto; min-width: 0;`).
- **Narrow Mobile (`359px` and below, target `320px`):** Metric cards stack cleanly in a single column (`span 12`) with zero page-level horizontal overflow (`overflow-x: clip` on `html, body`).

## Supplied JSON Data

- **`src/metrics.json`:** Four static summary objects (`{ label, value }`):
  - `Net sales`: `₹55,073` (static precomputed total of paid orders)
  - `Transactions`: `48`
  - `Paid orders`: `29`
  - `Pending orders`: `10`
- **`src/transactions.json`:** 48 mock sales records ordered latest-first (`GT-26001` on `2026-11-30` to `GT-26048` on `2026-11-07`), each containing `id`, `date` (ISO `YYYY-MM-DD`), `product`, `quantity` (integer), `amount` (INR integer), and `status` (`Paid`, `Pending`, or `Refunded`). Data is displayed without modification or client-side recalculation.

## Verification Results

- **Production Build (`npm run build`):** Exited with code `0` (`vite v5.4.21`, `31` modules transformed, zero build errors).
- **Live Browser Responsive Verification (`http://localhost:5173/` via Chrome CDP):**
  - Desktop (`1440 × 900`) – Passed (`220px` sidebar, 4 cards in 1 row, no horizontal page overflow).
  - Tablet (`768 × 1024`) – Passed (compact top bar, 2×2 metric cards, no horizontal page overflow).
  - Mobile (`390 × 844`) – Passed (2×2 metric cards, no horizontal page overflow).
  - Narrow mobile (`320 × 700`) – Passed (single-column stacked metric cards, no horizontal page overflow).
  - Mobile navigation (`Menu` / `Close` toggle) tested successfully (`aria-expanded` toggles `"false"` / `"true"`).
  - Transaction table scrolling tested successfully inside `.table-scroll-container` with all 6 columns and all 48 records accessible.
  - Keyboard `Tab` navigation and `:focus-visible` indicators verified.
  - No JavaScript runtime errors in the browser console.
- **Captured Responsive Evidence Files (for submission):**
  - `screenshots/desktop_1440.png`
  - `screenshots/tablet_768.png`
  - `screenshots/mobile_390.png`
