'use client';

import { motion } from 'framer-motion';
import { MessageCircle, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import buyingProcess from '@content/buying-process.json';
import siteConfig from '@content/site.json';
import { getIcon } from '@/lib/icon-map';
import { getWhatsAppUrl } from '@/lib/content-helpers';

const steps = buyingProcess.steps.map((s) => ({
  ...s,
  icon: getIcon(s.iconName),
}));

export default function BuyingProcessSection() {
  return (
    <section id="buying-process" className="py-20 sm:py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-emerald-50/20 to-transparent dark:via-emerald-950/5" />
      <div className="absolute top-0 left-0 right-0 section-divider" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-gradient-to-r from-amber-50 to-emerald-50 dark:from-amber-900/30 dark:to-emerald-900/30 text-sm font-medium mb-4 border border-amber-200/50 dark:border-amber-800/30">
            <ArrowRight className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
            <span className="gradient-text">Step by Step</span>
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
            {buyingProcess.sectionTitle.split(' ').slice(0, -1).join(' ')}{' '}
            <span className="gradient-text">{buyingProcess.sectionTitle.split(' ').slice(-1)}</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            {buyingProcess.sectionSubtitle}
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-4 sm:left-8 lg:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-amber-500 via-emerald-500 to-amber-500 lg:-translate-x-1/2" />

          <div className="space-y-8 sm:space-y-12">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isEven = index % 2 === 0;
              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className={`relative flex items-start gap-4 sm:gap-8 ${
                    isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'
                  }`}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-4 sm:left-8 lg:left-1/2 -translate-x-1/2 z-10">
                    <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-to-br from-amber-500 to-amber-600 flex items-center justify-center text-white font-bold text-xs sm:text-sm shadow-lg shadow-amber-500/30">
                      {step.number}
                    </div>
                  </div>

                  {/* Content Card */}
                  <div className={`flex-1 ml-12 sm:ml-20 lg:ml-0 ${
                    isEven ? 'lg:pr-16 lg:text-right' : 'lg:pl-16 lg:text-left'
                  }`}>
                    <div className="p-4 sm:p-6 rounded-2xl bg-card border border-border/50 shadow-sm hover:shadow-lg hover:shadow-amber-500/5 transition-all duration-300 group card-shine">
                      <div className={`flex items-center gap-3 mb-3 ${isEven ? 'lg:flex-row-reverse' : ''}`}>
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-50 to-amber-100 dark:from-amber-900/30 dark:to-amber-800/30 flex items-center justify-center group-hover:scale-110 transition-transform shrink-0">
                          <Icon className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                        </div>
                        <h3 className="text-lg font-bold">{step.title}</h3>
                      </div>
                      <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
                      {step.tip && (
                        <div className={`mt-3 p-2.5 rounded-lg bg-amber-50 dark:bg-amber-900/20 border border-amber-200/50 dark:border-amber-800/30 flex items-start gap-2 ${isEven ? 'lg:flex-row-reverse' : ''}`}>
                          <span className="text-amber-500 text-sm shrink-0">💡</span>
                          <p className="text-xs text-amber-700 dark:text-amber-300">{step.tip}</p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Spacer for the other side on desktop */}
                  <div className="hidden lg:block flex-1" />
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 text-center"
        >
          <h3 className="text-2xl sm:text-3xl font-bold mb-2">{buyingProcess.ctaText}</h3>
          <p className="text-muted-foreground mb-6">{buyingProcess.ctaSubtext}</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href={getWhatsAppUrl(buyingProcess.whatsappMessage, siteConfig.whatsapp)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-full px-8 h-12 shadow-lg shadow-emerald-500/20">
                <MessageCircle className="w-5 h-5 mr-2" />
                Start on WhatsApp
              </Button>
            </a>
            <Button
              onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
              variant="outline"
              className="border-amber-300 dark:border-amber-700 rounded-full px-8 h-12"
            >
              Get Free Consultation
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
