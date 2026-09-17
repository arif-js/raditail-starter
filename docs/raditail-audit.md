# Raditail — production-readiness audit

**Audited artifact:** `raditail@0.2.1` (published 2026-09-17), consumed from `node_modules`.
**Audited from:** published `dist/`, npm registry metadata, and measurements taken while building
the example admin panel in this repo. The package **source was not available** during the audit —
items marked **verify in source** need confirmation in `packages/raditail` of the Raditail-UI repo.
**Environment used for measurements:** Node 24.19.0, npm 11.17.0, Vite 8 (Rollup), React 19, Tailwind 3.4.

Suggested home for this file: `Raditail-UI/packages/raditail/docs/audit-2026-09.md` (it currently
lives in the example app repo because that is the only checkout available here).

---

## 0. Verdict

Correct and pleasant to build with; **not yet safe as a production dependency for a long-lived product**.
Nothing found is a correctness bug — the blockers are packaging, docs, and API consistency. Every
blocker below has a non-breaking path to resolution.

---

## 1. Measured evidence

All bundle numbers: Vite 8 / Rollup, `react` + `react-dom` marked external, minified ESM.

| Fixture | Raw | Gzip |
| --- | --- | --- |
| Baseline (no raditail) | 0.83 kB | 0.47 kB |
| `import { Button } from 'raditail'` | **230.62 kB** | **67.05 kB** |
| `import * as Raditail from 'raditail'` (all 115 exports) | 248.84 kB | 71.78 kB |

The entire library is only **1.08×** the cost of one `Button`. Tree-shaking is effectively inert.

Composition of the Button-only bundle (esbuild metafile, 238,083 B total):

| Contributor | Bytes | Share |
| --- | --- | --- |
| `@radix-ui/*` — **48 modules** | 148,204 | 62% |
| `raditail/dist/index.mjs` (whole file) | 31,816 | 13% |
| `tailwind-merge` (+ `clsx`, `cva`) | 20,905 | 9% |
| `@floating-ui/*` | 19,923 | 8% |
| `react-remove-scroll` (+ bar, `use-sidecar`) | 6,410 | 3% |
| `aria-hidden`, `tslib`, `lucide-react` | ~3,400 | 1% |

Largest single offenders: `react-select` 15.2 kB, `react-scroll-area` 12.7 kB, `react-menu` 12.3 kB,
`react-toast` 10.3 kB, `react-slider` 9.5 kB.

Package metadata facts:

- `peerDependencies`: **27 entries**, `peerDependenciesMeta: {}` — **zero optional**.
- `dependencies`: `class-variance-authority`, `clsx`, `tailwind-merge`.
- `engines`: `{ "node": ">=20 <23" }`.
- `files`: `["dist", "README.md", "LICENSE"]` — no docs, no changelog.
- `sideEffects`: `["*.css"]`.
- `exports`: `.`, `./theme`, `./theme/tailwind.css`, `./theme/styles.css`, `./package.json`.
- Registry metadata for 0.2.0 and 0.2.1 contains `_from: "file:raditail-0.2.1.tgz"` and
  `_resolved: "/tmp/…tgz"` — published from a local tarball, i.e. a manual release flow.

---

## 2. Priority-ordered backlog

IDs are stable — reference them when assigning work. **Effort** is relative size
(XS = one line, S = a file, M = build pipeline change, L = multi-part change), not a duration.

### P0 — do first, zero API risk

---

**PKG-01 — `engines` blocks current Node and breaks installs** · Effort: XS · Breaking: no

`engines: { node: ">=20 <23" }` on a browser React library is both unnecessary and actively harmful.
Observed: on Node 24.19.0, `npm install raditail` resolved **`raditail@0.1.0`**, not 0.2.1. Passing
`--engine-strict=false` did not change the outcome; only an explicit `raditail@0.2.1` pin did.
Downstream effect is silent: consumers get a year-older API with different peer metadata and no
warning they can act on.

**Fix:** delete `engines` entirely (recommended — Turborepo/CI constraints belong in the monorepo
root, not the published package), or widen to `>=20`. Do not add an upper bound unless there is a
real incompatibility.

**Verify:** add a Node 20/22/24 CI matrix that runs `npm pack` → installs the tarball into a fixture
app → builds it. That single job would have caught this.

