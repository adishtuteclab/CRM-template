# Customer Management Module

[![MIT License](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![TypeScript](https://img.shields.io/badge/TypeScript-6.0-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38B2AC?logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)

> **Open SaaS Modules #001** — A production-ready, copy-paste **Customer Management (CRM) frontend module** for SaaS products. No backend required.

Drop it into your app, connect your API, and ship a premium CRM experience in hours — not weeks.

---

## Why we open-sourced this

Every SaaS product needs customer management: dashboards, tables, detail views, activity logs, tags, and forms. Teams rebuild the same UI over and over.

This module gives you a **polished, reusable foundation** — so you can focus on your product, not reinventing CRM screens.

**Free. MIT licensed. Built for developers.**

---

## Preview

| Dashboard | Customer Table | Detail Drawer |
|-----------|----------------|---------------|
| ![Dashboard](./docs/screenshots/dashboard.png) | ![Table](./docs/screenshots/customer-table.png) | ![Drawer](./docs/screenshots/customer-drawer.png) |

> Run `npm run dev` to see the live demo. Screenshot placeholders above — replace with your own before publishing.

---

## Features

| Module | What's included |
|--------|-----------------|
| **Dashboard** | Total / Active / New customers, Revenue, Conversion rate · Count-up animations · Skeletons · Empty state |
| **Customer Table** | Search, sort, filter, pagination · Bulk select · Sticky header · Row actions |
| **Customer Drawer** | Contact info, company, address, notes, tags, revenue, last purchase |
| **Edit Customer** | Full edit modal with Zod validation |
| **Activity Timeline** | Calls, meetings, emails, notes, tasks · Log new activities |
| **Tags** | VIP, Lead, Customer, Prospect, Inactive · Colored badges |
| **Quick Actions** | View, Edit, Duplicate, Archive, Delete |
| **Add Customer** | Validated modal (React Hook Form + Zod) |
| **States** | Loading, empty, error, no-results · Toast notifications |
| **Dark Mode** | Light & dark themes · Persisted preference |
| **Responsive** | Desktop, tablet, mobile |

---

## Tech Stack

React · TypeScript · Vite · Tailwind CSS v4 · shadcn/ui-style components · Zustand · React Hook Form · Zod · Lucide Icons · Framer Motion · Sonner

---

## Quick Start

```bash
git clone https://github.com/adishtuteclab/CRM-template.git
cd CRM-template
npm install
npm run dev
```

Open **http://localhost:5173**

---

## Use in your SaaS app

### Option A — Run as standalone demo

Clone and run. Great for evaluation and customization.

### Option B — Copy the module

1. Copy these folders into your project:

```
src/components/   (customers, dashboard, tables, timeline, ui, layout)
src/hooks/
src/lib/
src/types/
src/utils/
src/data/         (replace with your API)
src/config/
src/index.css     (theme variables)
```

2. Install dependencies:

```bash
npm install zustand react-hook-form @hookform/resolvers zod lucide-react framer-motion clsx tailwind-merge class-variance-authority sonner @radix-ui/react-dialog @radix-ui/react-dropdown-menu @radix-ui/react-select @radix-ui/react-checkbox @radix-ui/react-label @radix-ui/react-slot @radix-ui/react-separator @radix-ui/react-scroll-area
```

3. Import what you need:

```tsx
import { CustomersPage } from '@/pages/CustomersPage'

// or pick individual pieces
import { CustomerTable, DashboardStats, useCustomerStore } from '@/module'
```

4. Wire your API in `src/hooks/useCustomerStore.ts` — replace mock data calls with your backend.

---

## Project Structure

```
customer-management-module/
├── .github/              # Issue templates, PR template, CI workflow
├── docs/screenshots/     # README screenshots
├── public/
├── src/
│   ├── components/
│   │   ├── customers/    # Drawer, modals, tags, actions
│   │   ├── dashboard/    # Stat cards
│   │   ├── layout/       # Open-source footer
│   │   ├── tables/       # Customer table
│   │   ├── timeline/     # Activity timeline
│   │   └── ui/           # shadcn-style primitives
│   ├── config/           # Site metadata (update GitHub URL here)
│   ├── data/             # Mock customers & activities
│   ├── hooks/            # Zustand store, useCountUp
│   ├── lib/              # Utils, Zod schemas
│   ├── pages/            # CustomersPage
│   ├── types/
│   ├── utils/
│   ├── module.ts         # Public exports
│   └── index.css         # Theme tokens
├── CHANGELOG.md
├── CODE_OF_CONDUCT.md
├── CONTRIBUTING.md
├── LICENSE
├── README.md
└── SECURITY.md
```

---

## Configuration

Update your GitHub URL before publishing:

```ts
// src/config/site.ts
export const siteConfig = {
  githubRepo: 'https://github.com/adishtuteclab/CRM-template',
  // ...
}
```

---

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server |
| `npm run build` | Type-check + production build |
| `npm run preview` | Preview production build |

---

## Customization

| What | Where |
|------|-------|
| Mock data → API | `src/hooks/useCustomerStore.ts` |
| Customer records | `src/data/mock-customers.ts` |
| Activities | `src/data/mock-activities.ts` |
| Theme colors | `src/index.css` |
| Tags & statuses | `src/types/customer.ts` |
| Currency / locale | `src/utils/formatters.ts` |

---

## Roadmap

- [ ] Export to CSV
- [ ] Column visibility toggles
- [ ] Inline table editing
- [ ] Kanban pipeline view
- [ ] i18n / localization
- [ ] Storybook docs
- [ ] Backend adapters (Supabase, REST)

See [CHANGELOG.md](CHANGELOG.md) for release history.

---

## Contributing

Contributions welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md) and [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

1. Fork the repo
2. Create a feature branch
3. Make your changes
4. Run `npm run build`
5. Open a pull request

---

## Star the repo

If this module saves you time, **star the repo** on GitHub — it helps other developers discover it.

---

## License

[MIT](LICENSE) © 2026 Open SaaS Modules

Free to use, modify, and distribute in personal and commercial projects.

---

## Credits

Part of the **Open SaaS Modules** series.

- UI patterns inspired by [shadcn/ui](https://ui.shadcn.com/)
- Icons by [Lucide](https://lucide.dev/)
- Animations by [Framer Motion](https://www.framer.com/motion/)
