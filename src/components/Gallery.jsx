import React from 'react';
import './Gallery.css';

const galleryImages = [
    { id: 1, src: 'https://images.unsplash.com/photo-1519741497674-611481863552?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', alt: 'Wedding Photos', title: 'Wedding Photography' },
    { id: 2, src: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', alt: 'Studio Portraits', title: 'Studio Portraits' },
    { id: 3, src: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', alt: 'Passport Photos', title: 'Professional IDs' },
    { id: 4, src: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', alt: 'Outdoor Shoots', title: 'Outdoor Shoots' },
    { id: 5, src: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', alt: 'Event Photography', title: 'Event Coverage' },
    { id: 6, src: 'https://images.unsplash.com/photo-1620286885375-9275a5cb33a1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', alt: 'Indian Family Portrait', title: 'Family Portraits' },
];

const Gallery = () => {
    return (
        <section className="gallery-section" id="gallery">
            <div className="container">
                <h2 className="section-title">Our Work</h2>

                <div className="photo-grid">
                    {galleryImages.map(img => (
                        <div className="gallery-item" key={img.id}>
                            <img src={img.src} alt={img.alt} loading="lazy" />
                            <div className="gallery-overlay">
                                <h3>{img.title}</h3>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Gallery;