---

**PKG-02 — `sideEffects` glob almost certainly matches nothing** · Effort: XS · Breaking: no

`"sideEffects": ["*.css"]` does not match `dist/theme/styles.css` (the pattern is package-root
relative; `*.css` matches only root-level files, not nested ones). An empty effective list tells
bundlers *no file has side effects* — and a bare CSS import has no bindings, so a bundler is
permitted to drop `import 'raditail/theme/styles.css'`. **This did not manifest in Vite** (Vite always
emits imported CSS — verified: both light and dark token values are present in the built stylesheet),
so it is latent rather than currently breaking. Other bundlers, SSR setups and stricter
side-effect analyses are where it bites, and the failure mode is "all components unstyled".

**Fix:** `"sideEffects": ["**/*.css"]`. **Verify in source** whether any JS file genuinely needs a
side-effect marker (if the package emits `'use client'` shims or a Tailwind plugin module, list those
explicitly). Then assert in CI that a consumer build contains `--rt-primary` in its CSS output.

---

**PKG-03 — release hygiene** · Effort: S · Breaking: no

Evidence: 0.1.0 → 0.2.0 → 0.2.1, with the latter two published roughly an hour apart; both carry
`_from: file:…tgz` / `_resolved: /tmp/…tgz`, indicating publication from a local tarball rather than
the package directory. No changelog ships. Combined with `engines` above, the release path does not
appear to be exercised against a clean environment.

**Fix:**
- Publish from CI (`npm publish` with provenance: `--provenance`), never from a local tarball.
- Add **changesets** so versions and changelogs are derived from commits.
- Add **`publint`** and **`@arethetypeswrong/cli`** to CI (catches exports/types-map mistakes cheaply).
- Ship a `CHANGELOG.md` in `files`.

---

**DOC-01 — publish an API reference** · Effort: S · Breaking: no

The tarball contains no documentation beyond a README with the preset setup and one Dialog example.
The `dist/index.d.ts` already carries JSDoc on the public types (e.g. `ButtonProps.isLoading`,
`DialogContentProps.dismissable`), so a TypeDoc (or `typedoc` + `typedoc-plugin-markdown`) build gets
most of the way with near-zero authoring effort. Link it from the README and the repo description.

**Verify:** every component exported from `dist/index.mjs` appears in the generated reference
(115 runtime exports — see API-06 for the guard test).

---

**DOC-02 — document the composition rules that are currently only discoverable in minified output** ·
Effort: S · Breaking: no

These four cost me real debugging time, and two of them I got wrong on the first attempt:

1. **`DialogContent`, `SheetContent`, `AlertDialogContent` already render their own portal *and*
   overlay.** Passing `DialogPortal`/`DialogOverlay` explicitly (the pattern Radix itself documents)
   double-renders the backdrop. This is the single most likely integration bug for a new consumer.
2. **`DropdownMenu`'s `children` render as a sibling of the trigger, not inside the content.** The
   generated-items API (`menuItems`) works as expected, but anyone mixing in custom children gets
   them rendered in the page instead of the menu. Custom menus need an explicit
   `DropdownMenuContent`.
3. **Colors are namespaced `rt-*`** (`bg-rt-primary`, `text-rt-muted-foreground`), not the unprefixed
   names most Tailwind component libraries use.
4. **`Accordion` silently defaults `type="single"`** — and single mode requires `collapsible` to allow
   closing the open panel.

Consider also a short "extending the library" page, since consumers must compose Card/Table/Badge
themselves (§3).

---

### P1 — the high-value engineering work

---

**BND-01 — one `Button` pulls 48 Radix modules; fix the retention** · Effort: L · Breaking: no
(if the barrel export is preserved)

**Root cause (measured, not inferred):** `dist/index.mjs` contains **66 module-level
`X.displayName = …` assignments, 61 of which read from a Radix namespace**, e.g.

```js
SelectTrigger.displayName = SelectPrimitive.Trigger.displayName;
```

These are top-level statements with side effects, and they perform a property *read* on the Radix
namespace object at module scope. Bundlers cannot drop them and cannot statically prove the namespace
is unused, so **every component definition and all 19 namespaced Radix packages are pinned into any
bundle that imports the package at all.** That is the whole mechanism.

