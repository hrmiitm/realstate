'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, Building2, MapPin, TrendingUp, Shield, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Image from 'next/image';

const stats = [
  { icon: TrendingUp, label: 'Properties Sold', value: '50+' },
  { icon: Building2, label: 'Total Value', value: '₹10Cr+' },
  { icon: MapPin, label: 'Cities Covered', value: '5+' },
];

const trustBadges = [
  { icon: Shield, text: 'RERA Verified' },
  { icon: Users, text: '50+ Happy Clients' },
];

// Words that cycle in the hero headline
const rotatingWords = ['Dream Property', 'Perfect Home', 'Ideal Plot', 'Luxury Villa', 'Smart Investment'];

function TypingText() {
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  const currentWord = rotatingWords[wordIndex];

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        // Typing
        setText(currentWord.substring(0, text.length + 1));
        if (text.length + 1 === currentWord.length) {
          // Pause before deleting
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        // Deleting
        setText(currentWord.substring(0, text.length - 1));
        if (text.length - 1 === 0) {
          setIsDeleting(false);
          setWordIndex((prev) => (prev + 1) % rotatingWords.length);
        }
      }
    }, isDeleting ? 40 : 80);

    return () => clearTimeout(timeout);
  }, [text, isDeleting, currentWord]);

  return (
    <span className="gradient-text inline-block min-w-[200px]">
      {text}
      <span className="cursor-blink" />
    </span>
  );
}

