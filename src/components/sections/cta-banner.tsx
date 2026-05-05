'use client';

import { motion } from 'framer-motion';
import { Phone, ArrowRight, MessageCircle, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function CTABanner() {
  const scrollToContact = () => {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="py-16 sm:py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-amber-50 via-amber-100/50 to-emerald-50 dark:from-amber-950/30 dark:via-amber-900/20 dark:to-emerald-950/30" />

      {/* Decorative shapes */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-amber-200/30 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-emerald-200/30 rounded-full blur-3xl translate-x-1/3 translate-y-1/3" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          {/* Icon */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4" />
            Ready to find your dream property?
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
            Let&apos;s Turn Your Property{' '}
            <span className="gradient-text">Dream Into Reality</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-10">
            Whether you&apos;re buying your first home, investing in land, or looking for a luxury villa — I&apos;m here to help you make the right choice.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <Button
              onClick={scrollToContact}
              size="lg"
              className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white shadow-xl shadow-amber-500/25 text-base px-8 h-12"
            >
              <Phone className="w-5 h-5 mr-2" />
              Get Connected Now
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
            <a href="https://wa.me/919999999999?text=Hi%20Abhijeet%2C%20I%27m%20interested%20in%20your%20properties" target="_blank" rel="noopener noreferrer">
              <Button
                variant="outline"
                size="lg"
                className="border-2 border-emerald-300 dark:border-emerald-700 hover:bg-emerald-50 dark:hover:bg-emerald-900/20 text-emerald-700 dark:text-emerald-300 text-base px-8 h-12"
              >
                <MessageCircle className="w-5 h-5 mr-2" />
                WhatsApp Me
              </Button>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