I tested the obvious alternative hypothesis and it is **not** the cause: injecting
`/*#__PURE__*/` before all 65 top-level `React.forwardRef` calls produced a
**byte-identical** bundle (238,083 B, `raditail` 31,816 B, Radix 148,204 B). Missing PURE annotations
are a red herring here; the `displayName` reads are the anchor.

**Fix, in increasing order of correctness:**
1. Copy the display names manually (`SelectTrigger.displayName = 'SelectTrigger'`) instead of reading
   them off the primitive. Removes the cross-package module-scope read. Cheap, keeps one chunk.
2. Build with `preserveModules: true` (esbuild/rollup) or tsup `splitting: true`, so each component
   is its own emitted module and DCE works per component.
3. Ship **subpath exports** (`raditail/button`, `raditail/dialog`, …) alongside the existing barrel.
   Consumers who want a small graph opt in; existing `import { Button } from 'raditail'` keeps working.

**(1) and (2) together are what actually fixes the number.** (3) is the API surface that makes it
durable and also fixes the `'use client'` problem in RSC apps (§3, RSC-01).

**Verify:** add a CI bundle-budget fixture that imports only `Button` and asserts
(a) gzip < 25 kB and (b) `@radix-ui/react-select` is absent from the module graph (metafile check).
Target: 230.62 kB → well under 25 kB gzip.

---

**PKG-04 — 27 required peers, zero optional** · Effort: M · Breaking: no (making a peer optional is safe)

`peerDependenciesMeta: {}` in 0.2.1 means all 20 Radix packages plus `lucide-react`, `tailwindcss`,
`react`, `react-dom` must be installed for *any* import. The README acknowledges this: "the package
entry point re-exports every component, so every peer above must be installed — you cannot omit
individual Radix primitives."

This is also a **regression**: 0.1.0 shipped `peerDependenciesMeta: { "lucide-react": { "optional": true } }`.
0.2.1 made it required.

**Fix:** mark every Radix primitive and `lucide-react` as optional in `peerDependenciesMeta`, and rely
on the subpath exports from BND-01 so a consumer only needs the peers for what they import. If a
required primitive is missing, fail with a clear message naming the package and the component.
Optionally move the primitives to `dependencies` for consumers who prefer not to manage them — but
that is a larger decision, and optional-peers is the non-breaking step.

---

**BND-02 — `'use client'` on the barrel forces a client boundary for server-safe components** ·
Effort: S (after BND-01) · Breaking: no · **verify in source**

`dist/index.mjs` opens with `'use client'`. In a Next.js App Router app, importing `Button` from the
barrel marks the consuming module a client component, which drags interactive-component semantics
(and the full peer set) into server trees. Once per-component modules exist (BND-01), scope the
directive to modules that genuinely need it and leave purely presentational components server-safe.

---

**SIZE-01 — `tailwind-merge` is ~20 kB in every consumer bundle** · Effort: n/a (awareness) · Breaking: no

`cn()` is used by every component and pulls `tailwind-merge`'s class-conflict tables (19.9 kB, 8% of
the Button bundle). This is inherent to class-merging done at runtime, and shadcn/ui pays the same
cost — listing it as an accepted cost, not a defect, so it is not mistaken for the cause of BND-01.
If it ever matters, a lighter `cn` (clsx + a targeted conflict map for the classes Raditail actually
uses) is the lever; that is a behaviour-sensitive change and should not be bundled with BND-01.

---

### P2 — API consistency (additive unless marked)

The deeper issue is that abstraction depth is **unpredictable**: `Tabs`, `Slider`, `Separator`,
`ScrollArea` are thin Radix pass-throughs, while `Button`, `Dialog`, `DropdownMenu` are opinionated
with their own variant systems. A consumer cannot tell which they will get without reading source.

---

**API-01 — `DropdownMenuShortcut` does not exist, but `ContextMenuShortcut` does** · Effort: XS · Breaking: no

Asymmetric export surface; there is no way to render a keyboard hint in a dropdown without hand-rolling
the markup. Add it as an alias of the same implementation. I worked around it with a local component
in `src/components/ui/menu-shortcut.tsx` of the example app.

---