export default function HeroSection() {
  const { scrollY } = useScroll();
  
  // Parallax transforms
  const bgY = useTransform(scrollY, [0, 1000], [0, 200]);
  const blob1Y = useTransform(scrollY, [0, 1000], [0, 100]);
  const blob2Y = useTransform(scrollY, [0, 1000], [0, -80]);
  const contentY = useTransform(scrollY, [0, 600], [0, 60]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);

  const scrollToProperties = () => {
    document.querySelector('#properties')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToContact = () => {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image with Overlay + Parallax */}
      <motion.div className="absolute inset-0" style={{ y: bgY }}>
        <Image
          src="/hero-bg.png"
          alt="Luxury Real Estate"
          fill
          className="object-cover"
          priority
          quality={90}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/40 dark:from-background/98 dark:via-background/90 dark:to-background/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/30" />
      </motion.div>

      {/* Decorative Blob Elements with Parallax */}
      <motion.div className="absolute top-20 right-10 w-72 h-72 bg-amber-400/10 rounded-full blur-3xl animate-blob" style={{ y: blob1Y }} />
      <motion.div className="absolute bottom-20 left-10 w-96 h-96 bg-emerald-400/10 rounded-full blur-3xl animate-blob animation-delay-2000" style={{ y: blob2Y }} />
      <motion.div className="absolute top-1/2 left-1/3 w-64 h-64 bg-amber-300/8 rounded-full blur-3xl animate-blob animation-delay-4000" style={{ y: blob1Y }} />

      {/* Dot pattern overlay */}
      <div className="absolute inset-0 dot-pattern opacity-[0.4]" />

      {/* Animated grid pattern */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: 'linear-gradient(amber 1px, transparent 1px), linear-gradient(90deg, amber 1px, transparent 1px)',
        backgroundSize: '60px 60px',
      }} />

      <motion.div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 w-full" style={{ y: contentY, opacity }}>
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="max-w-2xl">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-50 dark:bg-amber-900/30 border border-amber-200 dark:border-amber-800 mb-8"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-sm font-medium text-amber-700 dark:text-amber-300">
                Ex-Money Tree Employee • Trusted Real Estate Expert
              </span>
            </motion.div>

            {/* Main Heading with Typing Effect */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.1] tracking-tight"
            >
              Find Your{' '}
              <br className="sm:hidden" />
              <TypingText />
              <br />
              With Confidence
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="mt-6 text-base sm:text-lg text-muted-foreground max-w-xl leading-relaxed"
            >
              I&apos;m <span className="font-semibold text-foreground">Abhijeet Maurya</span> — your trusted partner in finding the perfect plot, flat, villa, or apartment. With over <span className="font-semibold text-amber-600 dark:text-amber-400">₹10 Crore</span> in successful transactions, I make your property dreams a reality.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="mt-8 flex flex-wrap gap-3"
            >
              <Button
                onClick={scrollToProperties}
                size="lg"
                className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white shadow-xl shadow-amber-500/25 text-base px-7 h-12 rounded-full magnetic-hover pulse-glow"
              >
                Explore Properties
              </Button>
              <Button
                onClick={scrollToContact}
                variant="outline"
                size="lg"
                className="border-2 border-amber-300 dark:border-amber-700 hover:bg-amber-50 dark:hover:bg-amber-900/20 text-base px-7 h-12 rounded-full magnetic-hover"
              >
                Get Connected
              </Button>
            </motion.div>

            {/* Trust Badges */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-6 flex items-center gap-4"
            >
              {trustBadges.map((badge) => (
                <div key={badge.text} className="flex items-center gap-1.5 text-sm text-muted-foreground">
                  <badge.icon className="w-4 h-4 text-emerald-500" />
                  <span>{badge.text}</span>
                </div>
              ))}
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="mt-10 grid grid-cols-3 gap-4 sm:gap-6 max-w-md"
            >
              {stats.map((stat) => (
                <div key={stat.label} className="p-3 rounded-xl bg-background/50 backdrop-blur-sm border border-border/30">
                  <div className="flex items-center gap-2 mb-1">
                    <stat.icon className="w-4 h-4 text-amber-500" />
                    <span className="text-xl sm:text-2xl font-bold">{stat.value}</span>
                  </div>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right - Floating Property Preview */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="hidden lg:block"
          >
            <div className="relative">
              {/* Main card */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
                className="relative rounded-2xl overflow-hidden shadow-2xl shadow-amber-500/10 border border-amber-200/30"
              >
                <img
                  src="/properties/villa-1.png"
                  alt="Featured Property"
                  className="w-full h-80 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <div className="flex items-end justify-between">
                    <div>
                      <p className="text-amber-300 text-xs font-medium mb-1">FEATURED PROPERTY</p>
                      <p className="text-white font-bold text-lg">Sunrise Villa</p>
                      <p className="text-white/70 text-sm">4BHK • Sector 45, Gurgaon</p>
                    </div>
                    <p className="text-white font-bold text-xl">₹2.5 Cr</p>
                  </div>
                </div>
              </motion.div>

              {/* Floating mini card 1 */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ repeat: Infinity, duration: 5, ease: 'easeInOut', delay: 1 }}
                className="absolute -top-4 -right-4 p-3 rounded-xl bg-card border border-border/50 shadow-xl flex items-center gap-3"
              >
                <div className="w-10 h-10 rounded-lg bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center">
                  <Shield className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                </div>
                <div>
                  <p className="text-xs font-semibold">RERA Verified</p>
                  <p className="text-xs text-muted-foreground">All Properties</p>
                </div>
              </motion.div>

              {/* Floating mini card 2 */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut', delay: 2 }}
                className="absolute -bottom-4 -left-4 p-3 rounded-xl bg-card border border-border/50 shadow-xl flex items-center gap-3"
              >
                <div className="w-10 h-10 rounded-lg bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                </div>
                <div>
                  <p className="text-xs font-semibold">₹10Cr+ Executed</p>
                  <p className="text-xs text-muted-foreground">Successful Deals</p>
                </div>
              </motion.div>

              {/* Floating mini card 3 - New! */}
              <motion.div
                animate={{ y: [0, -5, 0] }}
                transition={{ repeat: Infinity, duration: 7, ease: 'easeInOut', delay: 0.5 }}
                className="absolute top-1/2 -left-8 p-3 rounded-xl bg-card border border-emerald-200 dark:border-emerald-800/50 shadow-xl flex items-center gap-3"
              >
                <div className="w-10 h-10 rounded-lg bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                </div>
                <div>
                  <p className="text-xs font-semibold">NCR Region</p>
                  <p className="text-xs text-muted-foreground">Prime Locations</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
            className="flex flex-col items-center gap-2 cursor-pointer"
            onClick={scrollToProperties}
          >
            <span className="text-xs text-muted-foreground">Scroll Down</span>
            <ArrowDown className="w-4 h-4 text-amber-500" />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
