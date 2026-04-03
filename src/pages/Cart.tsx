import { Link, useNavigate } from 'react-router-dom'
import CartItems from '../components/CartItems'
import CartSummary from '../components/CartSummary'
import { useCart } from '../context/CartContext'
import './Cart.css'

const CartPage = () => {
  const navigate = useNavigate()
  const { cart } = useCart()

  const handleCheckout = () => {
    navigate('/checkout')
  }

  return (
    <div className="cart-page">
      <div className="container">
        <h1>Shopping Cart</h1>

        {cart.length === 0 ? (
          <div className="empty-cart-message">
            <p>Your cart is empty</p>
            <Link to="/" className="btn btn-primary">
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="cart-container">
            <CartItems />
            <CartSummary onCheckout={handleCheckout} />
          </div>
        )}
      </div>
    </div>
  )
}

export default CartPage
