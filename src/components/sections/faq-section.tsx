'use client';

import { HelpCircle, MessageCircle } from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import faqContent from '@content/faq.json';
import siteConfig from '@content/site.json';
import { getWhatsAppUrl } from '@/lib/content-helpers';
import { useTracer } from '@/hooks/use-tracer';

const faqs = faqContent.faqs;

const categoryColors: Record<string, string> = {
  General: 'bg-amber-50 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300',
  Legal: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300',
  Location: 'bg-sky-50 text-sky-700 dark:bg-sky-900/30 dark:text-sky-300',
  Process: 'bg-violet-50 text-violet-700 dark:bg-violet-900/30 dark:text-violet-300',
  Pricing: 'bg-orange-50 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300',
  Financial: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300',
  Support: 'bg-rose-50 text-rose-700 dark:bg-rose-900/30 dark:text-rose-300',
};

export default function FAQSection() {
  const { trackClick, trackWhatsAppOpen } = useTracer();
  return (
    <section id="faq" className="py-16 sm:py-24 relative">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-10 reveal">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-gradient-to-r from-amber-50 to-emerald-50 dark:from-amber-900/30 dark:to-emerald-900/30 text-sm font-medium mb-4 border border-amber-200/50 dark:border-amber-800/30">
            <HelpCircle className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
            <span className="gradient-text">{faqContent.sectionTitle}</span>
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
            {faqContent.heading.prefix}{' '}
            <span className="gradient-text">{faqContent.heading.highlight}</span>
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            {faqContent.subtitle}
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="reveal">
          <Accordion type="single" collapsible className="space-y-2" onValueChange={(val) => { if (val) trackClick('faq', `FAQ item: ${val}`); }}>
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="border border-border/50 rounded-lg px-4 data-[state=open]:border-amber-300 dark:data-[state=open]:border-amber-700 transition-colors bg-card"
              >
                <AccordionTrigger className="text-left text-sm sm:text-base font-medium hover:no-underline py-4 gap-3">
                  <span className="flex items-center gap-3 flex-1">
                    <span className="w-7 h-7 rounded-md bg-amber-50 dark:bg-amber-900/30 flex items-center justify-center shrink-0 text-xs font-bold text-amber-600 dark:text-amber-400">
                      {index + 1}
                    </span>
                    <span className="flex-1">{faq.question}</span>
                    <span className={`hidden sm:inline-flex px-2 py-0.5 rounded-full text-[10px] font-medium shrink-0 ${categoryColors[faq.category] || 'bg-muted text-muted-foreground'}`}>
                      {faq.category}
                    </span>
                  </span>
                </AccordionTrigger>
                <AccordionContent className="text-sm text-muted-foreground leading-relaxed pb-4 pl-10">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        {/* Contact CTA */}
        <div className="mt-10 text-center reveal">
          <div className="inline-flex flex-col items-center gap-3 p-5 rounded-xl bg-card border border-border/50">
            <p className="font-semibold text-sm">Still have questions?</p>
            <p className="text-xs text-muted-foreground">Get personalized answers directly from Abhijeet</p>
            <a
              href={getWhatsAppUrl("Hi Abhijeet, I have a question about properties", siteConfig.whatsapp)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppOpen('FAQ section CTA')}
            >
              <Button className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-full px-6 h-10">
                <MessageCircle className="w-4 h-4 mr-2" />
                Ask on WhatsApp
              </Button>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