**API-02 — `Button` has two overlapping loading APIs** · Effort: S · Breaking: no (deprecate, don't remove)

`buttonVariants` declares a `loading` variant whose only effect is `cursor-progress`, while
`ButtonProps.isLoading` is the prop that actually renders a spinner. Two names, one concept, one of
them nearly inert. Deprecate `loading` via `@deprecated` JSDoc and a dev-only console warning; remove
in 1.0. Keep both working through the deprecation window.

---

**API-03 — `DialogContent.showCloseButton` defaults to `false`** · Effort: S · Breaking: **yes if flipped**

A modal with no visible close affordance is a surprising default; Escape and the overlay are the only
exits. My example app's dialogs rendered without an X until I passed the prop explicitly.

Because flipping the default changes rendering for existing consumers, the sequence is: (a) document
it prominently now, (b) add an opt-in escape hatch if one is wanted, (c) flip the default in the next
**major** with a changeset note. Do not flip it in a minor.

---

**API-04 — `TooltipContent` takes a `content` prop in addition to children** · Effort: XS · Breaking: no

Non-Radix-idiomatic (`content` shadows a DOM-ish attribute name is not the issue; the issue is two
ways to do one thing). Keep `content` working and document `children` as the equivalent, so the
component does not diverge from what Radix users expect.

---

**API-05 — `Checkbox` needs `labelProps={{'aria-label': …}}` for an unlabeled checkbox** · Effort: S · Breaking: no

Awkward for the common table-cell case (I hit this building the permissions matrix). Also, the plain
`aria-label` prop is swallowed by the wrapper rather than reaching the button element. Add a
first-class `aria-label` pass-through to the underlying `CheckboxPrimitive.Root` and document
`wrapperClassName` / `labelClassName` / `placement` in one place.

---

**API-06 — guard the public surface before touching any of the above** · Effort: S · Breaking: no

115 runtime exports with no test asserting they stay put. Before Phase P1/P2 work, add an
**export-surface snapshot test** so that an accidental removal or rename fails CI instead of shipping.
This is the single most important safeguard for "improve without breaking".

---

**API-09 — `Button` does not default its `type`, so it submits any form it sits in** · Effort: XS · Breaking: **yes if flipped**

Verified in the built output: `const Comp = asChild ? Slot : "button"` with props spread through — no
`type` is set. The platform default for a `<button>` inside a `<form>` is `type="submit"`, so **every**
`Button` becomes a submit button, including ones that are clearly not submits.

This bit me while building the sign-in page: a "Fill demo credentials" `Button` rendered inside the
`<form>` implicitly submitted it, and because React had not yet re-rendered, the submit handler ran
with the *previous* credentials — the form failed validation while the inputs visibly showed the
correct values. A genuinely confusing failure mode to debug.

Radix's own primitives (`Checkbox`, `RadioGroup`, `ToggleGroup`) do set `type="button"`, so the
library is inconsistent with the ecosystem it wraps. Note that shadcn/ui has the same behaviour, so
this is a shared footgun rather than a unique defect — which is why the recommendation is ordered:

1. **Now:** document it in the `Button` JSDoc and the README — inside a form, pass `type="button"`
   unless you intend to submit. Zero risk.
2. **At 1.0:** consider defaulting to `type="button"` with an explicit opt-out for submit buttons.
   This changes rendering for existing consumers, so it needs a major and a changeset note.

**Verify in source:** confirm no internal component relies on the implicit submit behaviour.

---

**API-10 — `isLoading` documentation contradicts the rendered DOM** · Effort: XS · Breaking: no

`ButtonProps.isLoading` is documented as "Display a loading state; **keeps the button focusable**".
Observed in the browser while a submit was in flight:
`<button type="submit" disabled>` — the attribute is present, and a disabled button is not focusable.
So either the JSDoc is inaccurate or the intent is not implemented.

This matters beyond doc hygiene: a consumer who trusts the doc will assume focus is retained through
an async submit (useful for keyboard flows) and build on behaviour that does not exist.

**Fix:** decide which is intended. Retaining focus means using `aria-disabled` + ignoring activation
rather than the `disabled` attribute; disabling means correcting the JSDoc. Either is a one-line
change plus a doc edit. **Verify in source.**

---

**API-11 — the check indicator overlaps the item label in every menu and select** · Effort: XS · Breaking: no
· **highest-severity visual bug found**

Every indicator-bearing item reserves its gutter with `pl-8`, while the indicator is absolutely
positioned at `left-2` and is `1rem` wide (so it occupies 8–24px). But the per-size class is merged
**after** `pl-8`:

```
cn("… pl-8 pr-2 text-[--rt-foreground] …", menuItemSizeClasses[resolvedSize], className)
//   sm: "px-2 py-1"   md: "px-3 py-1.5"   lg: "px-3.5 py-2"
```

`cn` is `twMerge(clsx(…))`, so tailwind-merge sees `pl-8` vs `px-2|px-3|px-3.5` as a conflict and keeps
the **later** class. `pl-8` therefore *never* survives at any size, and `padding-left` lands at
8–14px — the tick is drawn straight on top of the first characters of the label. `SelectItem` is worse:
it declares only `px-2` and never had a `pl-8` to lose.

Measured in the browser (checked `SelectItem`, with a dropdown radio item as control):

| | padding-left | indicator | label starts | overlap |
| --- | --- | --- | --- | --- |
| `SelectItem` before | 8px | 1144–1160 | 1144 | **16px** |
| `DropdownMenuRadioItem` before | 12px | 750–766 | 750 | **16px** |
| both, after a `pl-8` override | 32px | 1144–1160 | 1168 | 0 (8px gap) |

Affects `DropdownMenuCheckboxItem`, `DropdownMenuRadioItem`, `ContextMenuCheckboxItem`,
`ContextMenuRadioItem` (all four carry the same `pl-8 pr-2` + size-class pattern) and `SelectItem`.

**Fix (upstream):** move `pl-8` *after* the size class in the `cn()` call — or better, drop the
horizontal padding from `menuItemSizeClasses` and let the item own it. `SelectItem` should gain `pl-8`.
One-line change per component; no API impact.

**Workaround used in this example app:** a single role-targeted rule in `src/index.css`
(`[role='option'], [role='menuitemradio'], [role='menuitemcheckbox'] { padding-left: 2rem }`), placed
outside `@layer` so it is emitted after `@tailwind utilities` and wins on equal specificity.

**Verify:** assert `padding-left >= 32px` on a checked item, or that the indicator's right edge is less
than the label's left edge. Worth a visual regression test — this is exactly the class of bug that
type-checking and unit tests cannot catch.

---

**API-07 — inconsistent class-emission conventions** · Effort: M · Breaking: no(visual) · **verify in source**

The emitted classes mix three forms for the same idea: `bg-[var(--rt-primary-color)]`,
`bg-rt-muted/80`, and the shorthand `bg-[--rt-muted-bg]`. The `[--var]` shorthand is v3-specific and
behaves differently (or not at all) under v4. Normalise on one form so the v4 migration in TWN-01 is
mechanical rather than a hunt.

---

**API-08 — token indirection has two layers and two naming schemes** · Effort: S · Breaking: no

`--rt-background` (raw channels) is resolved into `--rt-bg`, while the primary uses
`--rt-primary` → `--rt-primary-color`. Both patterns work; the mixed naming makes the override story
harder to explain than it needs to be. I'd document the two layers explicitly (raw channels vs
resolved values) as the intended design and keep the names, rather than renaming — renaming is a
breaking change for a naming problem.

