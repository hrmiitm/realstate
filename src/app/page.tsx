'use client';

import PageLoader from '@/components/sections/page-loader';
import Navbar from '@/components/sections/navbar';
import ScrollProgress from '@/components/sections/scroll-progress';
import HeroSection from '@/components/sections/hero-section';
import MarqueeSection from '@/components/sections/marquee-section';
import StatsSection from '@/components/sections/stats-section';
import AboutSection from '@/components/sections/about-section';
import PropertiesSection from '@/components/sections/properties-section';
import RecentDealsSection from '@/components/sections/recent-deals-section';
import PriceTrendsSection from '@/components/sections/price-trends-section';
import TestimonialsSection from '@/components/sections/testimonials-section';
import CTABanner from '@/components/sections/cta-banner';
import FAQSection from '@/components/sections/faq-section';
import EMICalculatorSection from '@/components/sections/emi-calculator-section';
import RealEstateToolsSection from '@/components/sections/real-estate-tools-section';
import ContactSection from '@/components/sections/contact-section';
import GlobeSection from '@/components/sections/globe-section';
import NoidaAnalysisSection from '@/components/sections/noida-analysis-section';
import RecommendationQuiz from '@/components/sections/recommendation-quiz';
import ChatWidget from '@/components/sections/chat-widget';
import WhatsAppButton from '@/components/sections/whatsapp-button';
import CookieConsent from '@/components/sections/cookie-consent';
import BackToTop from '@/components/sections/back-to-top';
import Footer from '@/components/sections/footer';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <PageLoader />
      <ScrollProgress />
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <MarqueeSection />
        <StatsSection />
        <GlobeSection />
        <NoidaAnalysisSection />
        <AboutSection />
        <PropertiesSection />
        <RecommendationQuiz />
        <RecentDealsSection />
        <PriceTrendsSection />
        <TestimonialsSection />
        <CTABanner />
        <FAQSection />
        <RealEstateToolsSection />
        <EMICalculatorSection />
        <ContactSection />
      </main>
      <Footer />
      <ChatWidget />
      <WhatsAppButton />
      <CookieConsent />
      <BackToTop />
    </div>
  );
}
