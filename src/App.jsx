import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import KidsPhotography from './components/KidsPhotography';
import MarriageCarousel from './components/MarriageCarousel';
import PortraitGallery from './components/PortraitGallery';
import WhyChooseUs from './components/WhyChooseUs';
import Testimonials from './components/Testimonials';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="app-container" id="home">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <KidsPhotography />
      <MarriageCarousel />
      <PortraitGallery />
      <WhyChooseUs />
      <Testimonials />
      <Gallery />
      <Contact />
      <Footer />

      {/* Sticky Mobile Call Button */}
      <a href="tel:09347026078" className="mobile-call-btn">
        📞 Call Now
      </a>
    </div>
  );
}

export default App;
