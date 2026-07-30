import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addItem, removeItem, updateQuantity } from './CartSlice';
import './App.css';

const plantsData = [
  {
    id: 1,
    name: "Snake Plant",
    price: 15,
    category: "Air Purifying",
    description: "Easy-care plant that purifies air and tolerates low light conditions.",
    image: "https://images.unsplash.com/photo-1593691509543-c55fb32d8de5?w=300&h=300&fit=crop",
  },
  {
    id: 2,
    name: "Peace Lily",
    price: 25,
    category: "Air Purifying",
    description: "Beautiful flowering plant that removes harmful toxins from the air.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ7rwu4e2ewdacudeLblyxEwPvl99qloD97rtYJWyDVVTumHdRR5kQGxhm-JNxOGcb3oq71bUqjd8JoOvvstimYybv2bD1kf-l5r-ydMQ&s=10",
  },
  {
    id: 3,
    name: "Rubber Plant",
    price: 20,
    category: "Air Purifying",
    description: "Glossy leaves and excellent air purification capabilities.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRHdeEf9hYpHLhcwlqkU3FtE_XRkTT8uNG3iSehPbNyogrFJxmMtkS8GDpWQmKr7ek3eLHt3ldldvIe2XlQiMRYtlhsh-9BjDZGJ3XuD7k&s=10",
  },
  {
    id: 4,
    name: "Lavender",
    price: 18,
    category: "Aromatic",
    description: "Fragrant herb perfect for relaxation and natural aromatherapy.",
    image: "https://images.unsplash.com/photo-1611909023032-2d6b3134ecba?w=300&h=300&fit=crop",
  },
  {
    id: 5,
    name: "Rosemary",
    price: 12,
    category: "Aromatic",
    description: "Culinary herb with a distinctive pine-like fragrance.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQXICQWLZtZWXuGleeD-9fYw_ez6FMUbfpkD1LlOqSq3JvYNyg4dHc43y3xp9hlrm9SSY4aIkTXIE5m4eka0EZQvZ_HpeO3BRQKQWhijQ&s=10",
  },
  {
    id: 6,
    name: "Jasmine",
    price: 22,
    category: "Aromatic",
    description: "Sweet-scented flowering plant that blooms in the evening.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQUhbnAX3oQCo2c8cQiqDVl-cIdrXkAh21nPFB95FEmiHmntTyZ3FU4wUwmQa9HBeof8_yNeFxoXrgRpbzOCQ0cPrerKmkAFXvA4-7qldQ&s=10",
  },
  {
    id: 7,
    name: "Monstera",
    price: 35,
    category: "Tropical",
    description: "Stunning split-leaf plant that makes a bold statement.",
    image: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=300&h=300&fit=crop",
  },
  {
    id: 8,
    name: "Fiddle Leaf Fig",
    price: 45,
    category: "Tropical",
    description: "Large, glossy leaves perfect for modern home decor.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT41XfQttIo_Q_5gq50nFYQSrZU1ROug-eyqO7YxviX8-TKwSH3VChwCTk&s=10",
  },
];

// Componente Landing Page
const LandingPage = ({ onGetStarted }) => {
  return (
    <div className="landing-page">
      <div className="landing-overlay">
        <div className="landing-content">
          <div className="landing-header">
            <div className="leaf-icon">🌿</div>
            <h1 className="company-name">Paradise Nursery</h1>
            <p className="company-description">
              Welcome to Paradise Nursery, where we bring nature's beauty into your home. 
              Discover our carefully curated collection of house plants that purify your air, 
              enhance your space, and bring tranquility to your daily life. From air-purifying 
              champions to aromatic herbs, we have the perfect green companion for every corner of your home.
            </p>
            <button className="get-started-btn" onClick={onGetStarted}>
              Get Started
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Componente Header
const Header = ({ cartCount, onCartClick, onLogoClick, onProductsClick }) => {
  return (
    <header className="header">
      <div className="header-content">
        <div className="logo-section" onClick={onLogoClick}>
          <div className="logo-icon">🌿</div>
          <div className="logo-text">
            <h1>Paradise Nursery</h1>
            <p>Bringing nature home</p>
          </div>
        </div>
        
        <nav className="header-nav">
          <button className="nav-link" onClick={onLogoClick}>Home</button>
          <button className="nav-link" onClick={onProductsClick}>Plants</button>
          <button className="cart-button" onClick={onCartClick}>
            <div className="cart-icon">🛒</div>
            {cartCount > 0 && (
              <span className="cart-count">{cartCount}</span>
            )}
          </button>
        </nav>
      </div>
    </header>
  );
};

// Componente Plant Card
const PlantCard = ({ plant, isInCart, onAddToCart }) => {
  return (
    <div className="plant-card">
      <div className="plant-image-container">
        <img 
          src={plant.image} 
          alt={plant.name} 
          className="plant-image" 
        />
      </div>
      <h3 className="plant-name">{plant.name}</h3>
      <p className="plant-price">${plant.price}</p>
      <p className="plant-description">{plant.description}</p>
      <button
        className={`add-to-cart-btn ${isInCart ? 'added' : ''}`}
        onClick={() => onAddToCart(plant)}
        disabled={isInCart}
      >
        {isInCart ? 'Added to Cart' : 'Add to Cart'}
      </button>
    </div>
  );
};

// Componente Product Listing
const ProductListing = ({ onCartClick, onLogoClick }) => {
  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.items);
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const cartItemIds = cartItems.map(item => item.id);
  
  const categories = [...new Set(plantsData.map(plant => plant.category))];
  
  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
  };
  
  return (
    <div className="product-listing">
      <Header 
        cartCount={cartCount} 
        onCartClick={onCartClick} 
        onLogoClick={onLogoClick}
        onProductsClick={() => {}} // already on products page
      />
      
      <main className="main-content">
        {categories.map(category => (
          <div key={category} className="category-section">
            <h2 className="category-title">{category} Plants</h2>
            <div className="plants-grid">
              {plantsData
                .filter(plant => plant.category === category)
                .map(plant => (
                  <PlantCard
                    key={plant.id}
                    plant={plant}
                    isInCart={cartItemIds.includes(plant.id)}
                    onAddToCart={handleAddToCart}
                  />
                ))}
            </div>
          </div>
        ))}
      </main>
    </div>
  );
};

