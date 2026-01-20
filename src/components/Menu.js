import React, { useState, useContext } from 'react';
import { CartContext } from '../CartContext';

function Menu({ searchTerm }) {
  const [category, setCategory] = useState('coffee');
  const [showNotification, setShowNotification] = useState(false);
  const [addedItem, setAddedItem] = useState('');
  const { addToCart } = useContext(CartContext);

  const items = {
    coffee: [
      { name: 'Signature Espresso', price: '$3.50', desc: 'Rich, bold, and perfectly balanced', image: '/images/espresso.jpg' },
      { name: 'Vanilla Latte', price: '$4.75', desc: 'Smooth espresso with vanilla sweetness', image: '/images/vani.jpg' },
      { name: 'Caramel Macchiato', price: '$5.25', desc: 'Layered perfection with caramel drizzle', image: '/images/car.jpg' },
      { name: 'Cold Brew', price: '$4.00', desc: 'Smooth, refreshing, and energizing', image: '/images/cold.jpg' },
      { name: 'Macchiato', price: '$5.00', desc: 'milk foam mix with coffee, and refreshing', image: '/images/moho.jpg' },
      { name: 'American', price: '$3.50', desc: 'water mix with Coffee,and perfectly balanced', image: '/images/americano.jpg' }
    ],
    pastries: [
      { name: 'Chocolate Croissant', price: '$3.25', desc: 'Buttery pastry with rich chocolate', image: '/images/choco.jpg'},
      { name: 'Blueberry Muffin', price: '$2.75', desc: 'Fresh baked with real blueberries', image: '/images/blue.jpg' },
      { name: 'Cinnamon Roll', price: '$3.50', desc: 'Warm, gooey, and irresistible', image: '/images/roll.jpg' },
      { name: 'Macaron', price: '$4.50', desc: 'Flavorful, sweet, and delicious', image: '/images/macaron.jpg' },
      { name: 'Croissant', price: '$2.50', desc: 'Warm, plain, and irresistible', image: '/images/cross.jpg' },
      { name: 'Crepe', price: '$1.50', desc: 'Warm, layered, perfection with drizzle', image: '/images/crepe.jpg' }
    ]
  };

  const filteredItems = items[category].filter(item =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddToCart = (item) => {
    addToCart(item);
    setAddedItem(item.name);
    setShowNotification(true);
    setTimeout(() => setShowNotification(false), 2000);
  };

  return (
    <section id="menu" className="menu">
      <div className="container">
        <h2 className="section-title">🍽️ Our Menu</h2>
        
        {showNotification && (
          <div className="notification">
            ✅ {addedItem} added to cart!
          </div>
        )}
        
        <div className="menu-categories">
          <button 
            className={category === 'coffee' ? 'category-btn active' : 'category-btn'}
            onClick={() => setCategory('coffee')}
          >
            ☕ Coffee
          </button>
          <button 
            className={category === 'pastries' ? 'category-btn active' : 'category-btn'}
            onClick={() => setCategory('pastries')}
          >
            🥐 Pastries
          </button>
        </div>
        
        <div className="menu-grid">
          {filteredItems.length > 0 ? (
            filteredItems.map((item, index) => (
              <div key={index} className="menu-item">
                <div className="menu-item-image">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="menu-image"
                  />
                  <div className="image-overlay">
                    <button 
                      className="add-to-cart-btn"
                      onClick={() => handleAddToCart(item)}
                    >
                      🛒 Add to Cart
                    </button>
                  </div>
                </div>
                <div className="menu-item-content">
                  <div className="menu-item-header">
                    <h3>{item.name}</h3>
                    <span className="price">{item.price}</span>
                  </div>
                  <p className="description">{item.desc}</p>
                </div>
              </div>
            ))
          ) : (
            <div className="no-results">
              <p>🔍 No items found for "{searchTerm}" Please look in othere section</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default Menu;

