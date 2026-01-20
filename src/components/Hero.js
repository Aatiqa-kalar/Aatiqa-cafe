import React from 'react';

function Hero() {
  return (
    <section id="home" className="hero">
      <video
        className="hero-video"
        autoPlay
        loop
        muted
        playsInline
      >
        <source src="/images/hero-bg.mp4" type="video/mp4" />
      </video>

      <div className="hero-overlay"></div>

      <div className="hero-content">
        <div className="hero-animation">
          <h1 className="hero-title"> Welcome to Aatiqa Cafe </h1>
          <p className="hero-subtitle"> Where every cup tells a story </p>
          <div className="hero-buttons">
            <a href="#menu" className="btn btn-primary">
              🍽️ View Menu
            </a>
            <a href="#contact" className="btn btn-secondary">
              📍 Visit Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
