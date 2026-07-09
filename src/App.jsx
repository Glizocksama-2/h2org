import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ImpactCards from './components/ImpactCards';
import About from './components/About';
import Projects from './components/Projects';
import Gallery from './components/Gallery';
import DonateForm from './components/DonateForm';
import ContactForm from './components/ContactForm';
import StickySubscribeBar from './components/StickySubscribeBar';
import SocialLoginModal from './components/SocialLoginModal';
import Footer from './components/Footer';

export default function App() {
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

  useEffect(() => {
    // Reveal elements on scroll
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    const revealElements = document.querySelectorAll('.reveal');
    revealElements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Navigation */}
      <Navbar onOpenLogin={() => setIsLoginModalOpen(true)} />

      {/* Main Content Sections */}
      <main>
        {/* Hero Section */}
        <Hero />

        {/* Impact Cards */}
        <ImpactCards />

        {/* About Section */}
        <About />

        {/* Projects Section */}
        <Projects />

        {/* Photo Gallery */}
        <Gallery />

        {/* Donation Section */}
        <DonateForm />

        {/* Contact Form Section */}
        <ContactForm />
      </main>

      {/* Footer */}
      <Footer />

      {/* Sticky Subscribe Bar (Slides up on scroll) */}
      <StickySubscribeBar />

      {/* Social Login Modal Popup */}
      <SocialLoginModal 
        isOpen={isLoginModalOpen} 
        onClose={() => setIsLoginModalOpen(false)} 
      />
    </>
  );
}
