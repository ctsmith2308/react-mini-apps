## Goal

Build a toast notification system using `useReducer` for state management and `createPortal` to render outside the component tree.

## React APIs You'll Practice

- **`useReducer`** — manage toast list with add/remove actions
- **`createPortal`** — render the toast container at `document.body` (React's `<Teleport>`)
- **`useRef`** — track auto-dismiss timers without triggering re-renders
- **`useCallback`** — stable `addToast`/`removeToast` references

## Requirements

- [ ] `useToast()` hook returns `{ toasts, addToast, removeToast }`
- [ ] `useReducer` with `add` and `remove` actions
- [ ] Toast types: `'success' | 'error' | 'info'` with distinct colors
- [ ] Auto-dismiss after configurable duration (default 3s)
- [ ] Errors do NOT auto-dismiss
- [ ] Close button on each toast
- [ ] `createPortal` to render at `document.body` (fixed position, bottom-right)
- [ ] `role="alert"` and `aria-live="polite"` on toast items
- [ ] Clean up timers when manually dismissed

## Hints

- `useReducer` is better than `useState` here — the add/remove logic is cleaner as a reducer
- `createPortal(jsx, document.body)` renders JSX into `<body>` regardless of where the component is in the tree
- Store timer IDs in a `useRef(new Map())` — not state, since changing timers shouldn't trigger re-renders
- `useCallback` on `addToast`/`removeToast` keeps consumers stable

## Stretch Goals

- [ ] Add CSS transitions for enter/leave (use a transition library or CSS animations)
- [ ] Progress bar that shrinks over the duration
- [ ] "Dismiss all" button
