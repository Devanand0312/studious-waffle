import React from 'react';
import './Footer.css';

const Footer: React.FC = () => {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-content">
                    <div className="footer-section">
                        <h3>Contact Us</h3>
                        <p>Sasurie College of Engineering</p>
                        <p>Vijayamangalam, Tirupur - 638 056</p>
                        <p>Tamilnadu, India</p>
                    </div>
                    <div className="footer-section">
                        <h3>Quick Links</h3>
                        <ul>
                            <li><a href="#">Home</a></li>
                            <li><a href="#">About Us</a></li>
                            <li><a href="#">Courses</a></li>
                        </ul>
                    </div>
                </div>
                <div className="footer-bottom">
                    <p>&copy; 2025 Sasurie College of Engineering. All Rights Reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
