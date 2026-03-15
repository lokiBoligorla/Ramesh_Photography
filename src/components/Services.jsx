import React from 'react';
import './Services.css';
import { Camera, Image, Video, Users, User, Printer } from 'lucide-react';

const services = [
    {
        id: 1,
        title: 'Passport & ID Photos',
        description: 'Quick, high-quality passport photos ready in minutes.',
        icon: <Camera size={32} />,
        price: 'Starting ₹100'
    },
    {
        id: 2,
        title: 'Wedding Photography',
        description: 'Capture every emotion and special moment of your big day.',
        icon: <Image size={32} />,
        price: 'Starting ₹5000'
    },
    {
        id: 3,
        title: 'Videography Services',
        description: 'Professional video coverage for weddings and events.',
        icon: <Video size={32} />
    },
    {
        id: 4,
        title: 'Pre-Wedding Shoots',
        description: 'Beautiful outdoor and studio pre-wedding photography.',
        icon: <Users size={32} />
    },
    {
        id: 5,
        title: 'Portrait Photography',
        description: 'Personal, family, and professional portrait photos.',
        icon: <User size={32} />
    },
    {
        id: 6,
        title: 'Photo Printing & Editing',
        description: 'High-quality prints and professional photo editing.',
        icon: <Printer size={32} />
    }
];

const Services = () => {
    return (
        <section className="services-section" id="services">
            <div className="container">
                <h2 className="section-title">Our Photography Services</h2>

                <div className="services-grid">
                    {services.map(service => (
                        <div className="service-card" key={service.id}>
                            <div className="service-icon-wrapper">
                                {service.icon}
                            </div>
                            <h3 className="service-title">{service.title}</h3>
                            <p className="service-desc">{service.description}</p>
                            {service.price && (
                                <div className="service-price">{service.price}</div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
