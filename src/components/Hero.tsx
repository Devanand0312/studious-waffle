import React from 'react';
import './Hero.css';

const Hero: React.FC = () => {
    return (
        <section className="hero">
            <div className="hero-overlay">
                <div className="container">
                    <div className="hero-content">
                        <h1>Welcome to Sasurie College of Engineering</h1>
                        <p>Empowering Future Engineers</p>
                        <button className="btn">Learn More</button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
