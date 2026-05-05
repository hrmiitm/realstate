'use client';

import { Component, ReactNode } from 'react';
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
import WhatsAppButton from '@/components/sections/whatsapp-button';
import CookieConsent from '@/components/sections/cookie-consent';
import BackToTop from '@/components/sections/back-to-top';
import Footer from '@/components/sections/footer';

// Error boundary wrapper for heavy sections that might fail to load
class SectionErrorBoundary extends Component<{ children: ReactNode; fallback?: ReactNode }, { hasError: boolean }> {
  constructor(props: { children: ReactNode; fallback?: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback || (
        <div className="py-20 text-center text-muted-foreground">
          <p className="text-lg font-medium">This section could not be loaded.</p>
          <p className="text-sm mt-2">Please refresh the page to try again.</p>
        </div>
      );
    }
    return this.props.children;
  }
}

// Lazy load heavy sections that use WebGL/Three.js or large chart libraries
const GlobeSection = dynamic(() => import('@/components/sections/globe-section').catch(() => {
  // Return a fallback component if the globe section fails to load
  return { default: () => (
    <div className="h-[600px] flex items-center justify-center bg-gradient-to-b from-background to-muted/30">
      <div className="text-center">
        <div className="text-4xl mb-4">🌍</div>
        <p className="text-muted-foreground font-medium">3D Globe Visualization</p>
        <p className="text-sm text-muted-foreground/70 mt-1">Available on devices with WebGL support</p>
      </div>
    </div>
  )};
}), {
  ssr: false,
  loading: () => <div className="h-[600px] flex items-center justify-center bg-gradient-to-b from-background to-muted/30"><div className="animate-pulse text-muted-foreground">Loading 3D Globe...</div></div>,
});

const NoidaAnalysisSection = dynamic(() => import('@/components/sections/noida-analysis-section').catch(() => {
  return { default: () => (
    <div className="h-[400px] flex items-center justify-center">
      <div className="text-center">
        <div className="text-4xl mb-4">📊</div>
        <p className="text-muted-foreground font-medium">Market Analysis</p>
        <p className="text-sm text-muted-foreground/70 mt-1">Loading analysis data...</p>
      </div>
    </div>
  )};
}), {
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
        <div className="section-lazy">
          <SectionErrorBoundary>
            <GlobeSection />
          </SectionErrorBoundary>
        </div>
        <div className="section-lazy">
          <SectionErrorBoundary>
            <NoidaAnalysisSection />
          </SectionErrorBoundary>
        </div>
        <div className="section-lazy">
          <AboutSection />
        </div>
        <div className="section-lazy">
          <PropertiesSection />
        </div>
        <div className="section-lazy">
          <RecommendationQuiz />
        </div>
        <div className="section-lazy">
          <RecentDealsSection />
        </div>
        <div className="section-lazy">
          <PriceTrendsSection />
        </div>
        <div className="section-lazy">
          <TestimonialsSection />
        </div>
        <div className="section-lazy">
          <CTABanner />
        </div>
        <div className="section-lazy">
          <FAQSection />
        </div>
        <div className="section-lazy">
          <RealEstateToolsSection />
        </div>
        <div className="section-lazy">
          <EMICalculatorSection />
        </div>
        <div className="section-lazy">
          <ContactSection />
        </div>
      </main>
      <Footer />
      <WhatsAppButton />
      <CookieConsent />
      <BackToTop />
    </div>
  );
}
