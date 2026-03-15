import React, { useState, useEffect } from 'react';
import './Navbar.css';
import { Camera, Menu, X } from 'lucide-react';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    // Handle scroll effect for glassmorphism
    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const toggleMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
    };

    const closeMenu = () => {
        setIsMobileMenuOpen(false);
    };

    return (
        <nav className={`navbar ${isScrolled ? 'nav-scrolled' : ''}`}>
            <div className="container nav-container">

                {/* Brand Logo & Name */}
                <a href="#home" className="nav-brand" onClick={closeMenu}>
                    <div className="logo-icon-wrapper">
                        <Camera size={24} className="nav-logo-icon" />
                    </div>
                    <div className="nav-brand-text">
                        <span className="brand-name">RAMESH DIGITAL</span>
                        <span className="brand-sub">PHOTO STUDIO</span>
                    </div>
                </a>

                {/* Desktop Navigation */}
                <ul className="nav-links">
                    <li><a href="#home">Home</a></li>
                    <li><a href="#about">About</a></li>
                    <li><a href="#services">Services</a></li>
                    <li><a href="#kids-photography">Kids</a></li>
                    <li><a href="#marriage-photography">Wedding</a></li>
                    <li><a href="#portraits">Portraits</a></li>
                    <li><a href="#gallery">Gallery</a></li>
                </ul>

                {/* CTA Button */}
                <div className="nav-cta">
                    <a href="#contact" className="btn btn-primary nav-btn">Contact Us</a>
                </div>

                {/* Mobile Menu Toggle */}
                <button className="mobile-menu-btn" onClick={toggleMenu} aria-label="Toggle Menu">
                    {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                </button>

            </div>

            {/* Mobile Navigation Dropdown */}
            <div className={`mobile-nav ${isMobileMenuOpen ? 'open' : ''}`}>
                <ul className="mobile-nav-links">
                    <li><a href="#home" onClick={closeMenu}>Home</a></li>
                    <li><a href="#about" onClick={closeMenu}>About</a></li>
                    <li><a href="#services" onClick={closeMenu}>Services</a></li>
                    <li><a href="#kids-photography" onClick={closeMenu}>Kids Photography</a></li>
                    <li><a href="#marriage-photography" onClick={closeMenu}>Marriage & Wedding</a></li>
                    <li><a href="#portraits" onClick={closeMenu}>Portraits & Events</a></li>
                    <li><a href="#gallery" onClick={closeMenu}>Gallery</a></li>
                    <li><a href="#contact" onClick={closeMenu} className="mobile-nav-cta">Contact Us</a></li>
                </ul>
            </div>
        </nav>
    );
};

export default Navbar;
