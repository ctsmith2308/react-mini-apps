# React Mini-Apps

A collection of small React apps for building mechanical fluency with hooks, TypeScript, and core React patterns.

Mirrors the [Vue Mini-Apps](../../vue/vue-mini-apps) project for cross-framework comparison.

## Setup

```sh
npm install
npm run dev
```

## Structure

```
src/
  pages/           # Route-level pages
  router/          # React Router config (createBrowserRouter)
  apps/            # Your implementations (gitignored)

solutions/         # Reference implementations with prompts
  <app>/
    prompts.md     # Goal, requirements, hints, stretch goals
    *.tsx          # Solution components
    *.module.css   # Scoped styles via CSS Modules
```

## Mini-Apps

Each mini-app targets specific React APIs. Work through them in order — each builds on the previous.

| #   | App             | Key React APIs                                                   | Folder            |
| --- | --------------- | ---------------------------------------------------------------- | ----------------- |
| 0   | Todo            | `useState`, `useMemo`, `useId`, controlled inputs                | `todo/`           |
| 1   | Stopwatch       | `useEffect` cleanup, `useRef`, custom hooks                      | `stopwatch/`      |
| 2   | Accordion       | `React.memo`, `useCallback`, props/children                      | `accordion/`      |
| 3   | Theme Switcher  | `createContext`, `useContext`, `useSyncExternalStore`             | `theme-switcher/` |
| 4   | Modal Dialog    | native `<dialog>`, `useRef`, `forwardRef`, `useImperativeHandle` | `modal/`          |
| 5   | Tabs            | `React.lazy`, `Suspense`, dynamic rendering, `hidden`            | `tabs/`           |
| 6   | Toasts          | `useReducer`, `createPortal`, `useRef` for timers                | `toasts/`         |
| 7   | Multi-Step Form | `forwardRef`, `useImperativeHandle`, lifting state               | `multi-step-form/`|
| 8   | Filtered List   | `useMemo`, `useDeferredValue`, `useTransition`                   | `filtered-list/`  |

## Workflow

1. Open `solutions/<app>/prompts.md` — read the goal, requirements, and hints
2. Create your implementation in `src/apps/<app-name>/` and wire up a route in `src/router/index.tsx`
3. Check against the solution in `solutions/<app>/` when done or stuck

## Vue <> React Mental Map

| Vue                        | React                                  |
| -------------------------- | -------------------------------------- |
| `ref` / `reactive`         | `useState`                             |
| `computed`                 | `useMemo`                              |
| `watch` / `watchEffect`    | `useEffect`                            |
| `provide` / `inject`       | `createContext` / `useContext`          |
| `defineModel`              | `value` + `onChange` props (lift state) |
| `defineExpose`             | `forwardRef` + `useImperativeHandle`   |
| `<Teleport>`               | `createPortal`                         |
| `<KeepAlive>`              | No equivalent — lift state or `hidden` |
| `<Transition>`             | CSS transitions or libraries           |
| `<component :is>`          | `<Component />` with variable          |
| `defineAsyncComponent`     | `React.lazy`                           |
| `<Suspense>`               | `<Suspense>`                           |
| `<RouterView />`           | `<Outlet />`                           |
| `<RouterLink />`           | `<NavLink />`                          |
| `<style scoped>`           | CSS Modules (`.module.css`)            |
| `@submit.prevent`          | `onSubmit` + `e.preventDefault()`      |
