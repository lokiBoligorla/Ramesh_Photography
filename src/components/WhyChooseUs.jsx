import React from 'react';
import './WhyChooseUs.css';
import { Award, Smile, Zap, IndianRupee, MapPin } from 'lucide-react';

const reasons = [
    {
        icon: <Award size={36} />,
        title: 'Professional Quality',
        description: 'High-end cameras and lenses for sharp, vibrant photos.'
    },
    {
        icon: <Smile size={36} />,
        title: 'Friendly Service',
        description: 'Customers consistently mention the friendly and helpful attitude.'
    },
    {
        icon: <Zap size={36} />,
        title: 'Fast Delivery',
        description: 'Get your photos quickly without compromising quality.'
    },
    {
        icon: <IndianRupee size={36} />,
        title: 'Affordable Pricing',
        description: 'Professional photography at reasonable prices.'
    },
    {
        icon: <MapPin size={36} />,
        title: 'Convenient Location',
        description: 'Easy access in Hyderabad.'
    }
];

const WhyChooseUs = () => {
    return (
        <section className="why-us-section" id="why-us">
            <div className="container">
                <h2 className="section-title">Why Customers Trust Us</h2>

                <div className="why-us-grid">
                    {reasons.map((reason, index) => (
                        <div className="reason-card" key={index}>
                            <div className="reason-icon">
                                {reason.icon}
                            </div>
                            <div className="reason-content">
                                <h3 className="reason-title">{reason.title}</h3>
                                <p className="reason-desc">{reason.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default WhyChooseUs;
