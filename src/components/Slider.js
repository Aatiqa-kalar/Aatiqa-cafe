import React, { useState, useEffect } from "react";
import "../App.css";

const slides = [
  {
    title: "Freshly Brewed Coffee",
    subtitle: "Start your day with perfect taste",
    image: "/images/cold.jpg",
  },
  {
    title: "Delicious Desserts",
    subtitle: "Sweet moments made fresh",
    image: "/images/cross.jpg",
  },
  {
    title: "Cozy Cafe Vibes",
    subtitle: "Relax • Sip • Enjoy",
    image: "/images/hero-bg.jpg",
  },
];

function Slider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="slider">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`slide ${index === current ? "active" : ""}`}
          style={{ backgroundImage: `url(${slide.image})` }}
        >
          <div className="slide-overlay"></div>

          <div className="slide-content">
            <h2>{slide.title}</h2>
            <p>{slide.subtitle}</p>
          </div>
        </div>
      ))}

      <button
        className="slider-btn prev"
        onClick={() =>
          setCurrent((current - 1 + slides.length) % slides.length)
        }
      >
        ❮
      </button>

      <button
        className="slider-btn next"
        onClick={() => setCurrent((current + 1) % slides.length)}
      >
        ❯
      </button>
    </section>
  );
}

export default Slider;

