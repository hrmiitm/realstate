'use client';

import { motion } from 'framer-motion';
import { CheckCircle2, TrendingUp, Home, MapPin, BadgeCheck } from 'lucide-react';

const deals = [
  {
    type: 'Villa',
    location: 'Sector 45, Gurgaon',
    value: '₹2.5 Cr',
    status: 'Completed',
    buyer: 'A Family from Delhi',
    highlight: 'Premium 4BHK with private pool',
  },
  {
    type: 'Plot',
    location: 'Sector 92, Gurgaon',
    value: '₹45 L',
    status: 'Completed',
    buyer: 'Investor Group',
    highlight: '200 Sq Yd RERA-approved plot',
  },
  {
    type: 'Apartment',
    location: 'Dwarka Expressway, Gurgaon',
    value: '₹1.2 Cr',
    status: 'Completed',
    buyer: 'IT Professional Couple',
    highlight: '3BHK with city views',
  },
  {
    type: 'Commercial',
    location: 'Sector 29, Gurgaon',
    value: '₹80 L',
    status: 'Completed',
    buyer: 'Restaurant Chain',
    highlight: 'High footfall commercial shop',
  },
  {
    type: 'Flat',
    location: 'Sohna Road, Gurgaon',
    value: '₹75 L',
    status: 'Completed',
    buyer: 'Young Professional',
    highlight: '2BHK smart home flat',
  },
  {
    type: 'Villa',
    location: 'Golf Course Road, Gurgaon',
    value: '₹5.5 Cr',
    status: 'Completed',
    buyer: 'NRI Family',
    highlight: '5BHK ultra-luxury with elevator',
  },
];

const typeIcons: Record<string, React.ElementType> = {
  Villa: Home,
  Plot: MapPin,
  Apartment: Home,
  Commercial: TrendingUp,
  Flat: Home,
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
  return (
    <section className="py-20 sm:py-28 relative">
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
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                className="relative pl-8 pb-8 last:pb-0 group"
              >
                {/* Timeline line */}
                <div className="absolute left-3 top-0 bottom-0 w-px bg-border/50 group-last:hidden" />

                {/* Timeline dot */}
                <div className="absolute left-0 top-1 w-6 h-6 rounded-full bg-gradient-to-br from-emerald-400 to-amber-500 flex items-center justify-center ring-4 ring-background">
                  <CheckCircle2 className="w-3.5 h-3.5 text-white" />
                </div>

                {/* Content */}
                <div className="p-4 sm:p-5 rounded-xl bg-card border border-border/50 hover:border-emerald-200 dark:hover:border-emerald-800 shadow-sm hover:shadow-md transition-all duration-300 ml-2">
                  <div className="flex items-start justify-between gap-3 flex-wrap">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <Icon className="w-4 h-4 text-amber-500 shrink-0" />
                        <span className="text-xs font-semibold text-amber-600 dark:text-amber-400 uppercase tracking-wider">
                          {deal.type}
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs text-emerald-600 dark:text-emerald-400">
                          <BadgeCheck className="w-3 h-3" />
                          {deal.status}
                        </span>
                      </div>
                      <p className="font-semibold text-sm mb-0.5">{deal.highlight}</p>
                      <p className="text-xs text-muted-foreground">{deal.location}</p>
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
      </div>
    </section>
  );
}
