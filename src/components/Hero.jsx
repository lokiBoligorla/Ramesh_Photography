import React from 'react';
import './Hero.css';
import { Phone, Calendar } from 'lucide-react';

const Hero = () => {
    return (
        <section className="hero-section">
            <div className="hero-overlay"></div>
            <div className="container hero-content">
                <h1 className="hero-headline">
                    Capture Your Precious Moments with Professional Photography
                </h1>
                <p className="hero-subtext">
                    Trusted photography studio in Hyderabad delivering high-quality photos, fast service, and a friendly experience. Rated 4.3★ by 60+ happy customers.
                </p>
                <div className="hero-cta-group">
                    <a href="tel:09347026078" className="btn btn-primary">
                        <Phone size={20} /> Call Now
                    </a>
                    <a href="#contact" className="btn btn-secondary">
                        <Calendar size={20} /> Book Your Shoot
                    </a>
                </div>

                <div className="trust-indicators">
                    <div className="trust-item">
                        <span className="trust-icon">⭐</span>
                        <span>4.3 Rating</span>
                    </div>
                    <div className="trust-item">
                        <span className="trust-icon">📸</span>
                        <span>Professional Equipment</span>
                    </div>
                    <div className="trust-item">
                        <span className="trust-icon">⚡</span>
                        <span>Quick Delivery</span>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
