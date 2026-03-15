import React from 'react';
import './Contact.css';
import { MapPin, Phone, Clock, ArrowRight } from 'lucide-react';

const Contact = () => {
    return (
        <section className="contact-section" id="contact">
            <div className="container">
                <h2 className="section-title">Visit Our Studio</h2>

                <div className="contact-container">
                    <div className="contact-info">
                        <div className="info-card">
                            <div className="info-icon">
                                <MapPin size={24} />
                            </div>
                            <div className="info-details">
                                <h3>Address</h3>
                                <p>H No 9, Plot No 217, Road No.1<br />Sai Ram Nagar Colony<br />Hyderabad, Telangana</p>
                                <a href="https://maps.google.com/?q=Hyderabad" target="_blank" rel="noreferrer" className="text-link">
                                    Get Directions <ArrowRight size={16} />
                                </a>
                            </div>
                        </div>

                        <div className="info-card">
                            <div className="info-icon">
                                <Phone size={24} />
                            </div>
                            <div className="info-details">
                                <h3>Phone</h3>
                                <p>09347026078</p>
                                <a href="tel:09347026078" className="btn btn-primary btn-sm mt-2">
                                    Call Now
                                </a>
                            </div>
                        </div>

                        <div className="info-card">
                            <div className="info-icon">
                                <Clock size={24} />
                            </div>
                            <div className="info-details">
                                <h3>Working Hours</h3>
                                <p>Open Daily<br />9:00 AM – 9:30 PM</p>
                            </div>
                        </div>
                    </div>

                    <div className="contact-map">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d243647.31604100528!2d78.26795893043812!3d17.412299801129994!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb99daeaebd2c7%3A0xae93b78392bafbc2!2sHyderabad%2C%20Telangana!5e0!3m2!1sen!2sin!4v1654321000000!5m2!1sen!2sin"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen=""
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            title="Studio Location in Hyderabad"
                        ></iframe>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
