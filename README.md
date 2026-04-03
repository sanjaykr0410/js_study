# Ecommerce React App

A modern ecommerce website built with React, TypeScript, and Vite.

## Features

- **Product Listing**: Browse a collection of products with descriptions and prices
- **Product Details**: View detailed information about each product
- **Shopping Cart**: Add/remove items, update quantities, and track cart total
- **Checkout**: Complete order with shipping and payment information
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Modern UI**: Clean and professional user interface with smooth transitions

## Project Structure

```
src/
├── components/           # Reusable React components
│   ├── Header.tsx
│   ├── ProductCard.tsx
│   ├── CartItems.tsx
│   └── CartSummary.tsx
├── pages/               # Page components (routes)
│   ├── Home.tsx
│   ├── ProductDetails.tsx
│   ├── Cart.tsx
│   └── Checkout.tsx
├── context/             # React Context for state management
│   └── CartContext.tsx
├── App.tsx              # Main app component
├── main.tsx             # Entry point
└── index.css            # Global styles
```

## Technologies

- **React 18**: UI library
- **TypeScript**: Type-safe JavaScript
- **Vite**: Fast build tool and development server
- **React Router**: Client-side routing
- **CSS**: Responsive styling

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Features in Detail

### Shopping Cart
- Add products to cart with custom quantities
- View cart summary with subtotal, tax, and total
- Update product quantities or remove items
- Persistent cart management using React Context

### Product Details Page
- Detailed product information
- Product rating and review count
- Quantity selector
- Add to cart confirmation

### Checkout Page
- Collect shipping information
- Payment details form
- Order summary with itemized breakdown
- Order confirmation message

## Customization

### Adding Products

Edit the `PRODUCTS` array in [src/pages/Home.tsx](src/pages/Home.tsx):

```typescript
const PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'Product Name',
    price: 99.99,
    description: 'Product description',
    image: 'https://placeholder-image-url.com'
  },
  // ... more products
]
```

### Styling

Global styles are in [src/index.css](src/index.css). Each component has its own CSS file for modular styling.

## Future Enhancements

- User authentication and profiles
- Product search and filtering
- Product reviews and ratings
- Wishlist functionality
- Order history
- Payment gateway integration
- Admin dashboard

## License

MIT

## Support

For issues or questions, please open an issue on GitHub.
