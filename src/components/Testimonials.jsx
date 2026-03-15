import React from 'react';
import './Testimonials.css';
import { Star, Quote } from 'lucide-react';

const reviews = [
    {
        id: 1,
        text: "Very friendly and professional photographer. Listens to your ideas and gives the best solution for better output.",
        author: "Regular Customer",
        rating: 5
    },
    {
        id: 2,
        text: "Good photography and videography at the best price.",
        author: "Happy Client",
        rating: 5
    },
    {
        id: 3,
        text: "Excellent quality work and quick service.",
        author: "Customer Review",
        rating: 5
    },
    {
        id: 4,
        text: "Professional photographer and great experience.",
        author: "Client",
        rating: 5
    }
];

const Testimonials = () => {
    return (
        <section className="testimonials-section">
            <div className="container">
                <h2 className="section-title">What Our Customers Say</h2>

                <div className="testimonials-grid">
                    {reviews.map(review => (
                        <div className="testimonial-card" key={review.id}>
                            <Quote className="quote-icon" size={40} />
                            <div className="stars">
                                {[...Array(review.rating)].map((_, i) => (
                                    <Star key={i} size={18} fill="#D4AF37" color="#D4AF37" />
                                ))}
                            </div>
                            <p className="testimonial-text">"{review.text}"</p>
                            <h4 className="testimonial-author">— {review.author}</h4>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
