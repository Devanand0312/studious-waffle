import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Phone, Mail } from 'lucide-react';
import './Navbar.css';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <header>
      <div className="top-bar">
        <div className="container">
          <div className="contact-info">
            <div className="contact-item">
              <Phone size={16} />
              <span>+91 12345 67890</span>
            </div>
            <div className="contact-item">
              <Mail size={16} />
              <span>info@sasurieengg.com</span>
            </div>
          </div>
          <div className="social-links">
            {/* Social icons placeholder */}
          </div>
        </div>
      </div>
      <nav className="navbar">
        <div className="container">
          <Link to="/" className="logo">
            SASURIE COLLEGE
          </Link>
          <div className="menu-toggle" onClick={toggleMenu}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </div>
          <ul className={`nav-links ${isOpen ? 'active' : ''}`}>
            <li><Link to="/" onClick={() => setIsOpen(false)}>Home</Link></li>
            <li><Link to="/about-us" onClick={() => setIsOpen(false)}>About Us</Link></li>
            <li><Link to="#" onClick={() => setIsOpen(false)}>Courses</Link></li>
            <li><Link to="#" onClick={() => setIsOpen(false)}>Admission</Link></li>
            <li><Link to="#" onClick={() => setIsOpen(false)}>Contact</Link></li>
          </ul>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
