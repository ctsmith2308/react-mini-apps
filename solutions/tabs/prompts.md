## Goal

Build a tabbed interface with lazy-loaded tabs and state preservation across tab switches.

## React APIs You'll Practice

- **`React.lazy`** — code-split a component (loaded on first render)
- **`Suspense`** — show a fallback while a lazy component loads
- **Dynamic rendering** — render a component from a variable (`<Component />`)
- **`hidden` attribute** — render all panels, hide inactive ones to preserve state

## Requirements

- [ ] Tab config as an array: `{ id, label, component }`
- [ ] Render the active tab's component dynamically
- [ ] One tab loaded via `React.lazy` (simulates code splitting)
- [ ] Wrap lazy component in `<Suspense>` with a fallback
- [ ] At least two tabs with form inputs — state must survive tab switches
- [ ] ARIA: `role="tablist"`, `role="tab"`, `role="tabpanel"`, `aria-selected`, `aria-controls`
- [ ] Keyboard: Arrow Left/Right to move between tabs
- [ ] Active tab: `tabIndex={0}`, inactive: `tabIndex={-1}`

## Hints

- React has no `<KeepAlive>`. To preserve component state, either: (a) render all panels and hide inactive ones with `hidden`, or (b) lift state up to the parent. Option (a) is simpler.
- `React.lazy(() => import('./...'))` returns a component that triggers Suspense on first render
- `<Component />` where `Component` is a variable works the same as Vue's `<component :is>`
- The `hidden` attribute keeps elements in the DOM but hidden — unlike conditional rendering which unmounts them

## Stretch Goals

- [ ] Lift form state to the parent instead of using `hidden` — compare the tradeoffs
- [ ] Add loading skeleton instead of text fallback for Suspense
- [ ] Make tabs closable
