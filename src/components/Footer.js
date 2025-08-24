import React from 'react';
import { Link } from 'react-router-dom';
import { 
  FaFacebookF, 
  FaTwitter, 
  FaLinkedinIn, 
  FaInstagram,
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt
} from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>ANG Logistics</h3>
            <p style={{ color: 'var(--grey)', marginBottom: '1rem', lineHeight: '1.6' }}>
              Your trusted partner in logistics and transportation. We deliver excellence 
              in every shipment, ensuring your business moves forward.
            </p>
            <div className="social-icons">
              <a href="https://facebook.com" className="social-icon" aria-label="Facebook" target="_blank" rel="noopener noreferrer">
                <FaFacebookF />
              </a>
              <a href="https://twitter.com" className="social-icon" aria-label="Twitter" target="_blank" rel="noopener noreferrer">
                <FaTwitter />
              </a>
              <a href="https://linkedin.com" className="social-icon" aria-label="LinkedIn" target="_blank" rel="noopener noreferrer">
                <FaLinkedinIn />
              </a>
              <a href="https://instagram.com" className="social-icon" aria-label="Instagram" target="_blank" rel="noopener noreferrer">
                <FaInstagram />
              </a>
            </div>
          </div>
          
          <div className="footer-section">
            <h3>Quick Links</h3>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/services">Services</Link></li>
              <li><Link to="/fleet">Fleet</Link></li>
              <li><Link to="/clients">Clients</Link></li>
              <li><Link to="/careers">Careers</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h3>Services</h3>
            <ul>
              <li><a href="#services">Freight Transport</a></li>
              <li><a href="#services">Warehousing</a></li>
              <li><a href="#services">Cargo Shipping</a></li>
              <li><a href="#services">Supply Chain Solutions</a></li>
              <li><a href="#services">Express Delivery</a></li>
              <li><a href="#services">International Shipping</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h3>Contact Info</h3>
            <div style={{ color: 'var(--grey)' }}>
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: '0.5rem' }}>
                <FaMapMarkerAlt style={{ marginRight: '0.5rem', color: 'var(--accent-orange)' }} />
                <span>123 Logistics Drive<br />Business District, City 12345</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: '0.5rem' }}>
                <FaPhone style={{ marginRight: '0.5rem', color: 'var(--accent-orange)' }} />
                <span>+1 (555) 123-4567</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: '0.5rem' }}>
                <FaEnvelope style={{ marginRight: '0.5rem', color: 'var(--accent-orange)' }} />
                <span>info@anglogistics.com</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; 2024 ANG Logistics. All rights reserved. | Privacy Policy | Terms of Service</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
