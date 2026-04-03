import { useCart } from '../context/CartContext'
import './CartSummary.css'

interface CartSummaryProps {
  onCheckout?: () => void
}

const CartSummary = ({ onCheckout }: CartSummaryProps) => {
  const { cart, getTotal, clearCart } = useCart()

  if (cart.length === 0) {
    return null
  }

  const subtotal = getTotal()
  const tax = subtotal * 0.08
  const total = subtotal + tax

  return (
    <div className="cart-summary">
      <h2>Order Summary</h2>
      <div className="summary-row">
        <span>Subtotal:</span>
        <span>${subtotal.toFixed(2)}</span>
      </div>
      <div className="summary-row">
        <span>Tax (8%):</span>
        <span>${tax.toFixed(2)}</span>
      </div>
      <div className="summary-row total-row">
        <span>Total:</span>
        <span>${total.toFixed(2)}</span>
      </div>
      <button className="btn-checkout" onClick={onCheckout}>
        Proceed to Checkout
      </button>
      <button className="btn-continue" onClick={clearCart}>
        Clear Cart
      </button>
    </div>
  )
}

export default CartSummary












































































}  }    margin-top: 2rem;    margin-left: 0;    max-width: 100%;  .cart-summary {@media (max-width: 768px) {}  background-color: #d0d0d0;.btn-continue:hover {}  transition: background-color 0.3s;  margin-top: 0.5rem;  cursor: pointer;  font-weight: 500;  font-size: 0.9rem;  border-radius: 4px;  border: none;  color: #333;  background-color: #e0e0e0;  padding: 0.75rem;  width: 100%;.btn-continue {}  background-color: #e55a24;.btn-checkout:hover {}  transition: background-color 0.3s;  margin-top: 1rem;  cursor: pointer;  font-weight: 600;  font-size: 1rem;  border-radius: 4px;  border: none;  color: white;  background-color: #ff6b35;  padding: 1rem;  width: 100%;.btn-checkout {}  color: #ff6b35;  font-size: 1.2rem;  padding-bottom: 0.5rem;  border-bottom: 2px solid #ff6b35;  margin-top: 0.5rem;  padding: 0;  border: none;.total-row {}  font-weight: 600;.summary-row span:last-child {}  border-bottom: 1px solid #eee;  padding-bottom: 1rem;  margin-bottom: 1rem;  justify-content: space-between;  display: flex;.summary-row {}  color: #333;  margin-bottom: 1.5rem;  margin-top: 0;.cart-summary h2 {}  margin-left: auto;  max-width: 300px;  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);  border-radius: 8px;  padding: 1.5rem;  background: white;import './CartSummary.css'

interface CartSummaryProps {
  onCheckout?: () => void
}

const CartSummary = ({ onCheckout }: CartSummaryProps) => {
  const { cart, getTotal, clearCart } = useCart()

  if (cart.length === 0) {
    return null
  }

  const subtotal = getTotal()
  const tax = subtotal * 0.08
  const total = subtotal + tax

  return (
    <div className="cart-summary">
      <h2>Order Summary</h2>
      <div className="summary-row">
        <span>Subtotal:</span>
        <span>${subtotal.toFixed(2)}</span>
      </div>
      <div className="summary-row">
        <span>Tax (8%):</span>
        <span>${tax.toFixed(2)}</span>
      </div>
      <div className="summary-row total-row">
        <span>Total:</span>
        <span>${total.toFixed(2)}</span>
      </div>
      <button className="btn-checkout" onClick={onCheckout}>
        Proceed to Checkout
      </button>
      <button className="btn-continue" onClick={clearCart}>
        Clear Cart
      </button>
    </div>
  )
}

export default CartSummary
