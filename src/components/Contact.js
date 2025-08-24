import React, { useState } from 'react';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock } from 'react-icons/fa';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: ''
    });
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <h2 className="section-title">Contact Us</h2>
        <p className="section-subtitle">Get in touch for all your logistics needs</p>
        
        <div className="contact-content">
          <div className="contact-info">
            <h3>Get In Touch</h3>
            <p style={{ color: 'var(--grey)', marginBottom: '2rem', lineHeight: '1.6' }}>
              Ready to streamline your logistics? Contact us today for a free consultation 
              and discover how ANG Logistics can help your business grow.
            </p>
            
            <div className="contact-item">
              <FaMapMarkerAlt className="contact-item-icon" />
              <div>
                <h4>Address</h4>
                <p>123 Logistics Drive<br />Business District, City 12345</p>
              </div>
            </div>
            
            <div className="contact-item">
              <FaPhone className="contact-item-icon" />
              <div>
                <h4>Phone</h4>
                <p>+1 (555) 123-4567</p>
              </div>
            </div>
            
            <div className="contact-item">
              <FaEnvelope className="contact-item-icon" />
              <div>
                <h4>Email</h4>
                <p>info@anglogistics.com</p>
              </div>
            </div>
            
            <div className="contact-item">
              <FaClock className="contact-item-icon" />
              <div>
                <h4>Business Hours</h4>
                <p>Monday - Friday: 8:00 AM - 6:00 PM<br />Saturday: 9:00 AM - 4:00 PM<br />Sunday: Closed</p>
              </div>
            </div>
          </div>
          
          <div className="contact-form">
            <h3 style={{ marginBottom: '1.5rem', color: 'var(--primary-blue)' }}>Send us a Message</h3>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Full Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="email">Email Address *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="phone">Phone Number</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="subject">Subject *</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  required
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="message">Message *</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                ></textarea>
              </div>
              
              <button type="submit" className="btn-primary" style={{ width: '100%' }}>
                Send Message
              </button>
            </form>
          </div>
        </div>
        
        {/* Map Section */}
        <div style={{ 
          marginTop: '3rem', 
          textAlign: 'center',
          background: 'var(--light-grey)',
          padding: '2rem',
          borderRadius: '10px'
        }}>
          <h3 style={{ marginBottom: '1rem', color: 'var(--primary-blue)' }}>Find Us</h3>
          <p style={{ color: 'var(--grey)', marginBottom: '1rem' }}>
            Visit our main office and warehouse facility
          </p>
          <div style={{ 
            background: 'var(--grey)', 
            height: '300px', 
            borderRadius: '10px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--white)'
          }}>
            <p>Interactive Map Coming Soon<br />123 Logistics Drive, Business District, City 12345</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
