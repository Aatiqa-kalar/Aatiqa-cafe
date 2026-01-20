import React, { useContext, useState } from 'react';
import { CartContext } from '../CartContext';

function CartModal() {
  const { cart, showCart, setShowCart, removeFromCart, updateQuantity, getTotalPrice } = useContext(CartContext);
  const [showPayment, setShowPayment] = useState(false);
  const [paymentData, setPaymentData] = useState({ name: '', email: '', phone: '' });

  if (!showCart) return null;

  const handleCheckout = () => {
    if (cart.length === 0) return;
    setShowPayment(true);
  };

  const handlePayment = (e) => {
    e.preventDefault();
    alert(`🎉 Payment Successful! Thank you ${paymentData.name}! Your order total: $${getTotalPrice()}. We'll contact you at ${paymentData.phone} when your order is ready!`);
    setShowCart(false);
    setShowPayment(false);
    setPaymentData({ name: '', email: '', phone: '' });
  };

  const handleInputChange = (e) => {
    setPaymentData({ ...paymentData, [e.target.name]: e.target.value });
  };

  return (
    <div className="cart-modal-overlay" onClick={() => setShowCart(false)}>
      <div className="cart-modal" onClick={(e) => e.stopPropagation()}>
        <div className="cart-header">
          <h2>{showPayment ? '💳 Payment' : '🛒 Your Cart'}</h2>
          <button className="close-btn" onClick={() => setShowCart(false)}>✕</button>
        </div>
        
        <div className="cart-content">
          {showPayment ? (
            <form onSubmit={handlePayment} className="payment-form">
              <h3>Order Summary</h3>
              <div className="order-summary">
                {cart.map((item, index) => (
                  <div key={index} className="summary-item">
                    <span>{item.name} x{item.quantity}</span>
                    <span>${(parseFloat(item.price.replace('$', '')) * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
                <div className="summary-total">
                  <strong>Total: ${getTotalPrice()}</strong>
                </div>
              </div>
              
              <h3>Contact Information</h3>
              <div className="form-group">
                <input
                  type="text"
                  name="name"
                  placeholder="Full Name"
                  value={paymentData.name}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  value={paymentData.email}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone Number"
                  value={paymentData.phone}
                  onChange={handleInputChange}
                  required
                />
              </div>
              
              <div className="payment-buttons">
                <button type="button" className="back-btn" onClick={() => setShowPayment(false)}>
                  ← Back to Cart
                </button>
                <button type="submit" className="pay-btn">
                  💳 Pay ${getTotalPrice()}
                </button>
              </div>
            </form>
          ) : (
            cart.length === 0 ? (
              <div className="empty-cart">
                <p>🛍️ Your cart is empty</p>
                <p>Add some delicious items from our menu!</p>
              </div>
            ) : (
              <>
                <div className="cart-items">
                  {cart.map((item, index) => (
                    <div key={index} className="cart-item">
                      <div className="item-info">
                        <h4>{item.name}</h4>
                        <p className="item-price">{item.price}</p>
                      </div>
                      <div className="quantity-controls">
                        <button 
                          className="qty-btn"
                          onClick={() => updateQuantity(item.name, item.quantity - 1)}
                        >−</button>
                        <span className="quantity">{item.quantity}</span>
                        <button 
                          className="qty-btn"
                          onClick={() => updateQuantity(item.name, item.quantity + 1)}
                        >+</button>
                      </div>
                      <button 
                        className="remove-btn"
                        onClick={() => removeFromCart(item.name)}
                      >🗑️</button>
                    </div>
                  ))}
                </div>
                
                <div className="cart-footer">
                  <div className="total">
                    <strong>Total: ${getTotalPrice()}</strong>
                  </div>
                  <button className="checkout-btn" onClick={handleCheckout}>
                    🎉 Proceed to Payment
                  </button>
                </div>
              </>
            )
          )}
        </div>
      </div>
    </div>
  );
}

export default CartModal;