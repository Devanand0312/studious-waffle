import React from 'react';
import Hero from '../components/Hero';

const Home: React.FC = () => {
    return (
        <div className="home-page">
            <Hero />
            <section className="section container" style={{ padding: '50px 20px' }}>
                <h2>Welcome to Sasurie</h2>
                <p>
                    Sasurie College of Engineering is a premier institution dedicated to providing high-quality technical education.
                    We strive to create an environment that fosters innovation, creativity, and excellence.
                </p>
            </section>

            <section className="section" style={{ backgroundColor: '#f9f9f9', padding: '50px 0' }}>
                <div className="container">
                    <h2>Our Courses</h2>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
                        <div style={{ background: '#fff', padding: '20px', borderRadius: '5px', boxShadow: '0 2px 5px rgba(0,0,0,0.1)' }}>
                            <h3>Computer Science</h3>
                            <p>Cutting-edge curriculum in software development, AI, and data science.</p>
                        </div>
                        <div style={{ background: '#fff', padding: '20px', borderRadius: '5px', boxShadow: '0 2px 5px rgba(0,0,0,0.1)' }}>
                            <h3>Electronics & Communication</h3>
                            <p>Advanced studies in embedded systems, communication networks, and VLSI.</p>
                        </div>
                        <div style={{ background: '#fff', padding: '20px', borderRadius: '5px', boxShadow: '0 2px 5px rgba(0,0,0,0.1)' }}>
                            <h3>Mechanical Engineering</h3>
                            <p>Comprehensive training in design, manufacturing, and thermal engineering.</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
