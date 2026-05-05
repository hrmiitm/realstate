'use client';

import dynamic from 'next/dynamic';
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
import RecommendationQuiz from '@/components/sections/recommendation-quiz';
import ChatWidget from '@/components/sections/chat-widget';
import WhatsAppButton from '@/components/sections/whatsapp-button';
import CookieConsent from '@/components/sections/cookie-consent';
import BackToTop from '@/components/sections/back-to-top';
import Footer from '@/components/sections/footer';

// Lazy load heavy sections that use WebGL/Three.js or large chart libraries
const GlobeSection = dynamic(() => import('@/components/sections/globe-section'), {
  ssr: false,
  loading: () => <div className="h-[600px] flex items-center justify-center bg-gradient-to-b from-background to-muted/30"><div className="animate-pulse text-muted-foreground">Loading 3D Globe...</div></div>,
});

const NoidaAnalysisSection = dynamic(() => import('@/components/sections/noida-analysis-section'), {
  ssr: false,
  loading: () => <div className="h-[400px] flex items-center justify-center"><div className="animate-pulse text-muted-foreground">Loading Analysis...</div></div>,
});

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
        <div className="contain-paint">
          <GlobeSection />
        </div>
        <div className="contain-paint">
          <NoidaAnalysisSection />
        </div>
        <div className="contain-paint">
          <AboutSection />
        </div>
        <div className="contain-paint">
          <PropertiesSection />
        </div>
        <div className="contain-paint">
          <RecommendationQuiz />
        </div>
        <div className="contain-paint">
          <RecentDealsSection />
        </div>
        <div className="contain-paint">
          <PriceTrendsSection />
        </div>
        <div className="contain-paint">
          <TestimonialsSection />
        </div>
        <div className="contain-paint">
          <CTABanner />
        </div>
        <div className="contain-paint">
          <FAQSection />
        </div>
        <div className="contain-paint">
          <RealEstateToolsSection />
        </div>
        <div className="contain-paint">
          <EMICalculatorSection />
        </div>
        <div className="contain-paint">
          <ContactSection />
        </div>
      </main>
      <Footer />
      <ChatWidget />
      <WhatsAppButton />
      <CookieConsent />
      <BackToTop />
    </div>
  );
}
