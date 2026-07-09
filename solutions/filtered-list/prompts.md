## Goal

Build a filterable, sortable product list with 10,000 items. This drills React's performance APIs — making expensive computations non-blocking.

## React APIs You'll Practice

- **`useMemo`** — memoize the filtered/sorted result so it only recomputes when inputs change
- **`useDeferredValue`** — defer the search query so typing stays responsive while the list catches up
- **`useTransition`** — mark category changes as non-urgent transitions
- **`aria-busy`** — communicate loading state to screen readers

## Requirements

- [ ] Generate 10,000 mock products with `id`, `name`, `category`, `price`
- [ ] Text search input (filters by name, case-insensitive)
- [ ] Category dropdown filter
- [ ] Sort by name or price
- [ ] `useMemo` for the filter+sort computation
- [ ] `useDeferredValue` on the search query — input stays snappy, list updates after
- [ ] `useTransition` on category changes — wrap `setSelectedCategory` in `startTransition`
- [ ] Visual feedback when results are stale (opacity, "Updating..." text)
- [ ] Show only first 100 results to keep the DOM manageable
- [ ] `aria-busy` on the list while stale

## Hints

- `useDeferredValue(query)` returns a "lagging" version of query — the input updates immediately, the list uses the deferred version
- `useTransition` returns `[isPending, startTransition]` — wrap state updates in `startTransition` to mark them as non-urgent
- The "stale" state (`query !== deferredQuery` or `isPending`) is your cue to show visual feedback
- `useMemo` with `[deferredQuery, selectedCategory, sortBy]` deps ensures you only recompute when filters actually change
- Limit DOM nodes by slicing the result — full virtualization is a stretch goal

## Stretch Goals

- [ ] Virtualize the list (only render visible rows) instead of slicing
- [ ] Add `useDeferredValue` to the category filter too
- [ ] Profile with React DevTools Profiler — compare with/without `useDeferredValue`
- [ ] Add a price range slider filter
