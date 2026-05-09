'use client';

import { useEffect } from 'react';
import Navbar from '@/components/sections/navbar';
import HeroSection from '@/components/sections/hero-section';
import AboutSection from '@/components/sections/about-section';
import PropertiesSection from '@/components/sections/properties-section';
import BuyingProcessSection from '@/components/sections/buying-process-section';
import TestimonialsSection from '@/components/sections/testimonials-section';
import RealEstateToolsSection from '@/components/sections/real-estate-tools-section';
import EMICalculatorSection from '@/components/sections/emi-calculator-section';
import FAQSection from '@/components/sections/faq-section';
import ContactSection from '@/components/sections/contact-section';
import WhatsAppButton from '@/components/sections/whatsapp-button';
import BackToTop from '@/components/sections/back-to-top';
import Footer from '@/components/sections/footer';
import ScrollProgress from '@/components/sections/scroll-progress';
import { TracerProvider } from '@/components/tracer-provider';

// CSS-only scroll reveal observer
function ScrollRevealInit() {
  useEffect(() => {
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

    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return null;
}

export default function Home() {
  return (
    <TracerProvider>
      <div className="min-h-screen flex flex-col">
        <ScrollRevealInit />
        <ScrollProgress />
        <Navbar />

        <main className="flex-1">
          {/* Above the fold - hero is eagerly loaded */}
          <HeroSection />

          {/* Below the fold - using section-lazy for content-visibility */}
          <div className="section-lazy">
            <AboutSection />
          </div>
          <div className="section-lazy">
            <PropertiesSection />
          </div>
          <div className="section-lazy">
            <BuyingProcessSection />
          </div>
          <div className="section-lazy">
            <TestimonialsSection />
          </div>
          <div className="section-lazy">
            <RealEstateToolsSection />
          </div>
          <div className="section-lazy">
            <EMICalculatorSection />
          </div>
          <div className="section-lazy">
            <FAQSection />
          </div>
          <div className="section-lazy">
            <ContactSection />
          </div>
        </main>

        <Footer />
        <WhatsAppButton />
        <BackToTop />
      </div>
    </TracerProvider>
  );
}
