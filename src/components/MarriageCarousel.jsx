import React, { useState, useEffect } from 'react';
import './MarriageCarousel.css';
import { Heart } from 'lucide-react';

import marriage1 from '../assets/marriage.jpg';
import marriage2 from '../assets/marriage1.jpg';
import marriage3 from '../assets/marriage3.jpg';
import marriage4 from '../assets/marriage4.jpg';
import marriage5 from '../assets/marrige4.jpg';
import marriage6 from '../assets/marriage5.jpg';

const marriageImages = [
    { src: marriage1, title: 'The Sacred Vows', desc: 'Capturing the purity and emotion of the moment you say "I do."' },
    { src: marriage2, title: 'A Lifetime of Love', desc: 'Beautifully preserving the timeless elegance of your special day.' },
    { src: marriage3, title: 'Joyful Celebrations', desc: 'Every smile, every tear, beautifully caught in the perfect frame.' },
    { src: marriage4, title: 'Bridal Elegance', desc: 'Highlighting the breathtaking beauty and grace of the bride.' },
    { src: marriage5, title: 'Unbreakable Bonds', desc: 'The subtle moments that speak volumes of your eternal connection.' },
    { src: marriage6, title: 'A Fairy Tale Beginning', desc: 'Starting your forever story with cinematic and majestic photography.' }
];

const MarriageCarousel = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

    // Auto-scroll the carousel every 4 seconds
    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentIndex((prevIndex) => (prevIndex + 1) % marriageImages.length);
        }, 4000);
        return () => clearInterval(timer);
    }, []);

    const handleDotClick = (index) => {
        setCurrentIndex(index);
    };

    return (
        <section className="marriage-section" id="marriage-photography">
            <div className="container">
                <div className="marriage-header">
                    <h2 className="section-title">Eternal Wedding Moments</h2>
                    <p className="marriage-subtitle">
                        <Heart size={18} fill="#ff4d6d" color="#ff4d6d" />
                        We don't just take photographs; we capture the timeless essence of your love story.
                        <Heart size={18} fill="#ff4d6d" color="#ff4d6d" />
                    </p>
                </div>

                <div className="carousel-container">
                    <div className="carousel-track" style={{ transform: `translateX(-${currentIndex * 100}%)` }}>
                        {marriageImages.map((image, index) => (
                            <div className="carousel-slide" key={index}>
                                <img src={image.src} alt={`Wedding moment ${index + 1}`} />
                                <div className="carousel-overlay">
                                    <div className="carousel-text">
                                        <h3>{image.title}</h3>
                                        <p>{image.desc}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="carousel-dots">
                        {marriageImages.map((_, index) => (
                            <button
                                key={index}
                                className={`dot ${index === currentIndex ? 'active' : ''}`}
                                onClick={() => handleDotClick(index)}
                                aria-label={`Go to slide ${index + 1}`}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default MarriageCarousel;
