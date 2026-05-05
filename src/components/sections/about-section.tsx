'use client';

import { motion } from 'framer-motion';
import { Award, Handshake, Shield, TrendingUp, Users, CheckCircle2 } from 'lucide-react';

const highlights = [
  {
    icon: TrendingUp,
    title: '₹10Cr+ Executed',
    description: 'Successfully executed more than ₹10 Crore worth of property transactions',
  },
  {
    icon: Shield,
    title: 'RERA Verified',
    description: 'All properties are RERA verified ensuring complete transparency and trust',
  },
  {
    icon: Handshake,
    title: 'Ex-Money Tree',
    description: 'Former employee at Money Tree, a leading real estate consultancy',
  },
  {
    icon: Users,
    title: '50+ Happy Clients',
    description: 'Trusted by over 50 families and investors for their dream properties',
  },
];

const services = [
  'Residential Plots',
  'Premium Flats',
  'Luxury Villas',
  'Modern Apartments',
  'Commercial Spaces',
  'Investment Advisory',
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};

export default function AboutSection() {
  return (
    <section id="about" className="py-20 sm:py-28 relative">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-b from-amber-50/50 via-transparent to-transparent dark:from-amber-950/20 dark:via-transparent" />
      <div className="absolute top-0 left-0 right-0 section-divider" />
      <div className="absolute top-40 right-10 w-64 h-64 bg-amber-200/15 rounded-full blur-3xl animate-blob" />
      <div className="absolute bottom-20 left-10 w-80 h-80 bg-emerald-200/10 rounded-full blur-3xl animate-blob animation-delay-2000" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-amber-50 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 text-sm font-medium mb-4">
            About Me
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
            Your Trusted{' '}
            <span className="gradient-text">Real Estate Partner</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            With years of experience and a proven track record, I help you navigate the real estate market with confidence and ease.
          </p>
        </motion.div>

        {/* Highlights Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
        >
          {highlights.map((item) => (
            <motion.div
              key={item.title}
              variants={itemVariants}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="group p-6 rounded-2xl bg-card border border-border/50 hover:border-amber-200 dark:hover:border-amber-800 shadow-sm hover:shadow-lg hover:shadow-amber-500/5 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-50 to-amber-100 dark:from-amber-900/30 dark:to-amber-800/30 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <item.icon className="w-6 h-6 text-amber-600 dark:text-amber-400" />
              </div>
              <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* About Content */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left - Profile Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7 }}
            className="space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-50 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 text-sm">
              <Award className="w-3.5 h-3.5" />
              <span className="font-medium">Professional Consultant</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold leading-tight">
              Abhijeet Maurya
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              I am a passionate real estate professional with deep market knowledge and an unwavering commitment to client satisfaction. Having started my career at <span className="font-semibold text-foreground">Money Tree</span>, one of the industry&apos;s most respected firms, I bring institutional expertise with a personal touch.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Over the years, I have successfully executed <span className="font-semibold text-amber-600 dark:text-amber-400">more than ₹10 Crore</span> worth of property transactions across plots, flats, villas, and apartments. My approach is simple — understand your needs, present the best options, and ensure a smooth, transparent deal.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Whether you&apos;re a first-time buyer, seasoned investor, or looking for your dream home, I&apos;m here to guide you every step of the way.
            </p>
          </motion.div>

          {/* Right - Services */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="space-y-6"
          >
            <h4 className="text-xl font-semibold mb-4">What I Specialize In</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {services.map((service, index) => (
                <motion.div
                  key={service}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="flex items-center gap-3 p-4 rounded-xl bg-amber-50/50 dark:bg-amber-900/10 border border-amber-100 dark:border-amber-900/20 hover:border-amber-200 dark:hover:border-amber-800 transition-colors"
                >
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                  <span className="text-sm font-medium">{service}</span>
                </motion.div>
              ))}
            </div>

            {/* Trust Indicators */}
            <div className="mt-8 p-6 rounded-2xl bg-gradient-to-br from-amber-500 to-amber-600 text-white relative overflow-hidden shadow-xl shadow-amber-500/20">
              {/* Decorative pattern */}
              <div className="absolute inset-0 opacity-10" style={{
                backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
                backgroundSize: '20px 20px',
              }} />
              <div className="relative">
                <h4 className="font-semibold text-lg mb-3">Why Choose Me?</h4>
                <ul className="space-y-3 text-amber-50">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4.5 h-4.5 mt-0.5 shrink-0 text-amber-200" />
                    <span className="text-sm">Transparent pricing — no hidden charges</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4.5 h-4.5 mt-0.5 shrink-0 text-amber-200" />
                    <span className="text-sm">All properties RERA verified</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4.5 h-4.5 mt-0.5 shrink-0 text-amber-200" />
                    <span className="text-sm">End-to-end assistance from search to possession</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4.5 h-4.5 mt-0.5 shrink-0 text-amber-200" />
                    <span className="text-sm">Post-sale support and investment guidance</span>
                  </li>
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
