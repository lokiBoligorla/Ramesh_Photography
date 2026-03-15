import React from 'react';
import './About.css';
import { Camera, CheckCircle2 } from 'lucide-react';
import rameshPhoto from '../assets/Ramesh.jpeg';

const About = () => {
    return (
        <section className="about-section" id="about">
            <div className="container about-container">
                <div className="about-image-wrapper">
                    <div className="about-image">
                        <img
                            src={rameshPhoto}
                            alt="Ramesh, Professional Photographer"
                        />
                        <div className="experience-badge">
                            <span className="years">10+</span>
                            <span className="text">Years<br />Experience</span>
                        </div>
                    </div>
                </div>

                <div className="about-content">
                    <div className="section-subtitle">
                        <Camera size={20} className="subtitle-icon" />
                        <span>About Ramesh Digital Photo Studio</span>
                    </div>
                    <h2 className="about-title">Every moment deserves to be captured beautifully.</h2>

                    <p className="about-description">
                        Located in Hyderabad, we provide professional photography services with a focus on quality, creativity, and customer satisfaction. Our friendly approach and modern equipment ensure that every client receives the best results.
                    </p>
                    <p className="about-description">
                        With years of experience and dozens of satisfied customers, we are proud to be a trusted choice for photography and photo services in the city.
                    </p>

                    <ul className="feature-list">
                        <li>
                            <CheckCircle2 className="check-icon" size={20} />
                            <span>Professional equipment</span>
                        </li>
                        <li>
                            <CheckCircle2 className="check-icon" size={20} />
                            <span>Creative photography style</span>
                        </li>
                        <li>
                            <CheckCircle2 className="check-icon" size={20} />
                            <span>Friendly and customer-focused service</span>
                        </li>
                        <li>
                            <CheckCircle2 className="check-icon" size={20} />
                            <span>Quick turnaround time</span>
                        </li>
                    </ul>
                </div>
            </div>
        </section>
    );
};

export default About;
