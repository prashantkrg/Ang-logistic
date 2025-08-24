import React from 'react';

const Hero = () => {
  return (
    <section id="hero" className="hero">
      <div className="hero-content">
        <h1>ANG Logistics, Your Partner for Business Empowerment</h1>
        <p>From warehousing to worldwide shipping, we scale your business logistics end-to-end.</p>
        <div className="hero-buttons">
          <a href="#contact" className="btn-primary">Get Started for Free</a>
          <a href="#services" className="btn-secondary-hero">Explore Services</a>
        </div>
        <div className="hero-stats">
          <div className="hero-stat">
            <span className="stat-number">15+</span>
            <span className="stat-text">Years Experience</span>
          </div>
          <div className="hero-stat">
            <span className="stat-number">5000+</span>
            <span className="stat-text">Deliveries Made</span>
          </div>
          <div className="hero-stat">
            <span className="stat-number">150+</span>
            <span className="stat-text">Happy Clients</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
