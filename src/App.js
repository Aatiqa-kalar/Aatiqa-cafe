import React, { useState } from 'react';
import { CartProvider } from './CartContext';
import Header from './components/Header';
import Hero from './components/Hero';
import Slider from './components/Slider';
import About from './components/About';
import Menu from './components/Menu';
import Reviews from './components/Reviews';
import Contact from './components/Contact';
import CartModal from './components/CartModal';

import './App.css';

function App() {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <CartProvider>
      <div className="App">
        <Header searchTerm={searchTerm} setSearchTerm={setSearchTerm} /> 
        <Hero />
        <About />
        <Slider />
        <Menu searchTerm={searchTerm} />
        <Reviews />
        <Contact />
        <CartModal />
      </div>
    </CartProvider>
  );
}

export default App;

