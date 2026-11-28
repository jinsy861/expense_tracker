# Expense Tracker — Roadmap

A simple income + expense app for daily use, built to learn frontend.
Follows the Herbally structure rules (domain folders, React Query for server data,
Zustand for UI only, transformers as the only snake_case ↔ camelCase place, files ≤ 200 lines).

## Progress

- [x] Phase 0 — Setup
- [x] Phase 1 — Foundation (tokens, loading overlay, providers)
- [ ] Phase 2 — Category data
- [ ] Phase 3 — Transaction data
- [ ] Phase 4 — App shell
- [ ] Phase 5 — Add / edit popup
- [ ] Phase 6 — Transactions screen (home)
- [ ] Phase 7 — Deploy and use it every day
- [ ] Phase 8 — Categories screen
- [ ] Phase 9 — Budgets
- [ ] Phase 10 — Analytics
- [ ] Phase 11 — Polish and tests
- [ ] Phase 12 — Real backend and login

---

## What the app does

| Bottom-bar icon | Screen | What it shows |
|---|---|---|
| Wallet | **Transactions** (home) | This month's income, expenses, balance, and every entry grouped by day |
| Pie | **Budgets** | A monthly limit per category, progress bars, a summary ring |
| Chart | **Analytics** | Income vs expense cards, a 6-month line chart, a donut chart by category |
| Grid | **Categories** | Expenses / Income tabs with coloured icons; add, edit, delete |
| + (middle) | **Add** | A popup to add income or an expense |

**Left out on purpose:** multiple wallets, repeating payments, other currencies, sharing.

## Data shapes

Frontend (camelCase):

```ts
Category    { id, name, type: "expense" | "income", icon, color }
Transaction { id, type, amount, categoryId, date, note }
Budget      { id, categoryId, month: "2026-11", limit }
```

`mock-db.ts` saves them in snake_case (`category_id`, `txn_date`, `created_at`),
so the transformers do real work.

## Folder plan

```
src/
  app/(dashboard)/
    layout.tsx  config.ts                          ← header, bottom bar, nav items
    transactions/ budgets/ analytics/ categories/  ← one page.tsx each
  components/
    layout/      app-header, bottom-nav
    ui/          button, input, sheet, tabs, progress-bar, progress-ring, month-switcher, empty-state
    transaction/ category/ budget/ analytics/
  lib/
    category/ transaction/ budget/   ← types, mock-db, transformers, api, hooks, store, index
    analytics/                       ← maths only: totals, group by month / by category
```

---

## Phases

After each phase: commit, then get it reviewed.

### Phase 2 — Category data (`lib/category/`)
- **Build:** types + Zod schema, `mock-db.ts` with starting categories
  (Food & Drink, Shopping, Transport, Health, Bills, Home / Salary, Freelance, Gift),
  transformers, api, hooks (`useCategories(type)` + create, update, delete).
- **Learn:** TypeScript types, async/await, React Query, localStorage.
- **Done when:** a test page shows the starting categories and can add a new one.

### Phase 3 — Transaction data (`lib/transaction/`)
- **Build:** the same chain as Phase 2. `useTransactions({ month, type, categoryId })`
  and `useMonthSummary(month)` → income, expense, balance.
- **Learn:** reusing a pattern, query keys, refreshing the cache after a change.
- **Done when:** a test page adds income and an expense, and the totals change.

### Phase 4 — App shell
- **Build:** phone-width layout (`max-w-md`, centred), blue header, bottom bar with
  4 icons + a raised **+** in the middle (items from `config.ts`), active icon via
  `usePathname`. Rename the empty `expenses` folder to `transactions`; `/` redirects there.
  Change `--primary` to blue and add a `--success` green for income.
- **Learn:** layouts, route groups, `Link`, `fixed` positioning, flexbox.
- **Done when:** you can tap between the 4 empty pages.

### Phase 5 — Add / edit popup
- **Build:** a bottom sheet opened by **+** (Zustand store). Fields: Expense/Income switch,
  amount, category grid with icons (filtered by type), date, note. The same form edits,
  with a Delete button.
- **Learn:** React Hook Form + Zod, modals (Escape key, focus, clicking outside).
- **Done when:** add, edit, delete all work; wrong input shows error messages.

### Phase 6 — Transactions screen (home)
- **Build:** month switcher (`< November 2026 >`), balance card, list grouped by
  "Today" / "Yesterday" / "26 Nov", tap a row to edit, search box,
  empty message, loading skeleton.
- **Learn:** lists and keys, grouping with `reduce`, dates, `useMemo`.
- **Done when:** the right month shows and the totals match the rows.

### Phase 7 — Deploy and use it every day
- **Build:** push to GitHub (jinsy861), deploy free on Vercel, open on your phone,
  "Add to Home Screen".
- **Learn:** build vs dev, deployment.
- **Note:** until Phase 12 the data lives in that phone's browser only — use one device.

### Phase 8 — Categories screen
- **Build:** Expenses / Income tabs, coloured icon tiles, add/edit sheet with an icon
  picker and a colour picker. Block deleting a category that has transactions
  (toast says why).
- **Learn:** reusable components, props, turning a saved name into an icon component.

### Phase 9 — Budgets (`lib/budget/` + screen)
- **Build:** monthly limit per category; SVG ring ("₹1,430 from ₹2,000"); one progress
  bar per category — "remaining" in green, "over by" in red.
- **Learn:** using two queries together, percentage maths, SVG circles
  (`stroke-dasharray`), conditional classes with `cn`.

### Phase 10 — Analytics
- **Build:** install `recharts`. Month switcher, income/expense cards with counts,
  line chart for the last 6 months, donut chart by category with an Income/Expenses switch.
- **Learn:** shaping data for charts (plain functions in `lib/analytics/`),
  using an outside library, responsive charts.

### Phase 11 — Polish and tests
- **Build:** dark mode toggle, error states, screen-reader labels, keyboard use,
  laptop layout, app icon + install manifest.
  Tests: Vitest for maths and transformers, React Testing Library for the form.
- **Learn:** accessibility, responsive design, testing.

### Phase 12 — Real backend and login
- **Build:** FastAPI + Postgres, `api-client.ts`, replace each `mockDb.x()` in `api.ts`
  (nothing else changes), login, `proxy.ts` to protect pages.
- **Learn:** HTTP / REST, fetch, CORS, environment variables, login cookies.
- **Done when:** phone and laptop show the same data.

---

## Using ChatGPT without losing the learning

- Ask it to **explain**, not write: "Explain `invalidateQueries` with a tiny example" —
  then write your own version.
- **Type** the code yourself; never paste it.
- For an error, paste the error + the file and ask **why** first, then the fix.
- After each phase, ask for a review against the rules: transformers are the only
  snake_case ↔ camelCase place, no server data in Zustand, files ≤ 200 lines.
- Keep `LEARNINGS.md`: 3–5 lines per phase in your own words.

## What this covers for frontend

By Phase 12: TypeScript, React (state, forms, lists), Next.js routing, Tailwind,
React Query, Zustand, validation, charts, SVG, accessibility, testing, login, deployment.

**Learn next** (this project won't teach them well):
- Plain JavaScript with the DOM (no React)
- CSS Grid in depth
- Next.js Server Components and server-side data fetching
- Performance tuning
