import React, { useState } from 'react';
import { FaTruck, FaWarehouse, FaShip, FaCogs, FaPlane, FaBoxes, FaRocket, FaGlobe } from 'react-icons/fa';

const Services = () => {
  const [activeCategory, setActiveCategory] = useState('domestic');

  const serviceCategories = {
    domestic: {
      title: "Unified Domestic Shipping",
      services: [
        {
          icon: <FaTruck />,
          title: "Freight Transport",
          description: "Automated nationwide shipping at competitive rates with GPS tracking",
          link: "#"
        },
        {
          icon: <FaWarehouse />,
          title: "Warehousing & Fulfillment",
          description: "Strategic warehousing facilities including packaging and shipping",
          link: "#"
        },
        {
          icon: <FaRocket />,
          title: "Express Delivery",
          description: "Fastest local deliveries to multiple destinations same-day",
          link: "#"
        },
        {
          icon: <FaBoxes />,
          title: "Bulk Cargo",
          description: "B2B & bulk shipping across India with competitive pricing",
          link: "#"
        }
      ]
    },
    international: {
      title: "Full-Stack Global Enablement",
      services: [
        {
          icon: <FaShip />,
          title: "International Shipping",
          description: "Cross-border shipping to 50+ countries worldwide",
          link: "#"
        },
        {
          icon: <FaPlane />,
          title: "Air Freight",
          description: "Fast international air cargo for time-sensitive shipments",
          link: "#"
        },
        {
          icon: <FaGlobe />,
          title: "Global Trade Support",
          description: "Cross-border trade enablement with customs handling",
          link: "#"
        },
        {
          icon: <FaCogs />,
          title: "Supply Chain Solutions",
          description: "End-to-end international supply chain management",
          link: "#"
        }
      ]
    }
  };

  return (
    <section id="services" className="section services">
      <div className="container">
        <h2 className="section-title">Our Comprehensive Logistics Solutions</h2>
        <p className="section-subtitle">From local deliveries to global shipping - we've got your business covered</p>
        
        <div className="service-categories">
          <button 
            className={`category-btn ${activeCategory === 'domestic' ? 'active' : ''}`}
            onClick={() => setActiveCategory('domestic')}
          >
            Domestic Services
          </button>
          <button 
            className={`category-btn ${activeCategory === 'international' ? 'active' : ''}`}
            onClick={() => setActiveCategory('international')}
          >
            International Services
          </button>
        </div>

        <div className="services-content">
          <h3 className="category-title">{serviceCategories[activeCategory].title}</h3>
          <div className="services-grid">
            {serviceCategories[activeCategory].services.map((service, index) => (
              <div key={index} className="service-card" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="service-icon">
                  {service.icon}
                </div>
                <h4>{service.title}</h4>
                <p>{service.description}</p>
                <a href={service.link} className="service-link">
                  Learn More →
                </a>
              </div>
            ))}
          </div>
        </div>

        <div className="services-cta">
          <div className="cta-content">
            <h3>Need a Custom Solution?</h3>
            <p>Our logistics experts can design a tailored solution for your specific business needs</p>
            <a href="#contact" className="btn-primary">Get Custom Quote</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
