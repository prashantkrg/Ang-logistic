import React, { useEffect } from 'react';
import { placeholderImages } from './PlaceholderImages';

const About = () => {
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('fade-in');
        }
      });
    }, observerOptions);

    const elements = document.querySelectorAll('.about-text h3, .about-text p, .stat-item');
    elements.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="section">
      <div className="container">
        <h2 className="section-title">About ANG Logistics</h2>
        <p className="section-subtitle">Your trusted partner in logistics and transportation</p>
        
        <div className="about-content">
          <div className="about-text">
            <h3>Our Mission</h3>
            <p>
              At ANG Logistics, we are committed to providing exceptional transportation and logistics 
              services that exceed our clients' expectations. We strive to build long-lasting 
              partnerships through reliability, efficiency, and innovative solutions.
            </p>
            
            <h3>Our Vision</h3>
            <p>
              To be the leading logistics company in the region, known for our commitment to excellence, 
              customer satisfaction, and sustainable business practices.
            </p>
            
            <h3>Why Choose Us?</h3>
            <p>
              With over 15 years of experience in the logistics industry, we have built a reputation 
              for delivering goods safely, on time, and cost-effectively. Our team of professionals 
              ensures that every shipment receives the attention it deserves.
            </p>
          </div>
          
          <div className="about-image">
            <img src={placeholderImages.team} alt="Our Team" />
          </div>
        </div>
        
        <div className="stats">
          <div className="stat-item">
            <div className="stat-number">15+</div>
            <div className="stat-label">Years Experience</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">5000+</div>
            <div className="stat-label">Deliveries Made</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">150+</div>
            <div className="stat-label">Happy Clients</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">24/7</div>
            <div className="stat-label">Customer Support</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
