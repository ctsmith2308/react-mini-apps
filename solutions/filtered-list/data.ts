export interface Product {
  id: number
  name: string
  category: string
  price: number
}

// Generate a large dataset to make perf optimizations visible
export function generateProducts(count: number): Product[] {
  const categories = ['Electronics', 'Clothing', 'Books', 'Home', 'Sports', 'Food', 'Toys', 'Music']
  const adjectives = ['Premium', 'Basic', 'Deluxe', 'Pro', 'Ultra', 'Mini', 'Mega', 'Classic']
  const nouns = ['Widget', 'Gadget', 'Kit', 'Set', 'Pack', 'Bundle', 'Edition', 'Collection']

  return Array.from({ length: count }, (_, i) => ({
    id: i + 1,
    name: `${adjectives[i % adjectives.length]} ${nouns[Math.floor(i / adjectives.length) % nouns.length]} ${i + 1}`,
    category: categories[i % categories.length],
    price: Math.round((Math.random() * 200 + 5) * 100) / 100,
  }))
}
