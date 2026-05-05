'use client';

import { motion } from 'framer-motion';
import { Phone, ArrowRight, MessageCircle, Sparkles, Building2, Castle, LandPlot, Home, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';

const floatingIcons = [
  { Icon: Building2, x: '10%', y: '20%', delay: 0, duration: 6 },
  { Icon: Castle, x: '85%', y: '15%', delay: 1, duration: 7 },
  { Icon: LandPlot, x: '75%', y: '75%', delay: 2, duration: 5 },
  { Icon: Home, x: '15%', y: '70%', delay: 0.5, duration: 8 },
];

export default function CTABanner() {
  const scrollToContact = () => {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="py-16 sm:py-24 relative overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-amber-50 via-amber-100/50 to-emerald-50 dark:from-amber-950/30 dark:via-amber-900/20 dark:to-emerald-950/30" />

      {/* Animated mesh pattern */}
      <div className="absolute inset-0 opacity-[0.04]" style={{
        backgroundImage: `
          radial-gradient(circle at 25% 25%, oklch(0.55 0.15 50) 1px, transparent 1px),
          radial-gradient(circle at 75% 75%, oklch(0.62 0.15 160) 1px, transparent 1px)
        `,
        backgroundSize: '40px 40px',
      }} />

      {/* Decorative floating shapes */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-amber-200/30 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 animate-blob" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-emerald-200/30 rounded-full blur-3xl translate-x-1/3 translate-y-1/3 animate-blob animation-delay-2000" />
      <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-amber-300/15 rounded-full blur-3xl animate-blob animation-delay-4000" />

      {/* Floating property icons */}
      {floatingIcons.map(({ Icon, x, y, delay, duration }, i) => (
        <motion.div
          key={i}
          className="absolute"
          style={{ left: x, top: y }}
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 0.08, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay, duration: 0.5 }}
        >
          <motion.div
            animate={{
              y: [0, -15, 0],
              rotate: [0, 5, -5, 0],
            }}
            transition={{ duration, repeat: Infinity, ease: 'easeInOut' }}
          >
            <Icon className="w-16 h-16 text-amber-500 dark:text-amber-400" />
          </motion.div>
        </motion.div>
      ))}

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          {/* Animated badge */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300 text-sm font-medium mb-8 border border-amber-200/50 dark:border-amber-800/50 shadow-lg shadow-amber-500/5"
          >
            <motion.span
              animate={{ rotate: [0, 15, -15, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <Sparkles className="w-4 h-4" />
            </motion.span>
            Ready to find your dream property?
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-5"
          >
            Let&apos;s Turn Your Property{' '}
            <span className="gradient-text-animated">Dream Into Reality</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="text-lg text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            Whether you&apos;re buying your first home, investing in land, or looking for a luxury villa — I&apos;m here to help you make the right choice.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="flex flex-wrap justify-center gap-4"
          >
            <Button
              onClick={scrollToContact}
              size="lg"
              className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white shadow-xl shadow-amber-500/25 text-base px-8 h-12 rounded-full group magnetic-hover pulse-glow"
            >
              <Phone className="w-5 h-5 mr-2 group-hover:animate-bounce" />
              Get Connected Now
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
            <a href="https://wa.me/918182838799?text=Hi%20Abhijeet%2C%20I%27m%20interested%20in%20your%20properties" target="_blank" rel="noopener noreferrer">
              <Button
                variant="outline"
                size="lg"
                className="border-2 border-emerald-300 dark:border-emerald-700 hover:bg-emerald-50 dark:hover:bg-emerald-900/20 text-emerald-700 dark:text-emerald-300 text-base px-8 h-12 rounded-full group magnetic-hover"
              >
                <MessageCircle className="w-5 h-5 mr-2" />
                WhatsApp Me
              </Button>
            </a>
            <a href="mailto:everythingsinurmind@gmail.com?subject=Property%20Inquiry&body=Hi%20Abhijeet%2C%0A%0AI%27m%20interested%20in%20your%20properties.%20Could%20you%20please%20share%20more%20details%3F%0A%0AThank%20you">
              <Button
                variant="outline"
                size="lg"
                className="border-2 border-amber-300 dark:border-amber-700 hover:bg-amber-50 dark:hover:bg-amber-900/20 text-amber-700 dark:text-amber-300 text-base px-8 h-12 rounded-full group magnetic-hover"
              >
                <Mail className="w-5 h-5 mr-2" />
                Email Me
              </Button>
            </a>
          </motion.div>

          {/* Trust indicators */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="mt-8 flex flex-wrap justify-center gap-6 text-sm text-muted-foreground"
          >
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              Free Consultation
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              No Hidden Charges
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              RERA Verified
            </span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
