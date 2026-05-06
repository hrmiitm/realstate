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
import BuyingProcessSection from '@/components/sections/buying-process-section';
import RecentDealsSection from '@/components/sections/recent-deals-section';
import PriceTrendsSection from '@/components/sections/price-trends-section';
import TestimonialsSection from '@/components/sections/testimonials-section';
import CTABanner from '@/components/sections/cta-banner';
import FAQSection from '@/components/sections/faq-section';
import RealEstateToolsSection from '@/components/sections/real-estate-tools-section';
import EMICalculatorSection from '@/components/sections/emi-calculator-section';
import ContactSection from '@/components/sections/contact-section';
import WhatsAppButton from '@/components/sections/whatsapp-button';
import CookieConsent from '@/components/sections/cookie-consent';
import BackToTop from '@/components/sections/back-to-top';
import Footer from '@/components/sections/footer';
import { Globe as GlobeIcon } from 'lucide-react';

// Error boundary wrapper for heavy sections
class SectionErrorBoundary extends Component<{ children: ReactNode; fallback?: ReactNode; sectionName?: string }, { hasError: boolean; error?: Error }> {
  constructor(props: { children: ReactNode; fallback?: ReactNode; sectionName?: string }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error };
  }

  render() {
    if (this.state.hasError) {
      const isWebGLError = this.state.error?.message?.includes('WebGL') || this.state.error?.message?.includes('THREE') || this.state.error?.message?.includes('gl');
      return this.props.fallback || (
        <div className="py-20 text-center text-muted-foreground">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-amber-100 to-emerald-100 dark:from-amber-900/30 dark:to-emerald-900/30 flex items-center justify-center">
            <span className="text-2xl">{isWebGLError ? '🌍' : '⚠️'}</span>
          </div>
          <p className="text-lg font-medium">
            {isWebGLError ? '3D visualization requires WebGL' : `${this.props.sectionName || 'Section'} could not be loaded`}
          </p>
          <p className="text-sm mt-2 text-muted-foreground/70">
            {isWebGLError ? 'Your browser or device may not support WebGL. Try a modern browser for the full experience.' : 'Please refresh the page to try again.'}
          </p>
        </div>
      );
    }
    return this.props.children;
  }
}