---

### P3 — ecosystem coverage

**TWN-01 — Tailwind v4 support looks aspirational** · Effort: M · Breaking: no

`peerDependencies` allows `tailwindcss@^4`, but the documented path is v3-shaped: the preset extends
`ringColor` (v4 reworked ring colour via `--tw-ring-color`), and `raditail/theme/tailwind.css` is
literally `@tailwind base; @tailwind components; @tailwind utilities;` plus a `font-family` rule —
directives that do not exist in v4, where the entry is `@import "tailwindcss"`.

**Fix:** ship a dedicated v4 entry (`raditail/theme/tailwind-v4.css` or documented `@import` snippet),
re-express the preset as v4 `@theme`/`@plugin` where needed, and validate in CI against both v3 and v4.
Until then the README should state plainly that only v3 is verified. I used v3.4 — **v4 is untested by
me**, so treat this item as "verify, then either fix or narrow the peer range".

**verify in source:** whether the v4 claim was ever tested; if not, narrowing the peer to `^3.4` is the
honest non-breaking fix.

---

**ECOS-01 — missing table-stakes components** · Effort: L (incremental) · Breaking: no

Absent: **Card, Table, Badge, Textarea, Skeleton, Alert, Breadcrumb, Pagination, Combobox, DatePicker,
Command**. I composed Card, Table, Badge, Textarea, MenuShortcut, PageHeader and StatCard to build the
admin panel (`src/components/ui/` in this repo — usable as a starting point, styled from the same
tokens).

