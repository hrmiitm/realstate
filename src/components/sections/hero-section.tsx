'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Image from 'next/image';
import heroContent from '@content/hero.json';
import siteConfig from '@content/site.json';
import { getIcon } from '@/lib/icon-map';
import { getWhatsAppUrl } from '@/lib/content-helpers';
import { useTracer } from '@/hooks/use-tracer';

// Resolve icons from JSON
const stats = heroContent.stats.map((s) => ({
  ...s,
  icon: getIcon(s.icon),
}));

const trustBadges = heroContent.trustBadges.map((b) => ({
  ...b,
  icon: getIcon(b.icon),
}));

const rotatingWords = heroContent.rotatingWords;

// Simple typing text - no glow effects
function TypingText() {
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  const currentWord = rotatingWords[wordIndex];

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setText(currentWord.substring(0, text.length + 1));
        if (text.length + 1 === currentWord.length) {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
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
    <span className="inline-block min-w-[140px] sm:min-w-[200px] text-amber-600 dark:text-amber-400">
      {text}
      <span className="inline-block w-0.5 h-[0.9em] bg-amber-600 dark:bg-amber-400 ml-0.5 align-middle animate-pulse" />
    </span>
  );
}

// Fade-in animation variants - simple entrance only
const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (delay: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay, ease: 'easeOut' as any },
  }),
};

export default function HeroSection() {
  const { trackCTA, trackWhatsAppOpen } = useTracer();

  const scrollToProperties = () => {
    trackCTA('hero', heroContent.cta.primary.text);
    document.querySelector(heroContent.cta.primary.section)?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToContact = () => {
    trackCTA('hero', heroContent.cta.secondary.text);
    document.querySelector(heroContent.cta.secondary.section)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image with Gradient Overlay */}
      <div className="absolute inset-0">
        <Image
          src="/hero-bg.png"
          alt="Luxury Real Estate"
          fill
          className="object-cover"
          priority
          quality={90}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/50 dark:from-background/98 dark:via-background/92 dark:to-background/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/20" />
      </div>

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24 w-full">
        <div className="grid lg:grid-cols-5 gap-10 lg:gap-12 items-center">
          {/* Left Content - takes 3 cols on desktop */}
          <div className="lg:col-span-3 max-w-2xl">
            {/* Badge */}
            <motion.div
              variants={fadeInUp}
              initial="hidden"
              animate="visible"
              custom={0}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-50 dark:bg-amber-900/30 border border-amber-200 dark:border-amber-800 mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-sm font-medium text-amber-700 dark:text-amber-300">
                {heroContent.badge.text}
              </span>
            </motion.div>

            {/* Main Heading with Typing Effect */}
            <motion.h1
              variants={fadeInUp}
              initial="hidden"
              animate="visible"
              custom={0.1}
              className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold leading-[1.1] tracking-tight"
            >
              {heroContent.headline.prefix}{' '}
              <br className="hidden sm:block" />
              <TypingText />
              <br />
              {heroContent.headline.suffix}
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              variants={fadeInUp}
              initial="hidden"
              animate="visible"
              custom={0.2}
              className="mt-4 sm:mt-5 text-base lg:text-lg text-muted-foreground max-w-xl leading-relaxed"
            >
              I&apos;m <span className="font-semibold text-foreground">{siteConfig.name}</span> — your trusted partner in finding the perfect plot, flat, villa, or apartment. With over <span className="font-semibold text-amber-600 dark:text-amber-400">₹10 Crore</span> in successful transactions, I make your property dreams a reality.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={fadeInUp}
              initial="hidden"
              animate="visible"
              custom={0.3}
              className="mt-6 sm:mt-8 flex flex-wrap gap-3"
            >
              <Button
                onClick={scrollToProperties}
                size="lg"
                className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white shadow-lg shadow-amber-500/20 text-base px-7 h-12 rounded-full"
              >
                {heroContent.cta.primary.text}
              </Button>
              <Button
                onClick={scrollToContact}
                variant="outline"
                size="lg"
                className="border-2 border-amber-300 dark:border-amber-700 hover:bg-amber-50 dark:hover:bg-amber-900/20 text-base px-7 h-12 rounded-full"
              >
                {heroContent.cta.secondary.text}
              </Button>
            </motion.div>

            {/* Trust Badges Row - clean pills */}
            <motion.div
              variants={fadeInUp}
              initial="hidden"
              animate="visible"
              custom={0.4}
              className="mt-5 sm:mt-6 flex flex-wrap items-center gap-2"
            >
              {trustBadges.map((badge) => {
                const Icon = badge.icon;
                return (
                  <Badge
                    key={badge.text}
                    variant="outline"
                    className="gap-1.5 px-3 py-1.5 text-sm font-medium border-emerald-200 dark:border-emerald-800 bg-emerald-50/50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-300"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {badge.text}
                  </Badge>
                );
              })}
              <Badge
                variant="outline"
                className="gap-1.5 px-3 py-1.5 text-sm font-medium border-emerald-200 dark:border-emerald-800 bg-emerald-50/50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-300"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                NCR Expert
              </Badge>
            </motion.div>

            {/* Stats Bar - clean row */}
            <motion.div
              variants={fadeInUp}
              initial="hidden"
              animate="visible"
              custom={0.5}
              className="mt-6 sm:mt-8 grid grid-cols-3 gap-3 max-w-md"
            >
              {stats.map((stat) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={stat.label}
                    className="rounded-xl bg-background/60 backdrop-blur-sm border border-border/50 p-3 sm:p-4 text-center"
                  >
                    <Icon className="w-4 h-4 text-amber-500 mx-auto mb-1.5" />
                    <p className="text-lg sm:text-2xl font-bold">
                      {stat.prefix || ''}{stat.value}
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5">{stat.label}</p>
                  </div>
                );
              })}
            </motion.div>
          </div>

          {/* Right - Featured Property Card - desktop only */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            custom={0.5}
            className="hidden lg:block lg:col-span-2"
          >
            <Card className="overflow-hidden border-amber-200/30 dark:border-amber-800/30 shadow-xl shadow-amber-500/5 bg-card/80 backdrop-blur-sm">
              <div className="relative h-64">
                <Image
                  src={heroContent.featuredProperty.image}
                  alt={heroContent.featuredProperty.title}
                  fill
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <Badge className="absolute top-3 left-3 bg-amber-500 text-white text-[10px] font-semibold tracking-wider">
                  {heroContent.featuredProperty.badge}
                </Badge>
              </div>
              <CardContent className="p-4">
                <h3 className="font-bold text-lg">{heroContent.featuredProperty.title}</h3>
                <p className="text-sm text-muted-foreground mt-0.5">{heroContent.featuredProperty.subtitle}</p>
                <div className="mt-3 flex items-center justify-between">
                  <p className="text-xl font-bold text-amber-600 dark:text-amber-400">
                    {heroContent.featuredProperty.price}
                  </p>
                  <Button
                    size="sm"
                    className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white rounded-full text-xs"
                    onClick={() => { trackWhatsAppOpen(`Featured: ${heroContent.featuredProperty.title}`); window.open(getWhatsAppUrl(`Hi, I'm interested in ${heroContent.featuredProperty.title} - ${heroContent.featuredProperty.subtitle}`), '_blank'); }}
                  >
                    Enquire Now
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Simple Scroll Indicator - just chevron */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.5 }}
          className="absolute bottom-6 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
            className="flex flex-col items-center gap-1 cursor-pointer"
            onClick={scrollToProperties}
          >
            <span className="text-xs text-muted-foreground">Scroll</span>
            <ArrowDown className="w-4 h-4 text-amber-500" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
