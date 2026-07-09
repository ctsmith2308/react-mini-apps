## Goal

Build an accordion/FAQ where clicking a question reveals its answer. This drills `React.memo`, props/children, and the `useCallback` stability pattern.

## React APIs You'll Practice

- **`React.memo`** — skip re-renders when props are unchanged
- **`useCallback`** — stabilize function references passed as props
- **`children`** — React's equivalent of Vue's default slot
- **Props** — typed interfaces for component inputs
- **Conditional rendering** — `{isOpen && <div>...</div>}`

## Requirements

- [ ] `AccordionItem` component wrapped in `React.memo`
- [ ] Parent passes `isOpen`, `onToggle`, `header`, and `children` as props
- [ ] `useCallback` on the toggle handler so `memo` can skip unchanged items
- [ ] Support an `exclusive` prop — when true, only one item open at a time
- [ ] Accessibility: `aria-expanded`, `aria-controls`, `role="region"`, `<h3>` + `<button>` pattern
- [ ] Keyboard operable (Enter/Space on the button — free with native `<button>`)

## Hints

- `React.memo` does a shallow comparison — if `onToggle` is a new function every render, memo won't help. That's why `useCallback` matters here.
- React has `children` instead of slots. For the "header" content, use a regular prop (`header: ReactNode`).
- Use a `Set<string>` for `openIds` — same pattern as the Vue version
- `exclusive` mode: replace the Set with `new Set([id])` instead of adding to it

## Stretch Goals

- [ ] Add "expand all" / "collapse all" buttons
- [ ] CSS transition for expand/collapse (use CSS `max-height` trick or a library)
- [ ] Make the FAQ data configurable via props
