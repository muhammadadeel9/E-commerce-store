import { useLoaderData, Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { Button } from '../components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '../components/ui/card'

const ProductDetail = () => {
  const { addToCart } = useCart()
  const product = useLoaderData()

  if (!product) {
    return (
      <div className="text-center py-8">
        <h2 className="text-2xl font-semibold mb-4">Product not found</h2>
        <Link to="/products">
          <Button>Back to Products</Button>
        </Link>
      </div>
    )
  }

  return (
    <section className="max-w-4xl mx-auto">
      <div className="mb-4">
        <Link to="/products" className="text-blue-600 hover:underline">
          ← Back to Products
        </Link>
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle className="text-3xl">{product.title}</CardTitle>
          <CardDescription className="text-lg">${Number(product.price).toFixed(2)}</CardDescription>
        </CardHeader>
        
        <CardContent className="space-y-6">
          {product.image && (
            <img 
              src={product.image} 
              alt={product.title} 
              className="w-full max-w-md mx-auto h-80 object-contain"
            />
          )}
          
          <div>
            <h3 className="font-semibold mb-2">Description:</h3>
            <p className="text-neutral-600 dark:text-neutral-400">{product.description}</p>
          </div>
          
          <div>
            <h3 className="font-semibold mb-2">Category:</h3>
            <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full text-sm">
              {product.category}
            </span>
          </div>
        </CardContent>
        
        <CardFooter>
          <Button 
            onClick={() => addToCart({
              id: product.id,
              name: product.title,
              price: product.price,
              image: product.image,
            })}
            className="w-full"
          >
            Add to Cart
          </Button>
        </CardFooter>
      </Card>
    </section>
  )
}

export default ProductDetail
