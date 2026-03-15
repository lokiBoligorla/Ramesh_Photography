import React from 'react';
import './KidsPhotography.css';
import { Sparkles } from 'lucide-react';

import kid1 from '../assets/kid1.jpg';
import kid2 from '../assets/kid2.jpg';
import kid3 from '../assets/kid3.jpg';
import kid4 from '../assets/kid4.jpg';
import kid5 from '../assets/kid5.jpg';
const KidsPhotography = () => {
    return (
        <section className="kids-section" id="kids-photography">
            <div className="container">
                <div className="kids-header">
                    <h2 className="section-title">Magical Kids Photography</h2>
                    <p className="kids-subtitle">
                        <Sparkles size={20} className="sparkle-icon" />
                        Preserving the innocence, joy, and fleeting moments of childhood.
                        <Sparkles size={20} className="sparkle-icon" />
                    </p>
                </div>

                <div className="kids-content">
                    <div className="kids-text">
                        <h3>Capturing Little Wonders</h3>
                        <p>
                            Childhood is a fleeting, magical time filled with innocent smiles, boundless energy, and beautiful milestones. Our specialized kids photography sessions are designed to capture your child's true personality in a fun, relaxed, and safe environment.
                        </p>
                        <p>
                            Whether it's a playful outdoor shoot, a creative themed studio session, or a beautiful first birthday smash-cake celebration, we ensure every photograph tells a heartwarming story you will cherish forever.
                        </p>
                        <ul className="kids-features">
                            <li>🎈 Themed Studio Setups</li>
                            <li>🧸 Safe & Relaxed Environment</li>
                            <li>🎨 Creative Props & Wardrobe Guidance</li>
                            <li>✨ High-Resolution Retouched Portraits</li>
                        </ul>
                    </div>

                    <div className="kids-gallery-grid">
                        <div className="kids-img-wrapper item-1">
                            <img src={kid1} alt="Kids Photography - Joyful Moments" />
                            <div className="kids-img-overlay bg-overlay-1"><span>Joyful Moments</span></div>
                        </div>
                        <div className="kids-img-wrapper item-2">
                            <img src={kid2} alt="Kids Photography - Themed Shoots" />
                            <div className="kids-img-overlay bg-overlay-2"><span>Themed Shoots</span></div>
                        </div>
                        <div className="kids-img-wrapper item-3">
                            <img src={kid3} alt="Kids Photography - Pure Innocence" />
                            <div className="kids-img-overlay bg-overlay-3"><span>Pure Innocence</span></div>
                        </div>
                        <div className="kids-img-wrapper item-4">
                            <img src={kid4} alt="Kids Photography - Beautiful Portraits" />
                            <div className="kids-img-overlay bg-overlay-4"><span>Beautiful Portraits</span></div>
                        </div>
                        <div className="kids-img-wrapper item-5">
                            <img src={kid5} alt="Kids Photography - Magical Memories" />
                            <div className="kids-img-overlay bg-overlay-5"><span>Magical Memories</span></div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default KidsPhotography;