// Componente Cart Item
const CartItem = ({ item }) => {
  const dispatch = useDispatch();
  const subtotal = item.price * item.quantity;
  
  return (
    <div className="cart-item">
      <div className="cart-item-content">
        <div className="cart-item-info">
          <img src={item.image} alt={item.name} className="cart-item-image" />
          <div className="cart-item-details">
            <h3>{item.name}</h3>
            <p>${item.price} each</p>
          </div>
        </div>
        
        <div className="cart-item-actions">
          <div className="quantity-controls">
            <button
              className="quantity-btn"
              onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }))}
            >
              -
            </button>
            <span className="quantity">{item.quantity}</span>
            <button
              className="quantity-btn"
              onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }))}
            >
              +
            </button>
          </div>
          
          <div className="subtotal">${subtotal}</div>
          
          <button
            className="delete-btn"
            onClick={() => dispatch(removeItem(item.id))}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

// Componente Shopping Cart
const ShoppingCart = ({ onCartClick, onLogoClick, onBackClick }) => {
  const cartItems = useSelector(state => state.cart.items);
  
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalCost = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  
  return (
    <div className="shopping-cart">
      <Header 
        cartCount={totalItems} 
        onCartClick={onCartClick} 
        onLogoClick={onLogoClick}
        onProductsClick={onBackClick}
      />
      
      <main className="cart-content">
        <h2 className="cart-title">Shopping Cart</h2>
        
        {cartItems.length === 0 ? (
          <div className="empty-cart">
            <div className="empty-cart-icon">🛒</div>
            <p>Your cart is empty</p>
            <button className="continue-shopping-btn" onClick={onBackClick}>
              Continue Shopping
            </button>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {cartItems.map(item => (
                <CartItem
                  key={item.id}
                  item={item}
                />
              ))}
            </div>
            
            <div className="cart-summary">
              <div className="summary-row">
                <span>Total Items:</span>
                <span className="summary-value">{totalItems}</span>
              </div>
              <div className="summary-row total">
                <span>Total Cost:</span>
                <span className="summary-value">${totalCost}</span>
              </div>
              
              <div className="cart-buttons">
                <button className="continue-shopping-btn" onClick={onBackClick}>
                  Continue Shopping
                </button>
                <button className="checkout-btn" onClick={() => alert("Coming Soon")}>
                  Checkout
                </button>
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  );
};

// Componente Principal App
const App = () => {
  const [currentPage, setCurrentPage] = useState('landing');
  
  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'landing':
        return (
          <LandingPage 
            onGetStarted={() => setCurrentPage('products')} 
          />
        );
      case 'products':
        return (
          <ProductListing
            onCartClick={() => setCurrentPage('cart')}
            onLogoClick={() => setCurrentPage('landing')}
          />
        );
      case 'cart':
        return (
          <ShoppingCart
            onCartClick={() => setCurrentPage('cart')}
            onLogoClick={() => setCurrentPage('landing')}
            onBackClick={() => setCurrentPage('products')} 
          />
        );
      default:
        return <LandingPage onGetStarted={() => setCurrentPage('products')} />;
    }
  };
  
  return <div className="App">{renderCurrentPage()}</div>;
};

export default App;
