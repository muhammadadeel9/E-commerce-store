import { Link, NavLink } from 'react-router-dom'
import { useTheme } from '../context/ThemeContext'
import { useCart } from '../context/CartContext'

function Navbar() {
  const { theme, toggleTheme } = useTheme()
  const { items } = useCart()

  const count = items.reduce((acc, i) => acc + i.qty, 0)

  return (
    <header className="border-b bg-white dark:bg-neutral-900 dark:border-neutral-800">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="font-semibold text-lg">E‑Commerce</Link>

        <nav className="flex items-center gap-4">
          <NavLink to="/" className={({isActive}) => isActive ? 'text-blue-600' : 'text-inherit'}>Home</NavLink>
          <NavLink to="/products" className={({isActive}) => isActive ? 'text-blue-600' : 'text-inherit'}>Products</NavLink>
          <NavLink to="/cart" className={({isActive}) => isActive ? 'text-blue-600' : 'text-inherit'}>
            Cart{count ? ` (${count})` : ''}
          </NavLink>
          <button onClick={toggleTheme} className="px-3 py-1 rounded border dark:border-neutral-700">
            {theme === 'light' ? 'Dark' : 'Light'}
          </button>
        </nav>
      </div>
    </header>
  )
}

export default Navbar


