'use client';

import { motion } from 'framer-motion';
import aboutContent from '@content/about.json';
import { getIcon } from '@/lib/icon-map';
import { useTracer } from '@/hooks/use-tracer';
import { CheckCircle2 } from 'lucide-react';

const highlights = aboutContent.highlights.map((h) => ({
  ...h,
  icon: getIcon(h.icon),
}));

const services = aboutContent.services.map((s) => ({
  ...s,
  icon: getIcon(s.icon),
}));

const timelineMilestones = aboutContent.timeline;

const ProfileBadgeIcon = getIcon(aboutContent.profile.badgeIcon);

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const staggerItem = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4 },
  },
};

export default function AboutSection() {
  const { trackClick } = useTracer();
  return (
    <section id="about" className="py-16 sm:py-24 relative">
      {/* Subtle top divider */}
      <div className="absolute top-0 left-0 right-0 section-divider" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 reveal">
          <span className="inline-block px-3 py-1 rounded-full bg-amber-50 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 text-xs font-medium mb-3">
            {aboutContent.sectionTitle}
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight">
            {aboutContent.heading.prefix}{' '}
            <span className="gradient-text">{aboutContent.heading.highlight}</span>
          </h2>
          <p className="mt-3 text-muted-foreground max-w-xl mx-auto">
            {aboutContent.subtitle}
          </p>
        </div>

        {/* Highlights Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-12">
          {highlights.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className={`reveal reveal-delay-${index + 1} group p-4 sm:p-6 rounded-2xl bg-card border border-border/50 hover:border-amber-200 dark:hover:border-amber-800 shadow-sm hover:shadow-md transition-all duration-300`}
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-amber-50 dark:bg-amber-900/30 flex items-center justify-center mb-3 sm:mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-amber-600 dark:text-amber-400" />
                </div>
                <h3 className="text-sm sm:text-base font-semibold mb-1">{item.title}</h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">{item.description}</p>
              </div>
            );
          })}
        </div>

        {/* Professional Journey Timeline */}
        <div className="mb-12 reveal">
          <h3 className="text-xl sm:text-2xl font-bold text-center mb-8">
            My <span className="gradient-text">Professional Journey</span>
          </h3>

          <div className="relative max-w-3xl mx-auto">
            {/* Timeline central line */}
            <div className="absolute left-4 sm:left-1/2 sm:-translate-x-px top-0 bottom-0 w-0.5 bg-gradient-to-b from-amber-300 via-amber-500 to-amber-300 dark:from-amber-700 dark:via-amber-500 dark:to-amber-700" />

            {timelineMilestones.map((milestone, index) => {
              const isLeft = index % 2 === 0;
              const isLatest = index === timelineMilestones.length - 1;

              return (
                <div
                  key={milestone.year}
                  className={`relative flex items-start mb-6 last:mb-0 ${
                    isLeft ? 'sm:flex-row' : 'sm:flex-row-reverse'
                  } flex-row`}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 z-10">
                    <div className={`w-3 h-3 rounded-full border-2 border-background ${
                      isLatest ? 'bg-amber-500 shadow-md shadow-amber-500/30' : 'bg-amber-400'
                    }`} />
                  </div>

                  {/* Content */}
                  <div className={`ml-10 sm:ml-0 sm:w-[calc(50%-1.5rem)] ${
                    isLeft ? 'sm:pr-6 sm:text-right' : 'sm:pl-6 sm:text-left'
                  }`}>
                    <div className="p-3 sm:p-4 rounded-xl bg-card border border-border/50 hover:border-amber-200 dark:hover:border-amber-800 transition-colors duration-300">
                      <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-bold mb-1.5 ${
                        isLatest
                          ? 'bg-amber-500 text-white'
                          : 'bg-amber-50 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300'
                      }`}>
                        {milestone.year}
                      </span>
                      <h4 className="text-sm font-semibold mb-0.5">{milestone.title}</h4>
                      <p className="text-xs text-muted-foreground leading-relaxed">{milestone.description}</p>
                    </div>
                  </div>

                  {/* Spacer */}
                  <div className="hidden sm:block sm:w-[calc(50%-1.5rem)]" />
                </div>
              );
            })}
          </div>
        </div>

        {/* About Content: Profile + Services + Why Choose Me */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          {/* Left - Profile Info */}
          <div className="space-y-5 reveal">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 text-xs font-medium">
              <ProfileBadgeIcon className="w-3.5 h-3.5" />
              <span>{aboutContent.profile.badge}</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold leading-tight">
              {aboutContent.profile.name}
            </h3>
            {aboutContent.profile.paragraphs.map((paragraph, index) => (
              <p key={index} className="text-sm sm:text-base text-muted-foreground leading-relaxed" dangerouslySetInnerHTML={{
                __html: paragraph
                  .replace(/Money Tree/g, '<span class="font-semibold text-foreground">Money Tree</span>')
                  .replace(/more than ₹10 Crore/g, '<span class="font-semibold text-amber-600 dark:text-amber-400">more than ₹10 Crore</span>')
              }} />
            ))}
          </div>

          {/* Right - Services + Why Choose Me */}
          <div className="space-y-6 reveal reveal-delay-1">
            {/* Services */}
            <div>
              <h4 className="text-lg font-semibold mb-4">What I Specialize In</h4>
              <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-50px' }}
                className="grid grid-cols-1 sm:grid-cols-2 gap-3"
              >
                {services.map((service) => {
                  const Icon = service.icon;
                  return (
                    <motion.div
                      key={service.name}
                      variants={staggerItem}
                      onClick={() => trackClick('about', `Service: ${service.name}`)}
                      className="flex items-start gap-3 p-3 rounded-xl bg-amber-50/50 dark:bg-amber-900/10 border border-amber-100 dark:border-amber-900/20 hover:border-amber-300 dark:hover:border-amber-700 transition-colors duration-300 cursor-pointer"
                    >
                      <div className="w-8 h-8 rounded-lg bg-amber-100 dark:bg-amber-800/30 flex items-center justify-center shrink-0 mt-0.5">
                        <Icon className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5 mb-0.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                          <span className="text-sm font-medium">{service.name}</span>
                        </div>
                        <p className="text-xs text-muted-foreground leading-relaxed">
                          {service.description}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </motion.div>
            </div>

            {/* Why Choose Me - Clean amber gradient card */}
            <div className="rounded-2xl bg-gradient-to-br from-amber-500 to-amber-600 p-6 text-white shadow-lg shadow-amber-500/15">
              <h4 className="font-semibold text-lg mb-3">Why Choose Me?</h4>
              <ul className="space-y-2.5">
                {aboutContent.whyChooseMe.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0 text-amber-200" />
                    <span className="text-sm text-amber-50">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
