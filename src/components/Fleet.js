import React from 'react';
import { placeholderImages } from './PlaceholderImages';

const Fleet = () => {
  const fleetItems = [
    {
      image: placeholderImages.fleet1,
      title: "Heavy Duty Trucks",
      description: "Our fleet of heavy-duty trucks can handle large cargo shipments with maximum efficiency and safety."
    },
    {
      image: placeholderImages.fleet2,
      title: "Medium Freight Vehicles",
      description: "Perfect for medium-sized deliveries, our vehicles are equipped with GPS tracking and climate control."
    },
    {
      image: placeholderImages.fleet3,
      title: "Express Delivery Vans",
      description: "Fast and reliable delivery vans for urgent shipments and last-mile delivery solutions."
    }
  ];

  return (
    <section id="fleet" className="section">
      <div className="container">
        <h2 className="section-title">Our Fleet</h2>
        <p className="section-subtitle">Modern vehicles equipped with the latest technology</p>
        
        <div className="fleet-grid">
          {fleetItems.map((item, index) => (
            <div key={index} className="fleet-item">
              <img src={item.image} alt={item.title} />
              <div className="fleet-info">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Fleet;
