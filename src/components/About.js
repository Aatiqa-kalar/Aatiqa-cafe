import React from 'react';

function About() {
  const features = [
    {
      icon: '🌱',
      title: 'Organic Coffee',
      desc: 'Sustainably sourced beans from the finest farms'
    },
    {
      icon: '👨🍳',
      title: 'Expert Baristas', 
      desc: 'Skilled coffee artisans crafting perfection'
    },
    {
      icon: '🏠',
      title: 'Cozy Atmosphere',
      desc: 'Perfect place to relax and unwind'
    },
    {
      icon: '⚡',
      title: 'Fast Service',
      desc: 'Quick and efficient without compromising quality'
    }
  ];

  return (
    <section id="about" className="about">
      <div className="container">
        <h2 className="section-title">📖 Our Story</h2>
        <div className="about-content">
          <p>At Aatiqa Cafe, we believe in the perfect blend of tradition and innovation. Every bean is carefully selected, every cup is crafted with love, and every customer becomes part of our family. ☕💕</p>
          <div className="features">
            {features.map((feature, i) => (
              <div key={i} className="feature">
                <span className="feature-icon">{feature.icon}</span>
                <h3>{feature.title}</h3>
                <p>{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;