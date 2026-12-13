# AGENTS.md: Raditail Starter (admin dashboard)

<!-- agent-protocol:start -->
> **Agent protocol (Apps for All).** Before any change, read in order: `../../../../../AGENTS.md` (portfolio rules and session protocol), `../../../../AGENTS.md` and `../../../../STATUS.md` (lifecycle row: **raditail-starter**), this file, then `STATUS.md` in this folder (working state). Before you finish: run the checks in this file, add a session log entry to `STATUS.md`, and update the workspace `STATUS.md` row if a version, track, deploy or publish fact changed.
<!-- agent-protocol:end -->

This is the single source of agent instructions for every tool. `CLAUDE.md` and `GEMINI.md` only point here. Edit this file, never those.

## 1. What this is

An example admin dashboard built entirely with the `raditail` component library, rebrandable at runtime from the Theming page. It is a component showcase first. Live demo at https://raditail-starter.arifcodes.com. MIT. Stage: Live. React 19, Vite, Tailwind CSS 3.4, TypeScript, lucide-react. The library itself lives in `../raditail-package`.

## 2. Source of truth docs

- `README.md`: routes, auth stub, and the three things that must line up for raditail styling to work. Read "How raditail is wired up" before touching Tailwind config.

## 3. Commands

```
npm install
npm run dev
npm run lint
npm run build
```

Dev server runs on http://localhost:5173. `npm run build` runs `tsc -b` then `vite build` into `dist/`.

## 4. Architecture map

- `src/pages/`: one file per hash route (dashboard, customers, orders, integrations, audit, gallery, theming, settings, login, signup).
- `src/components/`: `layout/`, `charts/`, `ui/`.
- `src/theme/`: auth, theme and toast providers and contexts. `auth-provider.tsx` is a local stub with no network calls.
- `src/lib/`: demo data, nav, palettes, hash router hook.

## 5. Non negotiable rules

- Every interactive surface uses a raditail component. Do not add another UI kit.
- Keep the Tailwind preset and the content glob that scans `node_modules/raditail/dist`; without it the UI renders unstyled with no error.
- The auth backend is a stub on purpose. App routes are deliberately not guarded so the showcase stays browsable.
- No real network calls or analytics.

## 6. Conventions

- oxlint for lint. TypeScript strict.
- Keep README screenshots in `docs/screenshots/` current when a page changes visibly.

## 7. Release, deploy and store sync

- Hosted on Render behind Cloudflare at `raditail-starter.arifcodes.com`. Ask Arif before pushing to `main` or changing hosting.
- When `raditail` publishes a new version, upgrading the dependency here is a separate task: ask first.

## 8. Known gaps and hazards

- `docs/raditail-audit.md` is an internal audit note. Do not link it from the README.

## 9. Definition of done

- `npm run lint` and `npm run build` pass, and the changed pages were checked in `npm run dev`.
- `STATUS.md` has a session log entry.
