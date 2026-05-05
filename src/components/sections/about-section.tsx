'use client';

import { motion } from 'framer-motion';
import { Award, Handshake, Shield, TrendingUp, Users, CheckCircle2, Briefcase, Home, Building2, LandPlot, Sparkles, MapPin } from 'lucide-react';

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
  { name: 'Residential Plots', icon: LandPlot, description: 'Prime residential plots in well-planned sectors with clear titles' },
  { name: 'Premium Flats', icon: Building2, description: 'Modern flats with world-class amenities in top locations' },
  { name: 'Luxury Villas', icon: Home, description: 'Exclusive villas with premium finishes and private spaces' },
  { name: 'Modern Apartments', icon: Building2, description: 'Contemporary apartments with smart home features' },
  { name: 'Commercial Spaces', icon: Briefcase, description: 'Strategic commercial properties for business growth' },
  { name: 'Investment Advisory', icon: TrendingUp, description: 'Expert guidance for maximum ROI on property investments' },
];

const timelineMilestones = [
  { year: '2019', title: 'Started Career at Money Tree', description: 'Began professional journey in real estate at one of the industry\'s leading consultancies' },
  { year: '2020', title: 'First ₹1Cr Transaction', description: 'Achieved the first major milestone with a ₹1 Crore property deal' },
  { year: '2021', title: 'Expanded to NCR Region', description: 'Extended services across the entire National Capital Region' },
  { year: '2022', title: '25+ Happy Clients Milestone', description: 'Built a strong client base with 25+ satisfied families and investors' },
  { year: '2023', title: 'Crossed ₹5Cr Total Value', description: 'Surpassed ₹5 Crore in cumulative property transaction value' },
  { year: '2024', title: 'Independent Consultant', description: 'Transitioned to independent consulting for personalized client service' },
  { year: '2025', title: '₹10Cr+ Achieved, 50+ Clients', description: 'Reached the ₹10 Crore milestone with over 50 satisfied clients' },
];

// Sparkle positions for "Why Choose Me" card
const sparklePositions = [
  { x: '10%', y: '15%', delay: 0, size: 4 },
  { x: '85%', y: '10%', delay: 0.5, size: 3 },
  { x: '70%', y: '80%', delay: 1, size: 5 },
  { x: '20%', y: '75%', delay: 1.5, size: 3 },
  { x: '50%', y: '5%', delay: 0.8, size: 4 },
  { x: '90%', y: '50%', delay: 1.2, size: 3 },
  { x: '5%', y: '45%', delay: 0.3, size: 4 },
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

        {/* Professional Journey Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.7 }}
          className="mb-20"
        >
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-2xl sm:text-3xl font-bold text-center mb-12"
          >
            My <span className="gradient-text">Professional Journey</span>
          </motion.h3>

          <div className="relative max-w-4xl mx-auto">
            {/* Timeline central line */}
            <div className="absolute left-4 sm:left-1/2 sm:-translate-x-px top-0 bottom-0 w-0.5 timeline-line-gradient" />

            {timelineMilestones.map((milestone, index) => {
              const isLeft = index % 2 === 0;

              return (
                <motion.div
                  key={milestone.year}
                  initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className={`relative flex items-start mb-10 last:mb-0 ${
                    isLeft ? 'sm:flex-row' : 'sm:flex-row-reverse'
                  } flex-row`}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 z-10">
                    <div className="w-4 h-4 rounded-full bg-amber-500 border-4 border-background timeline-dot-glow" />
                  </div>

                  {/* Content - Mobile: always right of line */}
                  <div className={`ml-12 sm:ml-0 sm:w-[calc(50%-2rem)] ${
                    isLeft ? 'sm:pr-8 sm:text-right' : 'sm:pl-8 sm:text-left'
                  }`}>
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      className="p-4 sm:p-5 rounded-xl bg-card border border-border/50 hover:border-amber-200 dark:hover:border-amber-800 shadow-sm hover:shadow-md transition-all duration-300"
                    >
                      {/* Year Badge */}
                      <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold mb-2 ${
                        index === timelineMilestones.length - 1
                          ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-white'
                          : 'bg-amber-50 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300'
                      }`}>
                        {index === timelineMilestones.length - 1 && <Sparkles className="w-3 h-3" />}
                        {milestone.year}
                      </span>
                      <h4 className="text-sm sm:text-base font-semibold mb-1">{milestone.title}</h4>
                      <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">{milestone.description}</p>
                    </motion.div>
                  </div>

                  {/* Spacer for the other side */}
                  <div className="hidden sm:block sm:w-[calc(50%-2rem)]" />
                </motion.div>
              );
            })}
          </div>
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

          {/* Right - Services + Why Choose Me */}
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
                  key={service.name}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="service-card-hover group flex items-start gap-3 p-4 rounded-xl bg-amber-50/50 dark:bg-amber-900/10 border border-amber-100 dark:border-amber-900/20 hover:border-amber-300 dark:hover:border-amber-700 transition-all duration-300 cursor-default"
                >
                  <motion.div
                    whileHover={{ rotate: 10, scale: 1.15 }}
                    transition={{ duration: 0.2 }}
                    className="w-8 h-8 rounded-lg bg-amber-100 dark:bg-amber-800/30 flex items-center justify-center shrink-0 mt-0.5"
                  >
                    <service.icon className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                  </motion.div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                      <span className="text-sm font-medium">{service.name}</span>
                    </div>
                    <p className="service-description text-xs text-muted-foreground leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Why Choose Me Card with Rotating Border + Sparkles */}
            <div className="mt-8 relative">
              {/* Rotating border wrapper */}
              <div className="rotating-border p-[2px] rounded-2xl">
                <div className="relative p-6 rounded-2xl bg-gradient-to-br from-amber-500 to-amber-600 text-white overflow-hidden shadow-xl shadow-amber-500/20">
                  {/* Floating sparkle dots */}
                  {sparklePositions.map((sparkle, i) => (
                    <motion.div
                      key={i}
                      className="absolute rounded-full bg-white/60 sparkle-dot"
                      style={{
                        left: sparkle.x,
                        top: sparkle.y,
                        width: sparkle.size,
                        height: sparkle.size,
                        animationDelay: `${sparkle.delay}s`,
                      }}
                    />
                  ))}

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
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
