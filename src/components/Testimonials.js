import React, { useState, useEffect } from 'react';
import { FaStar, FaQuoteLeft, FaArrowLeft, FaArrowRight } from 'react-icons/fa';

const Testimonials = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: "Rajesh Kumar",
      company: "TechnoTraders Pvt Ltd",
      rating: 5,
      text: "ANG Logistics transformed our supply chain completely. Their AI-powered tracking and seamless delivery network helped us reduce costs by 30% while improving customer satisfaction.",
      image: "R",
      shipments: "5000+ shipments"
    },
    {
      id: 2,
      name: "Priya Sharma", 
      company: "Fashion Forward",
      rating: 5,
      text: "The speed and reliability of ANG Logistics is unmatched. Our customers love the real-time tracking, and we've seen a 40% increase in repeat orders since switching to their platform.",
      image: "P",
      shipments: "3500+ shipments"
    },
    {
      id: 3,
      name: "Mohammed Ali",
      company: "Global Exports Hub",
      rating: 5,
      text: "International shipping became so much easier with ANG Logistics. Their customs handling and documentation support saved us countless hours and helped us expand to 15 new countries.",
      image: "M",
      shipments: "8000+ shipments"
    },
    {
      id: 4,
      name: "Sneha Patel",
      company: "EcoFriendly Products",
      rating: 5,
      text: "Outstanding service and competitive pricing. ANG Logistics helped us scale from 100 to 10,000 monthly deliveries without any hassle. Their warehousing solutions are top-notch.",
      image: "S",
      shipments: "12000+ shipments"
    }
  ];

  const stats = [
    { number: "50,000+", label: "Happy Customers" },
    { number: "1M+", label: "Deliveries Made" },
    { number: "99.5%", label: "On-Time Delivery" },
    { number: "24/7", label: "Customer Support" }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [testimonials.length]);

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="testimonials section">
      <div className="container">
        <div className="testimonials-header">
          <h2 className="section-title">Voices of Our Partners</h2>
          <p className="section-subtitle">Discover how businesses across India are growing with ANG Logistics</p>
        </div>

        <div className="testimonials-content">
          <div className="testimonial-card">
            <div className="quote-icon">
              <FaQuoteLeft />
            </div>
            
            <div className="rating">
              {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                <FaStar key={i} className="star" />
              ))}
            </div>

            <p className="testimonial-text">
              "{testimonials[currentTestimonial].text}"
            </p>

            <div className="testimonial-author">
              <div className="author-avatar">
                {testimonials[currentTestimonial].image}
              </div>
              <div className="author-info">
                <h4>{testimonials[currentTestimonial].name}</h4>
                <p>{testimonials[currentTestimonial].company}</p>
                <span className="shipments">{testimonials[currentTestimonial].shipments}</span>
              </div>
            </div>

            <div className="testimonial-controls">
              <button onClick={prevTestimonial} className="control-btn">
                <FaArrowLeft />
              </button>
              <div className="dots">
                {testimonials.map((_, index) => (
                  <span 
                    key={index}
                    className={`dot ${index === currentTestimonial ? 'active' : ''}`}
                    onClick={() => setCurrentTestimonial(index)}
                  ></span>
                ))}
              </div>
              <button onClick={nextTestimonial} className="control-btn">
                <FaArrowRight />
              </button>
            </div>
          </div>

          <div className="testimonials-stats">
            <h3>Trusted by thousands of businesses</h3>
            <div className="stats-grid">
              {stats.map((stat, index) => (
                <div key={index} className="stat-item">
                  <div className="stat-number">{stat.number}</div>
                  <div className="stat-label">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="testimonials-cta">
          <h3>Ready to join thousands of satisfied customers?</h3>
          <p>Start your journey with ANG Logistics today and experience the difference</p>
          <div className="cta-buttons">
            <a href="#contact" className="btn-primary">Get Started Now</a>
            <a href="#services" className="btn-secondary">View Our Services</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