This is defensible if composition is the intended philosophy, but then the conventions need
documenting (DOC-02), because right now the only way to learn them is to read the built source.
Highest-value additions, since they appear in nearly every admin surface: **Table, Card, Badge,
Skeleton, Textarea**. All purely additive.

---

**ECOS-02 — no toast convenience layer** · Effort: S · Breaking: no

`Toast` requires the consumer to own `open` state, mount `ToastProvider` + `ToastViewport`, and manage
a queue. That is boilerplate every app rewrites. Ship a `useToast`/`<Toaster />` pair (an
`@raditail/react-hot-toast`-style ergonomic layer) as a separate entry point so it stays optional.
Reference implementation: `src/theme/toast-provider.tsx` + `toast-context.ts` in this repo.

---

**RSC-01 — no RSC/server-component story** · Effort: M · Breaking: no

Consequence of the single-barrel build: no mechanism to import a presentational component into a
server tree without pulling the client boundary. Resolved by BND-01(3) subpath exports. **Untested by
me** — no Next.js/SSR fixture was exercised, so this is the most provisional item in the report.

---

## 3. Suggested sequencing

Each phase is independently shippable and leaves the package working.

| Phase | Version | Contents | Risk |
| --- | --- | --- | --- |
| 0 | no release | CI: Node 20/22/24 matrix, pack-and-consume smoke test, `publint`, `attw`, export-surface snapshot, changesets | none |
| 1 | 0.2.x patch | PKG-01, PKG-02, PKG-03, DOC-01, DOC-02, API-01, API-04, API-06 | none — metadata + docs + additive export |
| 2 | 0.3.0 minor | BND-01 (all three parts), BND-02, PKG-04, API-05, API-07, ECOS-02 | low — barrel preserved, so existing imports keep working |
| 3 | 0.4.0 minor | ECOS-01 additions, TWN-01 (v4 entry or narrowed peer), API-02 deprecation warning | low |
| 4 | 1.0.0 major | API-03 default flip, remove deprecated `loading`, publish deprecation policy + changelog | intentional, documented |

**Non-negotiable rule for all of the above:** never remove or rename an export in a 0.x minor.
Deprecate with `@deprecated` and a dev-only warning, keep it working, remove it in 1.0 with a
changeset. The barrel entry point stays valid forever — every structural improvement is opt-in via
new subpath exports.

---

## 4. Open questions to resolve in source

1. Is the single-file `dist/index.mjs` a deliberate tsup choice, or the default that was never
   revisited? (BND-01's fix depends on this being changeable.)
2. Was Tailwind v4 ever tested, or is the peer range aspirational? (TWN-01)
3. Is `engines` a copy-paste from the monorepo root or an actual constraint? (PKG-01)
4. Do any JS files rely on side effects, or is `sideEffects` purely about the CSS? (PKG-02)
5. What does the existing vitest/storybook suite cover — is there any bundle-size or consumer-install
   test today? (Phase 0)
6. Is there a docs site build in the monorepo that simply is not published to npm? (DOC-01)
7. Is `Button`'s missing `type` default deliberate, and does anything internal depend on the implicit
   submit behaviour? (API-09)
8. For `isLoading`, is retaining focus the intent (→ `aria-disabled`) or is `disabled` the intent
   (→ fix the JSDoc)? (API-10)

---

## 5. What I did *not* test

Stated so the verdict is not over-read: no SSR/Next.js/RSC fixture, no form-library integration
(react-hook-form), no virtualization with large tables, no screen-reader testing, no RTL, and Tailwind
v4 was not exercised at all. Those are the areas where component libraries most often fail, and
RSC-01/TWN-01 above are the items most likely to move once they are covered.
