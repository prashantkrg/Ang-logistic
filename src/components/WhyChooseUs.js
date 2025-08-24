import React from 'react';
import { FaShieldAlt, FaClock, FaGlobe, FaHandshake, FaTruck, FaWarehouse } from 'react-icons/fa';

const WhyChooseUs = () => {
  const features = [
    {
      icon: <FaShieldAlt />,
      title: "Reliable & Secure",
      description: "Your cargo is safe with our comprehensive insurance and security protocols"
    },
    {
      icon: <FaClock />,
      title: "On-Time Delivery",
      description: "99.5% on-time delivery rate with real-time tracking and updates"
    },
    {
      icon: <FaGlobe />,
      title: "Global Network",
      description: "Worldwide shipping with partnerships across 50+ countries"
    },
    {
      icon: <FaHandshake />,
      title: "24/7 Support",
      description: "Round-the-clock customer support for all your logistics needs"
    },
    {
      icon: <FaTruck />,
      title: "Modern Fleet",
      description: "State-of-the-art vehicles with GPS tracking and climate control"
    },
    {
      icon: <FaWarehouse />,
      title: "Smart Warehousing",
      description: "AI-powered inventory management across multiple locations"
    }
  ];

  return (
    <section className="section why-choose-us">
      <div className="container">
        <h2 className="section-title">Why is ANG Logistics the Trusted Partner for Scaling Your Business?</h2>
        <p className="section-subtitle">
          We're more than a logistics partner. While we excel at simplifying transportation for our clients, 
          our comprehensive solutions drive business growth - streamlining operations from warehousing and shipping 
          to supply chain optimization and global expansion.
        </p>
        
        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card" style={{ animationDelay: `${index * 0.1}s` }}>
              <div className="feature-icon">
                {feature.icon}
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
        
        <div className="cta-section">
          <h3>Ready to Transform Your Logistics?</h3>
          <p>Join 150+ businesses that trust ANG Logistics for their shipping needs</p>
          <a href="#contact" className="btn-primary">Start Your Journey Today</a>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
