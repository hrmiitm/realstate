'use client';

import { motion } from 'framer-motion';
import aboutContent from '@content/about.json';
import { getIcon } from '@/lib/icon-map';
import { CheckCircle2, Sparkles } from 'lucide-react';

const highlights = aboutContent.highlights.map((h) => ({
  ...h,
  icon: getIcon(h.icon),
}));

const services = aboutContent.services.map((s) => ({
  ...s,
  icon: getIcon(s.icon),
}));

const timelineMilestones = aboutContent.timeline;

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

// Resolve profile badge icon at module level
const ProfileBadgeIcon = getIcon(aboutContent.profile.badgeIcon);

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
            {aboutContent.sectionTitle}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
            {aboutContent.heading.prefix}{' '}
            <span className="gradient-text">{aboutContent.heading.highlight}</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            {aboutContent.subtitle}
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
          {highlights.map((item) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                variants={itemVariants}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="group p-6 rounded-2xl bg-card border border-border/50 hover:border-amber-200 dark:hover:border-amber-800 shadow-sm hover:shadow-lg hover:shadow-amber-500/5 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-50 to-amber-100 dark:from-amber-900/30 dark:to-amber-800/30 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Icon className="w-6 h-6 text-amber-600 dark:text-amber-400" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
              </motion.div>
            );
          })}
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
              <ProfileBadgeIcon className="w-3.5 h-3.5" />
              <span className="font-medium">{aboutContent.profile.badge}</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold leading-tight">
              {aboutContent.profile.name}
            </h3>
            {aboutContent.profile.paragraphs.map((paragraph, index) => (
              <p key={index} className="text-muted-foreground leading-relaxed" dangerouslySetInnerHTML={{
                __html: paragraph
                  .replace(/Money Tree/g, '<span class="font-semibold text-foreground">Money Tree</span>')
                  .replace(/more than ₹10 Crore/g, '<span class="font-semibold text-amber-600 dark:text-amber-400">more than ₹10 Crore</span>')
              }} />
            ))}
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
              {services.map((service, index) => {
                const Icon = service.icon;
                return (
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
                      <Icon className="w-4 h-4 text-amber-600 dark:text-amber-400" />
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
                );
              })}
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
                      {aboutContent.whyChooseMe.map((item, i) => (
                        <li key={i} className="flex items-start gap-2.5">
                          <CheckCircle2 className="w-4.5 h-4.5 mt-0.5 shrink-0 text-amber-200" />
                          <span className="text-sm">{item}</span>
                        </li>
                      ))}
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
