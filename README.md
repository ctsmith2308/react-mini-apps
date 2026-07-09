# React Mini-Apps

A collection of small React apps for building mechanical fluency with hooks, TypeScript, and core React patterns. Mirrors the [Vue Mini-Apps](../../vue/vue-mini-apps) project for cross-framework comparison.

## Setup

```sh
npm install
npm run dev
```

## Structure

```
src/
  pages/         # Route-level pages
  apps/          # Your implementations (gitignored)
solutions/       # Reference implementations with prompts
```

## Mini-Apps

Each mini-app targets specific React APIs. Work through them in order — each builds on the previous.

| #   | App             | Key React APIs                                                    |
| --- | --------------- | ----------------------------------------------------------------- |
| 0   | Todo            | `useState`, `useMemo`, `useId`, controlled inputs                 |
| 1   | Stopwatch       | `useEffect` cleanup, `useRef`, custom hooks                       |
| 2   | Accordion       | `React.memo`, `useCallback`, props/children                       |
| 3   | Theme Switcher  | `createContext`, `useContext`, `useSyncExternalStore`              |
| 4   | Modal Dialog    | native `<dialog>`, `useRef`, `forwardRef`, `useImperativeHandle`  |
| 5   | Tabs            | `React.lazy`, `Suspense`, dynamic rendering, `hidden` for state   |
| 6   | Toasts          | `useReducer`, `createPortal`, `useRef` for timers                 |
| 7   | Multi-Step Form | `forwardRef`, `useImperativeHandle`, lifting state                |
| 8   | Filtered List   | `useMemo`, `useDeferredValue`, `useTransition`                    |

## Workflow

1. Read `solutions/<app>/prompts.md` for the goal, requirements, and hints
2. Build your implementation in `src/apps/<app-name>/` and wire up a route
3. Check against the reference in `solutions/<app>/` when done or stuck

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
