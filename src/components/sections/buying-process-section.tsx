'use client';

import { ArrowRight, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import buyingProcess from '@content/buying-process.json';
import siteConfig from '@content/site.json';
import { getIcon } from '@/lib/icon-map';
import { getWhatsAppUrl } from '@/lib/content-helpers';
import { useTracer } from '@/hooks/use-tracer';

const steps = buyingProcess.steps.map((s) => ({
  ...s,
  icon: getIcon(s.iconName),
}));

export default function BuyingProcessSection() {
  const { trackClick, trackWhatsAppOpen, trackCTA } = useTracer();
  return (
    <section id="buying-process" className="py-16 sm:py-24 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 reveal">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-gradient-to-r from-amber-50 to-emerald-50 dark:from-amber-900/30 dark:to-emerald-900/30 text-sm font-medium mb-4 border border-amber-200/50 dark:border-amber-800/30">
            <ArrowRight className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
            <span className="gradient-text">Step by Step</span>
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
            {buyingProcess.sectionTitle.split(' ').slice(0, -1).join(' ')}{' '}
            <span className="gradient-text">{buyingProcess.sectionTitle.split(' ').slice(-1)}</span>
          </h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            {buyingProcess.sectionSubtitle}
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-5 top-0 bottom-0 w-px bg-border sm:left-8 lg:left-1/2 lg:-translate-x-1/2" />

          <div className="space-y-6 sm:space-y-8">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isEven = index % 2 === 0;
              return (
                <div
                  key={step.number}
                  className={`reveal reveal-delay-${Math.min(index, 3)} relative flex items-start gap-4 sm:gap-6 ${
                    isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'
                  }`}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-5 -translate-x-1/2 z-10 sm:left-8 lg:left-1/2">
                    <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-gradient-to-br from-amber-500 to-emerald-500 flex items-center justify-center text-white font-bold text-xs shadow-md">
                      {step.number}
                    </div>
                  </div>

                  {/* Content Card */}
                  <div className={`flex-1 ml-12 sm:ml-20 lg:ml-0 ${
                    isEven ? 'lg:pr-16 lg:text-right' : 'lg:pl-16 lg:text-left'
                  }`}>
                    <div className="p-4 sm:p-5 rounded-xl bg-card border border-border/50 hover:border-amber-200 dark:hover:border-amber-800 transition-colors">
                      <div className={`flex items-center gap-3 mb-2 ${isEven ? 'lg:flex-row-reverse' : ''}`}>
                        <div className="w-9 h-9 rounded-lg bg-amber-50 dark:bg-amber-900/30 flex items-center justify-center shrink-0">
                          <Icon className="w-4.5 h-4.5 text-amber-600 dark:text-amber-400" />
                        </div>
                        <h3 className="font-semibold">{step.title}</h3>
                      </div>
                      <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
                      {step.tip && (
                        <div className={`mt-3 p-2.5 rounded-lg bg-amber-50/80 dark:bg-amber-900/20 border border-amber-200/40 dark:border-amber-800/30 flex items-start gap-2 ${isEven ? 'lg:flex-row-reverse' : ''}`}>
                          <span className="text-amber-500 text-xs shrink-0 mt-0.5">💡</span>
                          <p className="text-xs text-amber-700 dark:text-amber-300">{step.tip}</p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Spacer for the other side on desktop */}
                  <div className="hidden lg:block flex-1" />
                </div>
              );
            })}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-12 text-center reveal">
          <h3 className="text-xl sm:text-2xl font-bold mb-2">{buyingProcess.ctaText}</h3>
          <p className="text-sm text-muted-foreground mb-6">{buyingProcess.ctaSubtext}</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href={getWhatsAppUrl(buyingProcess.whatsappMessage, siteConfig.whatsapp)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppOpen('Buying process CTA')}
            >
              <Button className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-full px-6 h-11">
                <MessageCircle className="w-4 h-4 mr-2" />
                Start on WhatsApp
              </Button>
            </a>
            <Button
              onClick={() => { trackCTA('buying-process', 'Free Consultation'); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }); }}
              variant="outline"
              className="rounded-full px-6 h-11"
            >
              Free Consultation
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
