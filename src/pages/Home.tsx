import { useNavigate } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import './Home.css'

interface Product {
  id: number
  name: string
  price: number
  description: string
  image: string
}

const PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'Wireless Headphones',
    price: 79.99,
    description: 'Premium sound quality with noise cancellation',
    image: 'https://via.placeholder.com/200?text=Headphones'
  },
  {
    id: 2,
    name: 'Smart Watch',
    price: 199.99,
    description: 'Track fitness and stay connected on the go',
    image: 'https://via.placeholder.com/200?text=Smart+Watch'
  },
  {
    id: 3,
    name: 'USB-C Cable',
    price: 12.99,
    description: 'Fast charging and data transfer cable',
    image: 'https://via.placeholder.com/200?text=USB-C+Cable'
  },
  {
    id: 4,
    name: 'Phone Case',
    price: 24.99,
    description: 'Durable protection with sleek design',
    image: 'https://via.placeholder.com/200?text=Phone+Case'
  },
  {
    id: 5,
    name: 'Portable Charger',
    price: 34.99,
    description: '20000mAh capacity for all your devices',
    image: 'https://via.placeholder.com/200?text=Charger'
  },
  {
    id: 6,
    name: 'Screen Protector',
    price: 9.99,
    description: 'Tempered glass for crystal clear display',
    image: 'https://via.placeholder.com/200?text=Protector'
  }
]

const Home = () => {
  const navigate = useNavigate()

  const handleViewDetails = (product: Product) => {
    navigate(`/product/${product.id}`, { state: { product } })
  }

  return (
    <main className="home">
      <div className="container">
        <section className="hero">
          <h2>Welcome to ShopHub</h2>
          <p>Discover amazing products at great prices</p>
        </section>

        <section className="products">
          <h2>Featured Products</h2>
          <div className="product-grid">
            {PRODUCTS.map(product => (
              <ProductCard
                key={product.id}
                {...product}
                onViewDetails={() => handleViewDetails(product)}
              />
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}

export default Home
