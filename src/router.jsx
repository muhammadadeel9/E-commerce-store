import { createBrowserRouter } from 'react-router-dom'
import App from './App'
import Home from './pages/Home'
import Products from './pages/Products'
import ProductDetail from './pages/ProductDetail'
import Cart from './pages/Cart'
import { productsLoader, singleProductLoader } from './api/products'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {
        index: true,
        element: <Home />
      },
      {
        path: 'products',
        element: <Products />,
        loader: productsLoader
      },
      {
        path: 'products/:id',
        element: <ProductDetail />,
        loader: singleProductLoader
      },
      {
        path: 'cart',
        element: <Cart />
      }
    ]
  }
])
