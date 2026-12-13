# Raditail Admin

An example admin dashboard built with [**raditail**](https://www.npmjs.com/package/raditail) — an
accessible React component library on Radix UI and Tailwind CSS. Every interactive surface here is a
Raditail component, and the whole panel is rebrandable at runtime from the Theming page.

> **Live demo:** https://raditail-starter.arifcodes.com &nbsp;·&nbsp; **Library:** https://github.com/arif-js/raditail

![Dashboard](docs/screenshots/dashboard-light.jpg)

| Theming | Component gallery | Auth |
| --- | --- | --- |
| ![Dark mode and brand palette](docs/screenshots/dashboard-dark.jpg) | ![Component gallery](docs/screenshots/gallery.jpg) | ![Sign in](docs/screenshots/login.jpg) |

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # tsc -b && vite build  -> dist/
npm run lint     # oxlint
```

**Stack:** React 19 · raditail 0.2.1 · Tailwind CSS 3.4 · Vite 8 · TypeScript 6 · lucide-react

## What's in it

Ten routes, all client-side:

| Route | Demonstrates |
| --- | --- |
| `#/dashboard` | Stat cards, SVG area chart, donut, activity feed with hover cards, checkbox tasks, toasts, scheduled-report dialog |
| `#/customers` | Filterable table, hover-card previews, row dropdowns, right-click context menus, invite dialog with radios/checkboxes, detail sheet, alert dialog |
| `#/orders` | Status tabs, invoice ledger, refund dialog with a slider, void confirmation, payout popover |
| `#/integrations` | Switches, collapsible advanced settings, delivery log, accordion FAQ, docs popover |
| `#/audit` | Scroll areas, retention progress, event inspector dialog with raw JSON |
| `#/gallery` | Every component Raditail exports, with all variants and sizes |
| `#/theming` | Palette / mode / radius customizer, scoped theming, live token values, setup snippets |
| `#/settings` | Profile form, notification rules, role-permission matrix, plan picker, danger zone |
| `#/login` | Split-screen auth layout, inline validation, password reveal, reset-password dialog |
| `#/signup` | Password-strength meter, plan radio cards, consent checkbox, duplicate-account handling |

**Keyboard:** `⌘K` / `Ctrl+K` opens the command palette (filters pages and actions, `↑`/`↓` then
`Enter`); `Escape` closes the topmost overlay.

## Auth

`#/login` and `#/signup` render outside the admin shell. The "backend" is a local stub —
`src/theme/auth-provider.tsx` — with no network calls:

- **Demo credentials:** `amara@northwind.io` / `raditail2026`, pre-fillable from the sign-in page.
- Any other combination fails with an inline error; signing up with an existing member email
  (`diego@northwind.io`) surfaces a duplicate-account error.
- The session persists to `localStorage` and is reflected in the sidebar footer, the topbar avatar
  and both account menus; **Sign out** returns you to `#/login`.

App routes are deliberately **not** guarded, so the panel stays browsable without signing in — this is
a component showcase first. To require a session, redirect when `useAuth().session` is null in
`App.tsx`.

## How raditail is wired up

Three things have to line up, and all three fail in confusing ways when they don't:

1. **Tailwind preset + content glob.** `tailwind.config.js` spreads `raditailPreset` and scans the
   published build. Component classes live in `node_modules/raditail/dist`, not in this repo, so
   without that glob Tailwind purges every utility and the UI renders **unstyled with no error**.

   ```js
   import { raditailPreset } from 'raditail/theme'

   export default {
     content: ['./src/**/*.{ts,tsx}', './node_modules/raditail/dist/**/*.{js,mjs}'],
     presets: [raditailPreset],
   }
   ```

2. **The token sheet.** `src/main.tsx` imports `raditail/theme/styles.css` *before* `./index.css`, so
   this app's brand overrides win. `raditail/theme/tailwind.css` is deliberately **not** imported — it
   contains the `@tailwind` directives, which belong to `src/index.css`.

3. **Peer dependencies.** Raditail's entry point re-exports every component at once, so all of its
   Radix peers plus `lucide-react` must be installed. `npm install raditail` pulls them in
   automatically.

### Composed, not shipped

Raditail ships the interactive primitives; this app adds the presentational shells it does not
provide, styled from the same CSS variables so they theme along with everything else:

- `src/components/ui/` — Card, Table, Badge, Textarea, MenuShortcut, PageHeader, StatCard, Field
- `src/components/charts/` — area chart, bar list and donut drawn with plain SVG (no chart library)

## Theming

Raditail reads every visual decision from CSS variables (`--rt-primary`, `--rt-radius-md`,
`--rt-border`, …). `ThemeProvider` writes those to `<html>`, plus this app's own `--brand-50…950`
scale, so one write repaints the library and the app chrome together.

- **Palette** — five brand scales (Violet, Ocean, Emerald, Rose, Amber)
- **Mode** — light and dark; the provider shifts the brand one step lighter in dark mode for contrast,
  mirroring Raditail's own token pairs
- **Radius** — Sharp / Default / Round, applied through `--rt-radius-sm|md|lg`

The Theming page renders the same components twice inside nested scopes, proving the variables cascade
to a subtree rather than only to the document root. Choices persist to `localStorage`.

## Deploying

Static output, no environment variables, no server code. Vercel detects Vite automatically:

| Setting | Value |
| --- | --- |
| Framework preset | Vite |
| Build command | `npm run build` |
| Output directory | `dist` |
| Install command | `npm install` |
| Node version | from `engines.node` (`>=20.19`) |

**No rewrite rules are needed** — routing is hash-based (`#/customers`), so the server only ever serves
`/`. If you switch to a path router you would need a catch-all rewrite to `index.html`.

Any static host works the same way: `npm run build` and serve `dist/`.

## Project layout

```
src/
  components/
    charts/        SVG area chart, bar list, donut
    layout/        AppShell, Sidebar, Topbar, CommandPalette, AuthLayout
    ui/            Composed Card / Table / Badge / Textarea / Field / …
  lib/             palettes, mock data, nav config, hash router
  pages/           One file per route
  theme/           ThemeProvider/context, AuthProvider/context, ToastProvider/context
docs/
  raditail-audit.md    Production-readiness audit of raditail@0.2.1
  screenshots/         Images used in this README
```

## Notes

- All data is static mock data in `src/lib/data.ts`; nothing hits a network.
- Routing is a ~30-line hash router (`src/lib/use-hash-route.ts`) rather than a routing dependency —
  this is a showcase, not a production shell.
- The production bundle is a single chunk (~668 kB, 184 kB gzip) because the gallery imports every
  component; Radix primitives and `tailwind-merge` dominate. Split it with `import()` if you build on
  this. Most of that cost is *install* weight rather than bundle weight — see `BND-01` in the audit.
- **A `Button` inside a `<form>` is a submit button** (Raditail does not default `type`), and
  **`isLoading` disables the button**. Both are documented, with fixes, in the audit below.
- [`docs/raditail-audit.md`](docs/raditail-audit.md) — a production-readiness audit of `raditail@0.2.1`
  with a priority-ordered, non-breaking remediation backlog. Findings are marked **verify in source**
  where the package source was not available.
