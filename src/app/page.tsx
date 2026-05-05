'use client';

import Navbar from '@/components/sections/navbar';
import HeroSection from '@/components/sections/hero-section';
import StatsSection from '@/components/sections/stats-section';
import AboutSection from '@/components/sections/about-section';
import PropertiesSection from '@/components/sections/properties-section';
import RecentDealsSection from '@/components/sections/recent-deals-section';
import TestimonialsSection from '@/components/sections/testimonials-section';
import CTABanner from '@/components/sections/cta-banner';
import ContactSection from '@/components/sections/contact-section';
import ChatWidget from '@/components/sections/chat-widget';
import WhatsAppButton from '@/components/sections/whatsapp-button';
import Footer from '@/components/sections/footer';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <StatsSection />
        <AboutSection />
        <PropertiesSection />
        <RecentDealsSection />
        <TestimonialsSection />
        <CTABanner />
        <ContactSection />
      </main>
      <Footer />
      <ChatWidget />
      <WhatsAppButton />
    </div>
  );
}
