import { useCart } from '../context/CartContext'
import './ProductCard.css'

interface ProductCardProps {
  id: number
  name: string
  price: number
  description: string
  image: string
  onViewDetails?: () => void
}

const ProductCard = ({ id, name, price, description, image, onViewDetails }: ProductCardProps) => {
  const { addToCart } = useCart()

  const handleAddToCart = () => {
    addToCart({
      id,
      name,
      price,
      quantity: 1,
      image
    })
  }

  return (
    <div className="product-card">
      <div className="product-image">
        <img src={image} alt={name} />
      </div>
      <div className="product-info">
        <h3>{name}</h3>
        <p className="description">{description}</p>
        <div className="product-footer">
          <span className="price">${price.toFixed(2)}</span>
          <div className="buttons">
            <button className="btn btn-secondary" onClick={onViewDetails}>View</button>
            <button className="btn btn-primary" onClick={handleAddToCart}>Add to Cart</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductCard
