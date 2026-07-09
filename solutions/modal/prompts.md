## Goal

Build a reusable modal dialog using the native `<dialog>` element, with `forwardRef` and `useImperativeHandle` to expose a controlled API.

## React APIs You'll Practice

- **`useRef`** — reference the `<dialog>` DOM element
- **`forwardRef`** — accept a ref from the parent component
- **`useImperativeHandle`** — expose `showModal()`/`close()` methods to the parent via ref
- **`useEffect`** — bridge reactive `open` prop to imperative `.showModal()`/`.close()` calls
- **Native `<dialog>`** — built-in focus trapping, Escape handling, `::backdrop`

## Requirements

- [ ] `ModalDialog` component using native `<dialog>` element
- [ ] `forwardRef` to accept a ref, `useImperativeHandle` to expose `showModal`/`close`
- [ ] `useEffect` watches the `open` prop and calls `.showModal()`/`.close()` imperatively
- [ ] `onClose` prop syncs native Escape-close back to parent state
- [ ] Close on backdrop click (`e.target === dialogRef.current`)
- [ ] `children` for body content, `footer` prop for action buttons
- [ ] Style via `::backdrop` pseudo-element
- [ ] Accessibility: `aria-labelledby`, focus trapping handled natively

## Hints

- `<dialog>` is hidden by default — `v-if`/conditional rendering won't open it. You must call `.showModal()` imperatively.
- `forwardRef` lets the parent hold a ref to the child. `useImperativeHandle` controls what that ref exposes — don't leak the whole DOM element.
- The native `close` event fires when Escape is pressed — listen for it and call `onClose` to sync state.
- React uses `children` instead of slots. For the footer, a regular `ReactNode` prop works.

## Stretch Goals

- [ ] Full focus trapping (Tab cycles within dialog)
- [ ] Restore focus to the trigger button on close
- [ ] Prevent body scroll while open
