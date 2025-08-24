import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaHome, FaInfoCircle, FaCogs, FaTruck, FaUsers, FaBriefcase, FaPhoneAlt, FaBars, FaTimes } from 'react-icons/fa';
import { placeholderImages } from './PlaceholderImages';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 50;
      setScrolled(isScrolled);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  const scrollToSection = (sectionId) => {
    closeMenu();
    if (location.pathname !== '/') {
      // If not on homepage, navigate to home first then scroll
      window.location.href = `/#${sectionId}`;
      return;
    }
    
    const element = document.getElementById(sectionId);
    if (element) {
      const navbarHeight = 80; // Account for fixed navbar
      const elementPosition = element.offsetTop - navbarHeight;
      
      window.scrollTo({
        top: elementPosition,
        behavior: 'smooth'
      });
    }
  };

  const navigationItems = [
    { id: 'home', label: 'Home', icon: <FaHome />, action: () => scrollToSection('hero') },
    { id: 'about', label: 'About', icon: <FaInfoCircle />, action: () => scrollToSection('about') },
    { id: 'services', label: 'Services', icon: <FaCogs />, action: () => scrollToSection('services') },
    { id: 'fleet', label: 'Fleet', icon: <FaTruck />, action: () => scrollToSection('fleet') },
    { id: 'clients', label: 'Clients', icon: <FaUsers />, action: () => scrollToSection('clients') },
    { id: 'careers', label: 'Careers', icon: <FaBriefcase />, isRoute: true, path: '/careers' },
    { id: 'contact', label: 'Contact', icon: <FaPhoneAlt />, action: () => scrollToSection('contact') }
  ];

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-container">
        <Link to="/" className="nav-logo" onClick={closeMenu}>
          <img src={placeholderImages.logo} alt="ANG Logistics" className="logo" />
          <span className="logo-text">ANG Logistics</span>
        </Link>
        
        <ul className={isOpen ? "nav-menu active" : "nav-menu"}>
          {navigationItems.map((item) => (
            <li key={item.id} className="nav-item">
              {item.isRoute ? (
                <Link 
                  to={item.path} 
                  className="nav-link" 
                  onClick={closeMenu}
                >
                  <span className="nav-icon">{item.icon}</span>
                  <span className="nav-text">{item.label}</span>
                </Link>
              ) : (
                <button 
                  className="nav-link nav-button" 
                  onClick={item.action}
                >
                  <span className="nav-icon">{item.icon}</span>
                  <span className="nav-text">{item.label}</span>
                </button>
              )}
            </li>
          ))}
        </ul>

        <div className="nav-cta">
          <button 
            className="btn-primary nav-cta-btn"
            onClick={() => scrollToSection('contact')}
          >
            Get Quote
          </button>
        </div>
        
        <div className={`nav-toggle ${isOpen ? 'active' : ''}`} onClick={toggleMenu}>
          {isOpen ? <FaTimes /> : <FaBars />}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
