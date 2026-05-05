'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, useScroll, useTransform, useInView, useMotionValue, useSpring, AnimatePresence } from 'framer-motion';
import { ArrowDown, Building2, MapPin, TrendingUp, Shield, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Image from 'next/image';

const stats = [
  { icon: TrendingUp, label: 'Properties Sold', value: '50+', numericValue: 50, suffix: '+' },
  { icon: Building2, label: 'Total Value', value: '₹10Cr+', numericValue: 10, suffix: 'Cr+', prefix: '₹' },
  { icon: MapPin, label: 'Cities Covered', value: '5+', numericValue: 5, suffix: '+' },
];

const trustBadges = [
  { icon: Shield, text: 'RERA Verified' },
  { icon: Users, text: '50+ Happy Clients' },
];

// Words that cycle in the hero headline
const rotatingWords = ['Dream Property', 'Perfect Home', 'Ideal Plot', 'Luxury Villa', 'Smart Investment'];

// Particle system config
const particles = Array.from({ length: 8 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  size: 2 + Math.random() * 4,
  duration: 12 + Math.random() * 18,
  delay: Math.random() * 10,
  opacity: 0.2 + Math.random() * 0.3,
}));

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
    <span className="gradient-text typing-glow inline-block min-w-[140px] sm:min-w-[200px]">
      {text}
      <span className="cursor-blink-amber" />
    </span>
  );
}

// Animated counter component
function AnimatedCounter({ value, prefix = '', suffix = '' }: { value: number; prefix?: string; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, { duration: 2000, bounce: 0 });
  const [display, setDisplay] = useState('0');

  useEffect(() => {
    if (isInView) {
      motionValue.set(value);
    }
  }, [isInView, motionValue, value]);

  useEffect(() => {
    const unsubscribe = springValue.on('change', (latest) => {
      setDisplay(Math.round(latest).toString());
    });
    return unsubscribe;
  }, [springValue]);

  return (
    <span ref={ref}>
      {prefix}{display}{suffix}
    </span>
  );
}

// Particle component
function Particle({ x, size, duration, delay, opacity }: { x: number; size: number; duration: number; delay: number; opacity: number }) {
  return (
    <motion.div
      className="absolute rounded-full bg-amber-400 particle-glow"
      style={{
        left: `${x}%`,
        bottom: '-5%',
        width: size,
        height: size,
      }}
      animate={{
        y: [0, -1200],
        x: [0, Math.random() * 40 - 20],
        opacity: [0, opacity, opacity, 0],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: 'linear',
      }}
    />
  );
}

// Particle container that only renders particles when in viewport
function ParticleContainer({ particles }: { particles: Array<{ id: number; x: number; size: number; duration: number; delay: number; opacity: number }> }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { margin: '-100px' });

  return (
    <div ref={ref} className="absolute inset-0 overflow-hidden pointer-events-none">
      {isInView && particles.map((p) => (
        <Particle key={p.id} {...p} />
      ))}
    </div>
  );
}

