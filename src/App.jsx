import './App.css'
import { Outlet } from 'react-router-dom'
import Navbar from './components/Navbar'
import { ThemeProvider } from './context/ThemeContext'
import { CartProvider } from './context/CartContext'

function App() {
  return (
    <ThemeProvider>
      <CartProvider>
        <div className="min-h-screen bg-neutral-50 dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100">
          <Navbar />
          <main className="max-w-6xl mx-auto px-4 py-6">
            <Outlet />
          </main>
        </div>
      </CartProvider>
    </ThemeProvider>
  )
}

export default App
