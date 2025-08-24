import React from 'react';
import { placeholderImages } from './PlaceholderImages';

const Clients = () => {
  const clients = [
    {
      name: "TechCorp Industries",
      logo: placeholderImages.client1
    },
    {
      name: "Global Manufacturing",
      logo: placeholderImages.client2
    },
    {
      name: "Retail Solutions Inc",
      logo: placeholderImages.client3
    },
    {
      name: "Import Export Co",
      logo: placeholderImages.client1
    },
    {
      name: "Construction Materials Ltd",
      logo: placeholderImages.client2
    },
    {
      name: "Food & Beverage Corp",
      logo: placeholderImages.client3
    }
  ];

  const testimonials = [
    {
      text: "ANG Logistics has been our trusted partner for over 5 years. Their reliability and professionalism are unmatched.",
      author: "John Smith, Operations Manager at TechCorp"
    },
    {
      text: "Excellent service and competitive pricing. They always deliver on time and handle our cargo with care.",
      author: "Sarah Johnson, Supply Chain Director at Global Manufacturing"
    },
    {
      text: "The best logistics company we've worked with. Their customer service is outstanding and they go above and beyond.",
      author: "Mike Brown, Logistics Coordinator at Retail Solutions"
    }
  ];

  return (
    <section id="clients" className="section clients">
      <div className="container">
        <h2 className="section-title">Our Clients & Partners</h2>
        <p className="section-subtitle">Trusted by industry leaders across various sectors</p>
        
        <div className="clients-grid">
          {clients.map((client, index) => (
            <div key={index} className="client-item">
              <img src={client.logo} alt={client.name} className="client-logo" />
            </div>
          ))}
        </div>
        
        <div className="testimonials">
          <h3 style={{ textAlign: 'center', margin: '3rem 0 2rem', color: 'var(--primary-blue)' }}>
            What Our Clients Say
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            {testimonials.map((testimonial, index) => (
              <div key={index} style={{ 
                background: 'var(--white)', 
                padding: '2rem', 
                borderRadius: '10px', 
                boxShadow: '0 5px 15px rgba(0,0,0,0.1)',
                textAlign: 'center'
              }}>
                <p style={{ 
                  fontStyle: 'italic', 
                  marginBottom: '1rem', 
                  color: 'var(--grey)',
                  lineHeight: '1.6'
                }}>
                  "{testimonial.text}"
                </p>
                <p style={{ 
                  fontWeight: 'bold', 
                  color: 'var(--primary-blue)' 
                }}>
                  - {testimonial.author}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Clients;
