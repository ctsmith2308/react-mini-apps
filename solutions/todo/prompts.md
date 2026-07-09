## Goal

Build a todo app with add, complete, delete, and filter functionality. This covers core React state management with `useState` and derived state with `useMemo`.

## React APIs You'll Practice

- **`useState`** — component state for todos, draft input, and filter
- **`useMemo`** — derived state for filtered list and counts
- **`useId`** — stable unique IDs for label/input association
- **Controlled inputs** — `value` + `onChange` pattern
- **Immutable state updates** — creating new Maps, never mutating

## Requirements

- [ ] Add a todo via form submission (Enter key or button)
- [ ] Trim input and reject empty strings
- [ ] Toggle a todo between completed and pending
- [ ] Delete a todo
- [ ] Filter by all / completed / pending with visible filter buttons
- [ ] Show counts per filter
- [ ] Empty state message when no todos match
- [ ] Use a `Map<string, Todo>` for O(1) lookups
- [ ] `useId()` for the input label association
- [ ] Immutable updates — `setTodos(prev => { const next = new Map(prev); ... })`
- [ ] Accessibility: `<label>`, `aria-label` on action buttons, `aria-pressed` on filters

## Hints

- React requires immutable updates — you can't `.set()` on the existing Map and expect a re-render. Create a new Map from the old one.
- `useMemo` is the React equivalent of Vue's `computed` — same concept, explicit dependency array
- `useId()` generates a stable ID across server/client — use it instead of hardcoded IDs
- `e.preventDefault()` on form submit, not a click handler on the button

## Stretch Goals

- [ ] Persist todos to `localStorage` (serialize via `Array.from`)
- [ ] Edit a todo in-place (double-click to toggle an input)
- [ ] Drag-and-drop reordering
