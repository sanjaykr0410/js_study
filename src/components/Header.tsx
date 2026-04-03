import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import './Header.css'

const Header = () => {
  const { cart } = useCart()
  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <header className="header">
      <div className="container">
        <Link to="/" className="logo">
          <h1>🛍️ ShopHub</h1>
        </Link>
        <nav className="nav">
          <Link to="/">Products</Link>
          <Link to="/cart" className="cart-link">
            🛒 Cart <span className="cart-count">{itemCount}</span>
          </Link>
        </nav>
      </div>
    </header>
  )
}

export default Header
