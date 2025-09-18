export async function productsLoader() {
  try {
    const res = await fetch('https://fakestoreapi.com/products')
    const data = await res.json()
    return Array.isArray(data)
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
  } catch {
    return []
  }
}