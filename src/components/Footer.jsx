import React from 'react';
import './Footer.css';
import { Star, Camera } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="footer-section">
            <div className="container">
                <div className="footer-grid">
                    <div className="footer-brand">
                        <h3 className="footer-logo">Ramesh Digital<br />Photo Studio</h3>
                        <p className="footer-desc">
                            Capturing life's most precious moments with creativity and professionalism in Hyderabad.
                        </p>
                        <div className="footer-trust">
                            <div className="trust-badge">
                                <Star size={16} className="badge-icon" />
                                <span>4.3 Rating</span>
                            </div>
                            <div className="trust-badge">
                                <Camera size={16} className="badge-icon" />
                                <span>60+ Happy Customers</span>
                            </div>
                        </div>
                    </div>

                    <div className="footer-links">
                        <h4 className="footer-heading">Quick Links</h4>
                        <ul>
                            <li><a href="#home">Home</a></li>
                            <li><a href="#about">About</a></li>
                            <li><a href="#services">Services</a></li>
                            <li><a href="#gallery">Gallery</a></li>
                            <li><a href="#contact">Contact</a></li>
                        </ul>
                    </div>

                    <div className="footer-services">
                        <h4 className="footer-heading">Our Services</h4>
                        <ul>
                            <li>Wedding Photography</li>
                            <li>Pre-Wedding Shoots</li>
                            <li>Passport & ID Photos</li>
                            <li>Portrait Photography</li>
                            <li>Event Videography</li>
                        </ul>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; 2026 Ramesh Digital Photo Studio. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
