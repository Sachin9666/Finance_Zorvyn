# Finance Dashboard UI (React + Vite)

A single-page finance dashboard that demonstrates layout, charts, simple role-based UI changes, and state management using mock data only. Designed for the Zorvyn frontend assignment.

## Features
- Summary cards: balance, income, expenses, savings rate.
- Time-based visualization: cumulative balance trend with inline SVG + stacked income/expense bars.
- Categorical visualization: conic donut for expense categories with legend.
- Transactions table: search, filter by type, sort (date/amount), empty-state handling.
- Role simulation: Viewer vs Admin. Admin can add or edit transactions; Viewer is read-only.
- Insights: savings rate, highest spending category, month-over-month balance change, busiest weekday.
- Responsive layout with custom styling (Space Grotesk), light gradients, and tactile buttons.

## Architecture (quick map)
- `src/hooks/useFinance.js`: reducer-driven state (role, filters, transactions) + derived selectors (summary, trend, categories, insights).
- `src/utils/format.js`: currency/date helpers.
- Components: `Summary`, `TrendChart`, `DonutChart`, `Insights`, `Filters`, `Transactions`, `Drawer`.
- Styling: `src/App.css` (layout + theming), `src/index.css` (global base).
- Data: `src/data.js` mock seed; in-memory only.

## Getting started
1) Install deps (already done here):
```bash
npm install
```
2) Run the dev server:
```bash
npm run dev
```
3) Open the printed localhost URL.

## Usage
- Toggle the role dropdown (top summary row). In `Viewer`, the Add/Edit controls are disabled; switch to `Admin` to enable them.
- Use the search box or type/sort selects above the table to narrow results.
- Click `+ Add transaction` to open the drawer. In Admin mode you can also edit a row via the `Edit` button.

## Notes
- All data lives in-memory (`src/data.js`); refresh resets to defaults.
- Charts use lightweight SVG/CSS—no external chart libs—to keep the bundle lean.
- The UI is tuned for desktop and tablet; narrow screens collapse filters and table actions for readability.

# Finance_Zorvyn
