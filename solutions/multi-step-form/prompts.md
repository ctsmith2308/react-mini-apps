## Goal

Build a multi-step form wizard where each step validates before advancing, using `forwardRef` + `useImperativeHandle` so the parent can call `validate()` on each step.

## React APIs You'll Practice

- **`forwardRef`** — accept a ref from the parent
- **`useImperativeHandle`** — expose a `validate()` method to the parent via ref
- **`useRef`** — hold a reference to the current step component
- **Lifting state** — parent owns form data, passes values + onChange handlers to steps
- **Controlled inputs** — `value` + `onChange` pattern throughout

## Requirements

- [ ] 3 steps: Personal Info, Preferences, Review
- [ ] Parent owns all form data via `useState`
- [ ] Each step wrapped in `forwardRef`, exposes `validate()` via `useImperativeHandle`
- [ ] Parent calls `stepRef.current.validate()` before allowing "Next"
- [ ] Step indicator showing progress
- [ ] Back / Next / Submit navigation
- [ ] Review step displays all collected data
- [ ] Accessibility: `label`/`input` association, `aria-invalid`, `aria-describedby`, `fieldset`/`legend`

## Hints

- React has no `defineModel` — the equivalent is passing `value` + `onChange` props (lifting state)
- `forwardRef` + `useImperativeHandle` is React's version of Vue's `defineExpose`
- Use `useRef<StepHandle>(null)` where `StepHandle = { validate: () => boolean }`
- Each step component handles its own error state internally

## Stretch Goals

- [ ] CSS transition between steps
- [ ] Persist form data to `sessionStorage`
- [ ] Make steps clickable in the indicator (only if already validated)
