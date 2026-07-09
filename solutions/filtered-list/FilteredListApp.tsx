import { useState, useMemo, useDeferredValue, useTransition } from 'react'
import { generateProducts } from './data'
import styles from './FilteredListApp.module.css'

const allProducts = generateProducts(10_000)
const categories = [...new Set(allProducts.map((p) => p.category))].sort()

export default function FilteredListApp() {
  const [query, setQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')
  const [sortBy, setSortBy] = useState<'name' | 'price'>('name')

  const deferredQuery = useDeferredValue(query)
  const [isPending, startTransition] = useTransition()

  function handleCategoryChange(category: string) {
    startTransition(() => {
      setSelectedCategory(category)
    })
  }

  const filteredProducts = useMemo(() => {
    let result = allProducts

    if (selectedCategory) {
      result = result.filter((p) => p.category === selectedCategory)
    }

    if (deferredQuery) {

      const lower = deferredQuery.toLowerCase()
      result = result.filter((p) => p.name.toLowerCase().includes(lower))
    }

    result = [...result].sort((a, b) => {
      if (sortBy === 'price') return a.price - b.price

      return a.name.localeCompare(b.name)
    })

    return result
  }, [deferredQuery, selectedCategory, sortBy])

  const visible = filteredProducts.slice(0, 100)
  const isStale = query !== deferredQuery

  return (
    <div className={styles.container}>
      <h2>Filtered Product List</h2>

      <p className={styles.subtitle}>
        {allProducts.length.toLocaleString()} products — filtering uses useDeferredValue + useMemo
      </p>

      <div className={styles.controls}>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search products..."
          aria-label="Search products"
          className={styles.searchInput}
        />

        <div className={styles.filterRow}>
          <label htmlFor="category-filter">Category:</label>

          <select
            id="category-filter"
            value={selectedCategory}
            onChange={(e) => handleCategoryChange(e.target.value)}
            className={styles.filterSelect}
          >
            <option value="">All</option>
            {categories.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>

          <label htmlFor="sort-by">Sort:</label>

          <select
            id="sort-by"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as 'name' | 'price')}
            className={styles.filterSelect}
          >
            <option value="name">Name</option>
            <option value="price">Price</option>
          </select>
        </div>
      </div>

      <p className={styles.resultCount}>
        {isPending ? 'Updating...' : `${filteredProducts.length.toLocaleString()} results`}
        {visible.length < filteredProducts.length && ` (showing first ${visible.length})`}
      </p>

      <ul
        aria-label="Products"
        aria-busy={isStale || isPending}
        className={isStale || isPending ? styles.listStale : styles.list}
      >
        {visible.map((product) => (
          <li key={product.id} className={styles.listItem}>
            <span>{product.name}</span>

            <span className={styles.listItemMeta}>
              {product.category} — ${product.price.toFixed(2)}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}