// Static SVG Globe Fallback for when WebGL is unavailable
function GlobeStaticFallback() {
  return (
    <div className="h-[400px] sm:h-[500px] md:h-[600px] flex items-center justify-center bg-gradient-to-b from-gray-950 via-gray-900 to-gray-950 relative overflow-hidden">
      {/* Animated background particles */}
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full animate-pulse"
            style={{
              width: `${Math.random() * 4 + 1}px`,
              height: `${Math.random() * 4 + 1}px`,
              background: i % 2 === 0 ? 'rgba(245,158,11,0.3)' : 'rgba(16,185,129,0.3)',
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 3}s`,
            }}
          />
        ))}
      </div>
      <div className="text-center z-10">
        <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-br from-amber-500/20 to-emerald-500/20 border border-amber-500/30 flex items-center justify-center">
          <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="24" cy="24" r="20" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="4 3" opacity="0.5">
              <animateTransform attributeName="transform" type="rotate" from="0 24 24" to="360 24 24" dur="20s" repeatCount="indefinite"/>
            </circle>
            <circle cx="24" cy="24" r="14" stroke="#10b981" strokeWidth="1" strokeDasharray="3 4" opacity="0.4">
              <animateTransform attributeName="transform" type="rotate" from="360 24 24" to="0 24 24" dur="15s" repeatCount="indefinite"/>
            </circle>
            <circle cx="24" cy="24" r="8" stroke="#f59e0b" strokeWidth="0.8" opacity="0.3"/>
            <circle cx="24" cy="14" r="2" fill="#f59e0b" opacity="0.8">
              <animate attributeName="r" values="2;2.5;2" dur="2s" repeatCount="indefinite"/>
            </circle>
            <circle cx="18" cy="22" r="1.2" fill="#10b981" opacity="0.6"/>
            <circle cx="30" cy="20" r="1.2" fill="#10b981" opacity="0.6"/>
            <circle cx="22" cy="30" r="1.2" fill="#10b981" opacity="0.6"/>
          </svg>
        </div>
        <p className="text-gray-300 font-semibold text-lg mb-1">Global Property Network</p>
        <p className="text-sm text-gray-500 mt-1 max-w-sm mx-auto">Connecting you to premium properties across NCR. Install a modern browser for the interactive 3D experience.</p>
        <div className="flex items-center justify-center gap-3 mt-4">
          {['Noida', 'Gurgaon', 'Faridabad', 'Delhi'].map((city) => (
            <span key={city} className="px-3 py-1 rounded-full text-xs font-medium bg-white/5 border border-white/10 text-gray-400">{city}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

// Globe loading component with amber/emerald gradient animation
function GlobeLoadingState() {
  return (
    <div className="h-[400px] sm:h-[500px] md:h-[600px] flex flex-col items-center justify-center bg-gradient-to-b from-gray-950 via-gray-900 to-gray-950 relative overflow-hidden">
      {/* Animated gradient ring */}
      <div className="w-24 h-24 rounded-full mb-6 relative">
        <div className="absolute inset-0 rounded-full bg-gradient-to-r from-amber-500 via-emerald-500 to-amber-500 animate-spin" style={{ animationDuration: '3s' }} />
        <div className="absolute inset-[3px] rounded-full bg-gray-950" />
        <div className="absolute inset-0 flex items-center justify-center">
          <GlobeIcon className="w-8 h-8 text-amber-500/70" />
        </div>
      </div>
      <p className="text-gray-400 font-medium animate-pulse">Loading 3D Globe...</p>
      <div className="w-32 h-1 rounded-full bg-gray-800 mt-3 overflow-hidden">
        <div className="h-full rounded-full bg-gradient-to-r from-amber-500 to-emerald-500 animate-[loading_1.5s_ease-in-out_infinite]" style={{ width: '40%' }} />
      </div>
      <style dangerouslySetInnerHTML={{ __html: `@keyframes loading { 0% { transform: translateX(-100%); } 100% { transform: translateX(350%); } }` }} />
    </div>
  );
}

// Only WebGL-heavy components use ssr: false with dynamic imports
// Other sections use static imports for reliability with output: 'export'
const GlobeSection = dynamic(() => import('@/components/sections/globe-section').catch(() => {
  return { default: GlobeStaticFallback };
}), {
  ssr: false,
  loading: () => <GlobeLoadingState />,
});

const NoidaAnalysisSection = dynamic(() => import('@/components/sections/noida-analysis-section').catch(() => {
  return { default: () => (
    <div className="h-[300px] flex items-center justify-center">
      <div className="text-center">
        <div className="text-4xl mb-4">📊</div>
        <p className="text-muted-foreground font-medium">Market Analysis</p>
      </div>
    </div>
  )};
}), {
  ssr: false,
  loading: () => (
    <div className="h-[300px] flex items-center justify-center">
      <div className="animate-pulse text-muted-foreground">Loading Analysis...</div>
    </div>
  ),
});

const RecommendationQuiz = dynamic(() => import('@/components/sections/recommendation-quiz'), {
  ssr: false,
  loading: () => (
    <div className="py-20 flex items-center justify-center">
      <div className="animate-pulse text-muted-foreground">Loading Quiz...</div>
    </div>
  ),
});

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <PageLoader />
      <ScrollProgress />
      <Navbar />
      <main className="flex-1">
        {/* Hero: eagerly loaded - above the fold */}
        <HeroSection />

        {/* Below the fold sections - using section-lazy for content-visibility */}
        <div className="section-lazy">
          <MarqueeSection />
        </div>
        <div className="section-lazy">
          <StatsSection />
        </div>
        <SectionErrorBoundary sectionName="Globe">
          <div className="section-lazy">
            <GlobeSection />
          </div>
        </SectionErrorBoundary>
        <SectionErrorBoundary sectionName="Analysis">
          <div className="section-lazy">
            <NoidaAnalysisSection />
          </div>
        </SectionErrorBoundary>
        <div className="section-lazy">
          <AboutSection />
        </div>
        <div className="section-lazy">
          <PropertiesSection />
        </div>
        <div className="section-lazy">
          <BuyingProcessSection />
        </div>
        <SectionErrorBoundary sectionName="Quiz">
          <div className="section-lazy">
            <RecommendationQuiz />
          </div>
        </SectionErrorBoundary>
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
