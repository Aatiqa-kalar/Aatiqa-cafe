import React from 'react';

const reviews = [
  {
    name: "Emily Rose",
    text: "Absolutely love the coffee! Every sip feels perfect. The atmosphere is so cozy and welcoming. Highly recommend!",
  
  },
  {
    name: "Mia Khalid",
    text: "The pastries are amazing, fresh and delicious. The chocolate croissant is to die for! My favorite café spot!",
    
  },
  {
    name: "Zara Ahmed",
    text: "Cozy place, excellent coffee, and incredibly friendly staff. The baristas really know their craft. I keep coming back!",
  
  }
];

function Reviews() {
  return (
    <section id="reviews" className="reviews-section">
      <div className="container">
        <h2 className="section-title">⭐ What Our Customers Say</h2>
        <div className="reviews-grid">
          {reviews.map((review, index) => (
            <div key={index} className="review-card">
              <img src={review.avatar} alt={review.name} className="review-avatar" />
              <p className="review-text">"{review.text}"</p>
              <p className="review-name">— {review.name}</p>
              <div className="review-stars">⭐⭐⭐⭐⭐</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Reviews;
