import React from 'react';
import './PortraitGallery.css';
import { Camera } from 'lucide-react';

import port1 from '../assets/potrait_picutres1.jpg';
import port2 from '../assets/potrait_picutres2.jpg';
import port3 from '../assets/potrait_picutres3.jpg';
import port4 from '../assets/potrait_picutres4.jpg';
import port5 from '../assets/potrait_picutres5.jpg';
import port6 from '../assets/potrait_picutres6.jpg';

const portraits = [
    { id: 1, src: port1, category: 'Personal Portraits', title: 'Authentic Expressions', desc: 'Capturing your true personality.' },
    { id: 2, src: port2, category: 'Event & Functions', title: 'Golden Memories', desc: 'Preserving the excitement and joy of your special functions.' },
    { id: 3, src: port3, category: 'Traditional', title: 'Cultural Elegance', desc: 'Beautifully highlighting traditional events and styling.' },
    { id: 4, src: port4, category: 'Celebrations', title: 'Festive Vibes', desc: 'Vibrant, energetic moments frozen in time.' },
    { id: 5, src: port5, category: 'Portraiture', title: 'Flawless Details', desc: 'High-end lighting and framing for stunning results.' },
    { id: 6, src: port6, category: 'Candid', title: 'Natural Joy', desc: 'The unscripted, beautiful moments.' }
];

const PortraitGallery = () => {
    return (
        <section className="portrait-section" id="portraits">
            <div className="container">
                <div className="portrait-header">
                    <p className="subtitle">
                        <Camera size={18} className="icon-camera" /> Expert Portraiture
                    </p>
                    <h2 className="section-title">Portraits & Functions</h2>
                    <p className="description">
                        From intimate personal portraits to grand traditional functions, we specialize in delivering crisp, emotive, and naturally beautiful photographs that celebrate life’s vibrant milestones.
                    </p>
                </div>

                <div className="portrait-grid">
                    {portraits.map((port) => (
                        <div className="portrait-card" key={port.id}>
                            <div className="portrait-img">
                                <img src={port.src} alt={port.title} loading="lazy" />
                                <div className="category-badge">{port.category}</div>
                            </div>
                            <div className="portrait-info">
                                <h3>{port.title}</h3>
                                <p>{port.desc}</p>
                                <div className="card-line"></div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default PortraitGallery;
