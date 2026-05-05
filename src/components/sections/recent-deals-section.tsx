'use client';

import { motion } from 'framer-motion';
import { CheckCircle2, TrendingUp, Home, MapPin, BadgeCheck, Building2, Castle, LandPlot, Store, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const deals = [
  {
    type: 'Villa',
    location: 'Sector 45, Gurgaon',
    value: '₹2.5 Cr',
    status: 'Completed',
    buyer: 'A Family from Delhi',
    highlight: 'Premium 4BHK with private pool',
    date: 'Jan 2025',
  },
  {
    type: 'Plot',
    location: 'Sector 92, Gurgaon',
    value: '₹45 L',
    status: 'Completed',
    buyer: 'Investor Group',
    highlight: '200 Sq Yd RERA-approved plot',
    date: 'Dec 2024',
  },
  {
    type: 'Apartment',
    location: 'Dwarka Expressway, Gurgaon',
    value: '₹1.2 Cr',
    status: 'Completed',
    buyer: 'IT Professional Couple',
    highlight: '3BHK with city views',
    date: 'Nov 2024',
  },
  {
    type: 'Commercial',
    location: 'Sector 29, Gurgaon',
    value: '₹80 L',
    status: 'Completed',
    buyer: 'Restaurant Chain',
    highlight: 'High footfall commercial shop',
    date: 'Oct 2024',
  },
  {
    type: 'Flat',
    location: 'Sohna Road, Gurgaon',
    value: '₹75 L',
    status: 'Completed',
    buyer: 'Young Professional',
    highlight: '2BHK smart home flat',
    date: 'Sep 2024',
  },
  {
    type: 'Villa',
    location: 'Golf Course Road, Gurgaon',
    value: '₹5.5 Cr',
    status: 'Completed',
    buyer: 'NRI Family',
    highlight: '5BHK ultra-luxury with elevator',
    date: 'Aug 2024',
  },
];

const typeIcons: Record<string, React.ElementType> = {
  Villa: Castle,
  Plot: LandPlot,
  Apartment: Building2,
  Commercial: Store,
  Flat: Home,
};

const typeColors: Record<string, string> = {
  Villa: 'from-amber-400 to-amber-500',
  Plot: 'from-emerald-400 to-emerald-500',
  Apartment: 'from-amber-400 to-orange-500',
  Commercial: 'from-emerald-400 to-teal-500',
  Flat: 'from-amber-300 to-amber-500',
};

const typeBgColors: Record<string, string> = {
  Villa: 'bg-amber-50 dark:bg-amber-900/20 text-amber-600 dark:text-amber-400',
  Plot: 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400',
  Apartment: 'bg-orange-50 dark:bg-orange-900/20 text-orange-600 dark:text-orange-400',
  Commercial: 'bg-teal-50 dark:bg-teal-900/20 text-teal-600 dark:text-teal-400',
  Flat: 'bg-amber-50 dark:bg-amber-900/20 text-amber-600 dark:text-amber-400',
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.4 },
  },
};

export default function RecentDealsSection() {
  const scrollToProperties = () => {
    document.querySelector('#properties')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="py-20 sm:py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-emerald-50/20 to-transparent dark:via-emerald-950/10" />
      <div className="absolute top-0 left-0 right-0 section-divider" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 text-sm font-medium mb-4">
            <TrendingUp className="w-3.5 h-3.5 inline mr-1.5 -mt-0.5" />
            Track Record
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
            Recent{' '}
            <span className="gradient-text">Successful Deals</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            A glimpse of recently completed transactions. Every deal is a testament to trust and expertise.
          </p>
        </motion.div>

        {/* Timeline */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="max-w-3xl mx-auto"
        >
          {deals.map((deal, index) => {
            const Icon = typeIcons[deal.type] || Home;
            const gradientColor = typeColors[deal.type] || 'from-amber-400 to-amber-500';
            const bgColor = typeBgColors[deal.type] || 'bg-amber-50 dark:bg-amber-900/20 text-amber-600';
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                className="relative pl-10 sm:pl-12 pb-8 last:pb-0 group"
              >
                {/* Timeline line */}
                <div className="absolute left-[11px] sm:left-[13px] top-6 bottom-0 w-px bg-gradient-to-b from-border/80 via-border/40 to-transparent group-last:hidden" />

                {/* Timeline dot */}
                <div className={`absolute left-0 top-1 w-6 h-6 rounded-full bg-gradient-to-br ${gradientColor} flex items-center justify-center ring-4 ring-background shadow-md group-hover:scale-110 transition-transform`}>
                  <CheckCircle2 className="w-3.5 h-3.5 text-white" />
                </div>

                {/* Content */}
                <div className="p-4 sm:p-5 rounded-xl bg-card border border-border/50 hover:border-emerald-200 dark:hover:border-emerald-800 shadow-sm hover:shadow-lg hover:shadow-emerald-500/5 transition-all duration-300 ml-2 group-hover:-translate-y-0.5 card-shine">
                  <div className="flex items-start justify-between gap-3 flex-wrap">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1.5">
                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold uppercase tracking-wider ${bgColor}`}>
                          <Icon className="w-3 h-3" />
                          {deal.type}
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs text-emerald-600 dark:text-emerald-400 font-medium">
                          <BadgeCheck className="w-3 h-3" />
                          {deal.status}
                        </span>
                        <span className="text-[10px] text-muted-foreground">{deal.date}</span>
                      </div>
                      <p className="font-semibold text-sm mb-1 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">{deal.highlight}</p>
                      <p className="text-xs text-muted-foreground flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {deal.location}
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="font-bold text-lg gradient-text">{deal.value}</p>
                      <p className="text-xs text-muted-foreground">{deal.buyer}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-12 text-center"
        >
          <Button
            onClick={scrollToProperties}
            variant="outline"
            className="rounded-full border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-50 dark:hover:bg-emerald-900/20 gap-2 magnetic-hover"
          >
            View All Properties
            <ArrowRight className="w-4 h-4" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
