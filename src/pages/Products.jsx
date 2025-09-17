import { useEffect, useRef, useState} from 'react'
import { useCart } from '../context/CartContext'
import { Button } from '../components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '../components/ui/card'


const Products = () => {
  const { addToCart } = useCart()
  const [query, setQuery] = useState('')
  const [allProducts, setAllProducts] = useState([])
  const [results, setResults] = useState([])
  const inputRef = useRef(null)
  const typingTimeoutRef = useRef(null)

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  useEffect(() => {
    let cancelled = false
    async function load() {
      try {
        const res = await fetch('https://fakestoreapi.com/products')
        const data = await res.json()
        const mapped = Array.isArray(data)
          ? data.map(p => ({
              id: p.id,
              title: p.title,
              name: p.title,
              price: p.price,
              description: p.description,
              category: p.category,
              image: p.image,
            }))
          : []
        if (!cancelled) {
          setAllProducts(mapped)
          setResults(mapped)
        }
      } catch {
        if (!cancelled) {
          setAllProducts([])
          setResults([])
        }
      }
    }
    load()
    return () => { cancelled = true }
  }, [])

  // Debounced search when user stops typing
  useEffect(() => {
    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current)
    }
    typingTimeoutRef.current = setTimeout(() => {
      const q = query.trim().toLowerCase()
      if (!q) {
        setResults(allProducts)
        return
      }
      setResults(allProducts.filter(p => (p.title || p.name || '').toLowerCase().includes(q)))
    }, 400)

    return () => {
      if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current)
    }
  }, [query, allProducts])

  return (
    <section>
      <div className="mb-6">
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search products..."
          className="w-full max-w-md px-4 py-2 border rounded dark:bg-neutral-900 dark:border-neutral-700"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {results.map(p => (
          <Card key={p.id}>
            <CardHeader>
              <CardTitle>{p.title || p.name}</CardTitle>
              <CardDescription>${Number(p.price).toFixed(2)}</CardDescription>
            </CardHeader>
            <CardContent>
              {p.image ? (
                <img src={p.image} alt={p.title} className="w-full h-40 object-contain" />
              ) : null}
            </CardContent>
            <CardFooter>
              <Button onClick={() => addToCart({ id: p.id, name: p.title || p.name, price: p.price, image: p.image })}>Add to Cart</Button>
            </CardFooter>
          </Card>
        ))}
        {!results.length && (
          <p className="col-span-full text-center text-neutral-600 dark:text-neutral-400">No products found.</p>
        )}
      </div>
    </section>
  )
}

export default Products