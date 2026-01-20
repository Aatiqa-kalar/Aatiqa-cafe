import React, { useState, useContext } from 'react';
import { CartContext } from '../CartContext';

function Header({ searchTerm, setSearchTerm }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { cart, setShowCart } = useContext(CartContext);

  const toggleMenu = () => setMenuOpen(!menuOpen);

  const getTotalItems = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    const menuSection = document.getElementById('menu');
    if (menuSection) {
      menuSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="header">
      <div className="container">
        <div className="logo">
          <span className="logo-icon">☕</span> Aatiqa Cafe
        </div>

        <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
          <a href="#home" onClick={() => setMenuOpen(false)}> Home</a>
          <a href="#about" onClick={() => setMenuOpen(false)}> About</a>
          <a href="#menu" onClick={() => setMenuOpen(false)}> Menu</a>
          <a href="#reviews" onClick={() => setMenuOpen(false)}> Reviews</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}> Contact</a>
      
          <form className="search-form" onSubmit={handleSearch}>
            <input
              type="text"
              placeholder="Search menu..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button type="submit">🔍</button>
          </form>
        </nav>

        <div className="header-actions">
          <button 
            className="cart-btn" 
            onClick={() => setShowCart(true)}
          >
            🛒
            {getTotalItems() > 0 && (
              <span className="cart-count">{getTotalItems()}</span>
            )}
          </button>
          <button className="menu-toggle" onClick={toggleMenu}>☰</button>
        </div>
      </div>
    </header>
  );
}

export default Header;


