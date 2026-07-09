## Goal

Build a stopwatch with start, stop, reset, and lap functionality. This focuses on `useEffect` cleanup, `useRef` for non-render values, and custom hooks.

## React APIs You'll Practice

- **`useEffect`** — setup and cleanup of `setInterval`
- **`useRef`** — store the interval ID (not render state — doesn't trigger re-renders)
- **`useCallback`** — stable function references for the hook's return value
- **Custom hooks** — extract all timer logic into `useStopwatch()`
- **Immutable updates** — spread into new state objects

## Requirements

- [ ] Display elapsed time in `mm:ss.cs` format
- [ ] Start/Stop/Reset/Lap buttons with proper disabled states
- [ ] Extract all logic into a `useStopwatch()` custom hook
- [ ] Use `useRef` for the interval ID — it's not render state
- [ ] `useEffect` starts/stops the interval based on `running` state
- [ ] Cleanup the interval on unmount (return from `useEffect`)
- [ ] Laps record the delta since the last lap, not total elapsed time
- [ ] `aria-live="polite"` on the time display

## Hints

- The interval ID is a classic `useRef` use case — you need to persist it across renders but changing it shouldn't trigger a re-render
- `useEffect` dependency on `state.running` means the effect re-runs when you start/stop
- Use `setState(prev => ...)` functional updates inside the interval callback to avoid stale closures
- `useCallback` on the returned functions prevents unnecessary re-renders of consumers

## Stretch Goals

- [ ] Show split times alongside lap times
- [ ] Add a countdown mode
- [ ] Persist to `localStorage`
