'use client';

import { Phone, MessageCircle, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ctaContent from '@content/cta-banner.json';
import siteConfig from '@content/site.json';
import { getWhatsAppUrl, getEmailUrl } from '@/lib/content-helpers';
import { getIcon } from '@/lib/icon-map';

export default function CTABanner() {
  const scrollToContact = () => {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="py-16 sm:py-24 relative overflow-hidden">
      {/* Clean gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-amber-50 via-amber-100/40 to-emerald-50 dark:from-amber-950/30 dark:via-amber-900/20 dark:to-emerald-950/20" />

      {/* Subtle dot pattern */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: 'radial-gradient(circle, oklch(0.55 0.15 50) 1px, transparent 1px)',
        backgroundSize: '32px 32px',
      }} />

      <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="reveal">
          {/* Badge */}
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300 text-sm font-medium mb-6 border border-amber-200/50 dark:border-amber-800/50">
            {ctaContent.badgeText}
          </span>

          {/* Headline */}
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
            {ctaContent.headline.split(' ').slice(0, -2).join(' ')}{' '}
            <span className="gradient-text">{ctaContent.headline.split(' ').slice(-2).join(' ')}</span>
          </h2>

          {/* Subtitle */}
          <p className="text-muted-foreground max-w-xl mx-auto mb-8 leading-relaxed">
            {ctaContent.subtitle}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap justify-center gap-3">
            {ctaContent.buttons.map((btn) => {
              const BtnIcon = getIcon(btn.iconName);
              if (btn.action === 'scrollToContact') {
                return (
                  <Button
                    key={btn.text}
                    onClick={scrollToContact}
                    size="lg"
                    className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white shadow-lg shadow-amber-500/20 rounded-full px-7 h-11"
                  >
                    <BtnIcon className="w-4 h-4 mr-2" />
                    {btn.text}
                  </Button>
                );
              }
              if (btn.action === 'openWhatsApp') {
                return (
                  <a key={btn.text} href={getWhatsAppUrl("Hi Abhijeet, I'm interested in your properties", siteConfig.whatsapp)} target="_blank" rel="noopener noreferrer">
                    <Button
                      variant="outline"
                      size="lg"
                      className="border-emerald-300 dark:border-emerald-700 hover:bg-emerald-50 dark:hover:bg-emerald-900/20 text-emerald-700 dark:text-emerald-300 rounded-full px-7 h-11"
                    >
                      <BtnIcon className="w-4 h-4 mr-2" />
                      {btn.text}
                    </Button>
                  </a>
                );
              }
              if (btn.action === 'openEmail') {
                return (
                  <a key={btn.text} href={getEmailUrl('Property Inquiry', "Hi Abhijeet,\n\nI'm interested in your properties. Could you please share more details?\n\nThank you", siteConfig.email)}>
                    <Button
                      variant="outline"
                      size="lg"
                      className="rounded-full px-7 h-11"
                    >
                      <BtnIcon className="w-4 h-4 mr-2" />
                      {btn.text}
                    </Button>
                  </a>
                );
              }
              return null;
            })}
          </div>

          {/* Trust indicators */}
          <div className="mt-6 flex flex-wrap justify-center gap-4 text-sm text-muted-foreground">
            {ctaContent.trustIndicators.map((indicator) => (
              <span key={indicator} className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                {indicator}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
