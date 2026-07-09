## Goal

Build a theme switcher using React Context so any component in the tree can read and change the theme without prop drilling.

## React APIs You'll Practice

- **`createContext` / `useContext`** — React's dependency injection (equivalent to Vue's provide/inject)
- **`useSyncExternalStore`** — subscribe to the browser's `prefers-color-scheme` media query
- **`useEffect`** — sync the resolved theme to the DOM
- **Provider pattern** — `<ThemeProvider>` wrapping the subtree

## Requirements

- [ ] `Theme` type: `'light' | 'dark' | 'system'`
- [ ] `ThemeProvider` component using `createContext` + `Provider`
- [ ] `useTheme()` hook returns `{ theme, resolved, setTheme, toggleTheme }`
- [ ] `useSyncExternalStore` to subscribe to OS `prefers-color-scheme` changes
- [ ] `useEffect` syncs resolved theme to `document.documentElement.dataset.theme`
- [ ] `ThemedCard` consumes context for conditional styles
- [ ] `ThemeControls` nested inside `ThemedCard` (proves context works at depth)
- [ ] Throw if `useTheme()` called outside `ThemeProvider`

## Hints

- `createContext(null)` + a null-check in the hook is the standard pattern for typed context
- `useSyncExternalStore(subscribe, getSnapshot)` is the correct way to read external mutable sources (like media queries) in React — not `useState` + `useEffect`
- The provider holds the state; the hook is just `useContext` with a guard
- Vue's `provide`/`inject` with `InjectionKey` maps directly to `createContext<T>` + `useContext`

## Stretch Goals

- [ ] Persist theme to `localStorage`
- [ ] Listen for live OS theme changes (the `useSyncExternalStore` approach handles this automatically)
- [ ] Add a `'sepia'` theme option
