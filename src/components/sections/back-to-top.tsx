'use client';

import { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';
import { useTracer } from '@/hooks/use-tracer';

export default function BackToTop() {
  const [visible, setVisible] = useState(false);
  const { trackBackToTop } = useTracer();

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    trackBackToTop(Math.round(window.scrollY));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <button
      onClick={scrollToTop}
      className={`fixed bottom-20 sm:bottom-6 right-16 sm:right-20 z-40 w-10 h-10 rounded-full bg-card border border-border/50 shadow-lg flex items-center justify-center cursor-pointer hover:shadow-xl transition-all duration-300 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
      }`}
      title="Back to top"
      aria-label="Scroll to top"
    >
      <ArrowUp className="w-4 h-4 text-foreground" />
    </button>
  );
}
