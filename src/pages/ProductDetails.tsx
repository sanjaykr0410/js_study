import { useLocation, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { useCart } from '../context/CartContext'
import './ProductDetails.css'

const ProductDetails = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const { addToCart } = useCart()
  const [quantity, setQuantity] = useState(1)
  const [addedToCart, setAddedToCart] = useState(false)

  const product = location.state?.product

  if (!product) {
    return (
      <div className="container" style={{ textAlign: 'center', padding: '3rem 0' }}>
        <h2>Product not found</h2>
        <button className="btn btn-primary" onClick={() => navigate('/')}>
          Back to Products
        </button>
      </div>
    )
  }

  const handleAddToCart = () => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      quantity,
      image: product.image
    })
    setAddedToCart(true)
    setTimeout(() => setAddedToCart(false), 2000)
  }

  return (
    <div className="product-details-page">
      <div className="container">
        <button className="btn-back" onClick={() => navigate('/')}>
          ← Back to Products
        </button>

        <div className="product-details">
          <div className="product-image-large">
            <img src={product.image} alt={product.name} />
          </div>

          <div className="product-info-large">
            <h1>{product.name}</h1>
            <div className="rating">
              <span className="stars">★★★★★</span>
              <span className="reviews">(42 reviews)</span>
            </div>

            <div className="product-price">
              <span className="price">${product.price.toFixed(2)}</span>
              <span className="stock">In Stock</span>
            </div>

            <p className="product-description">
              {product.description}
            </p>

            <div className="description-full">
              <h3>Description</h3>
              <p>
                This is a premium quality product designed to meet your needs. 
                It features high-quality materials, excellent durability, and outstanding performance. 
                Perfect for everyday use or as a gift.
              </p>
              <ul>
                <li>Premium quality materials</li>
                <li>Extended warranty included</li>
                <li>Free shipping on orders over $50</li>
                <li>30-day money-back guarantee</li>
              </ul>
            </div>

            <div className="purchase-section">
              <div className="quantity-selector">
                <label htmlFor="quantity">Quantity:</label>
                <input
                  id="quantity"
                  type="number"
                  min="1"
                  max="10"
                  value={quantity}
                  onChange={(e) => setQuantity(parseInt(e.target.value))}
                  className="quantity-input"
                />
              </div>

              <button
                className={`btn btn-primary btn-large ${addedToCart ? 'added' : ''}`}
                onClick={handleAddToCart}
              >
                {addedToCart ? '✓ Added to Cart' : 'Add to Cart'}
              </button>
            </div>

            <div className="shipping-info">
              <p>🚚 Free shipping on orders over $50</p>
              <p>✓ 30-day money-back guarantee</p>
              <p>💳 Secure checkout</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductDetails
