import React from 'react';
import './About.css';

const About: React.FC = () => {
    return (
        <div className="about-page">
            <div className="page-header">
                <div className="container">
                    <h1>About Us</h1>
                    <div className="breadcrumb">Home / About Sasurie</div>
                </div>
            </div>

            <div className="container content-section">
                <div className="about-block">
                    <h2>Our Profile</h2>
                    <p>
                        Sasurie College of Engineering was established in the year 2001 by Ponmudi Muthusamy Gounder Trust, Tirupur.
                        The founder Chairman Sri A.M.Kandaswami, a Philanthropist and Industrialist with a vision to provide world-class
                        technical education to the rural students. The college is located at Vijayamangalam on NH-47.
                    </p>
                </div>

                <div className="about-block">
                    <h2>Our Vision</h2>
                    <p>
                        To develop a centre for technical education and research with a focus on human values and ethics to serve the society.
                    </p>
                </div>

                <div className="about-block">
                    <h2>Our Mission</h2>
                    <ul className="mission-list">
                        <li>To produce innovative professionals with technical competency.</li>
                        <li>To promote research and development activities.</li>
                        <li>To inculcate human values and ethics.</li>
                    </ul>
                </div>

                <div className="about-block">
                    <h2>Quality Policy</h2>
                    <p>
                        We at Sasurie College of Engineering are committed to achieve eminence in teaching and research by providing
                        continual improvement in the quality of education and infrastructure.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default About;