// Scroll progress ring component
function ScrollProgressRing() {
  const { scrollYProgress } = useScroll();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const unsubscribe = scrollYProgress.on('change', (v) => {
      setProgress(Math.min(v * 3, 1)); // Complete ring at 1/3 scroll
    });
    return unsubscribe;
  }, [scrollYProgress]);

  const radius = 22;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - progress * circumference;

  return (
    <svg className="w-12 h-12" viewBox="0 0 56 56">
      {/* Background ring */}
      <circle
        cx="28"
        cy="28"
        r={radius}
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        className="text-border/30"
      />
      {/* Progress ring */}
      <circle
        cx="28"
        cy="28"
        r={radius}
        fill="none"
        stroke="url(#scrollGradient)"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeDasharray={circumference}
        strokeDashoffset={strokeDashoffset}
        style={{ transform: 'rotate(-90deg)', transformOrigin: '28px 28px', transition: 'stroke-dashoffset 0.1s ease' }}
      />
      <defs>
        <linearGradient id="scrollGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="oklch(0.55 0.15 50)" />
          <stop offset="100%" stopColor="oklch(0.62 0.15 160)" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export default function HeroSection() {
  const { scrollY, scrollYProgress } = useScroll();
  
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

      {/* Animated Mesh Gradient Background */}
      <div className="absolute inset-0 hero-mesh-gradient opacity-50" />

      {/* Decorative Blob Elements with Parallax */}
      <motion.div className="absolute top-20 right-10 w-72 h-72 bg-amber-400/10 rounded-full blur-3xl animate-blob" style={{ y: blob1Y }} />
      <motion.div className="absolute bottom-20 left-10 w-96 h-96 bg-emerald-400/10 rounded-full blur-3xl animate-blob animation-delay-2000" style={{ y: blob2Y }} />
      <motion.div className="absolute top-1/2 left-1/3 w-64 h-64 bg-amber-300/8 rounded-full blur-3xl animate-blob animation-delay-4000" style={{ y: blob1Y }} />

      {/* Particle System - only renders when section is in viewport */}
      <ParticleContainer particles={particles} />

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
              className="text-3xl sm:text-4xl lg:text-6xl xl:text-7xl font-bold leading-[1.1] tracking-tight"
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
              className="mt-4 sm:mt-6 text-sm sm:text-base lg:text-lg text-muted-foreground max-w-xl leading-relaxed"
            >
              I&apos;m <span className="font-semibold text-foreground">Abhijeet Maurya</span> — your trusted partner in finding the perfect plot, flat, villa, or apartment. With over <span className="font-semibold text-amber-600 dark:text-amber-400">₹10 Crore</span> in successful transactions, I make your property dreams a reality.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="mt-6 sm:mt-8 flex flex-wrap gap-3"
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
              className="mt-4 sm:mt-6 flex items-center gap-3 sm:gap-4"
            >
              {trustBadges.map((badge) => (
                <div key={badge.text} className="flex items-center gap-1.5 text-sm text-muted-foreground">
                  <badge.icon className="w-4 h-4 text-emerald-500" />
                  <span>{badge.text}</span>
                </div>
              ))}
            </motion.div>

            {/* Stats with Animated Counters */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="mt-6 sm:mt-10 grid grid-cols-3 gap-3 sm:gap-6 max-w-md"
            >
              {stats.map((stat) => (
                <motion.div
                  key={stat.label}
                  whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
                  className="p-2 sm:p-3 rounded-xl bg-background/50 backdrop-blur-sm border border-border/30 hover:border-amber-300 dark:hover:border-amber-700 transition-colors"
                >
                  <div className="flex items-center gap-2 mb-1">
                    <motion.div
                      whileInView={{ scale: [1, 1.2, 1] }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: 0.8 }}
                    >
                      <stat.icon className="w-4 h-4 text-amber-500" />
                    </motion.div>
                    <span className="text-lg sm:text-2xl font-bold">
                      <AnimatedCounter
                        value={stat.numericValue}
                        prefix={stat.prefix || ''}
                        suffix={stat.suffix}
                      />
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                </motion.div>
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
            {/* Floating property preview - hidden on mobile to prevent overlap */}
            <div className="relative">
              {/* Main card with glass morphism + shimmer */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
                className="relative rounded-2xl overflow-hidden shadow-2xl shadow-amber-500/10 border border-amber-200/30 shimmer-hover"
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

                {/* Live Badge */}
                <div className="absolute top-4 right-4 flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/40 backdrop-blur-md border border-white/10">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 live-dot-pulse" />
                  <span className="text-xs font-medium text-white">Live</span>
                </div>
              </motion.div>

              {/* Floating mini card 1 - Glass morphism */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ repeat: Infinity, duration: 5, ease: 'easeInOut', delay: 1 }}
                className="absolute -top-4 -right-4 p-3 rounded-xl glass-morphism-card shadow-xl shimmer-hover flex items-center gap-3"
              >
                <div className="w-10 h-10 rounded-lg bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center">
                  <Shield className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                </div>
                <div>
                  <p className="text-xs font-semibold">RERA Verified</p>
                  <p className="text-xs text-muted-foreground">All Properties</p>
                </div>
              </motion.div>

              {/* Floating mini card 2 - Glass morphism */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut', delay: 2 }}
                className="absolute -bottom-4 -left-4 p-3 rounded-xl glass-morphism-card shadow-xl shimmer-hover flex items-center gap-3"
              >
                <div className="w-10 h-10 rounded-lg bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                </div>
                <div>
                  <p className="text-xs font-semibold">₹10Cr+ Executed</p>
                  <p className="text-xs text-muted-foreground">Successful Deals</p>
                </div>
              </motion.div>

              {/* Floating mini card 3 - Glass morphism */}
              <motion.div
                animate={{ y: [0, -5, 0] }}
                transition={{ repeat: Infinity, duration: 7, ease: 'easeInOut', delay: 0.5 }}
                className="absolute top-1/2 -left-8 p-3 rounded-xl glass-morphism-card border border-emerald-200 dark:border-emerald-800/50 shadow-xl shimmer-hover flex items-center gap-3"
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

        {/* Scroll Indicator with Progress Ring */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
            className="flex flex-col items-center gap-2 cursor-pointer relative"
            onClick={scrollToProperties}
          >
            <span className="text-xs text-muted-foreground mb-1">Scroll Down</span>
            <div className="relative">
              <ScrollProgressRing />
              <motion.div className="absolute inset-0 flex items-center justify-center">
                <ArrowDown className="w-4 h-4 text-amber-500" />
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
