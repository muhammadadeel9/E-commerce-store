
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

export async function singleProductLoader({ params }) {
  try {
    const res = await fetch(`https://fakestoreapi.com/products/${params.id}`)
    const data = await res.json()
    return {
      id: data.id,
      title: data.title,
      name: data.title,
      price: data.price,
      description: data.description,
      category: data.category,
      image: data.image,
    }
  } catch {
    return null
  }
}