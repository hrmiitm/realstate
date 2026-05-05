'use client';

import { motion } from 'framer-motion';
import { Home, Building2, LandPlot, Castle, Store, ArrowRight } from 'lucide-react';

const items = [
  { icon: LandPlot, text: 'Residential Plots', tag: 'Starting ₹24L' },
  { icon: Home, text: 'Premium Flats', tag: '2BHK & 3BHK' },
  { icon: Castle, text: 'Luxury Villas', tag: '4BHK & 5BHK' },
  { icon: Building2, text: 'Modern Apartments', tag: 'Gated Community' },
  { icon: Store, text: 'Commercial Spaces', tag: 'High ROI' },
  { icon: LandPlot, text: 'RERA Approved', tag: 'Verified' },
  { icon: Home, text: 'Smart Homes', tag: 'IoT Enabled' },
  { icon: Castle, text: 'Penthouses', tag: 'Premium' },
];

export default function MarqueeSection() {
  return (
    <section className="py-6 overflow-hidden border-y border-amber-100 dark:border-amber-900/30 bg-amber-50/30 dark:bg-amber-950/10">
      <div className="flex">
        {/* First copy */}
        <motion.div
          animate={{ x: [0, -1920] }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: 'loop',
              duration: 30,
              ease: 'linear',
            },
          }}
          className="flex shrink-0 items-center gap-8 pr-8"
        >
          {items.map((item, index) => (
            <div
              key={`a-${index}`}
              className="flex items-center gap-3 whitespace-nowrap px-4 py-2 rounded-full bg-card border border-border/30"
            >
              <item.icon className="w-4 h-4 text-amber-500 shrink-0" />
              <span className="text-sm font-medium">{item.text}</span>
              <span className="text-xs text-muted-foreground px-2 py-0.5 rounded-full bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-300">
                {item.tag}
              </span>
            </div>
          ))}
        </motion.div>

        {/* Second copy for seamless loop */}
        <motion.div
          animate={{ x: [0, -1920] }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: 'loop',
              duration: 30,
              ease: 'linear',
            },
          }}
          className="flex shrink-0 items-center gap-8 pr-8"
        >
          {items.map((item, index) => (
            <div
              key={`b-${index}`}
              className="flex items-center gap-3 whitespace-nowrap px-4 py-2 rounded-full bg-card border border-border/30"
            >
              <item.icon className="w-4 h-4 text-amber-500 shrink-0" />
              <span className="text-sm font-medium">{item.text}</span>
              <span className="text-xs text-muted-foreground px-2 py-0.5 rounded-full bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-300">
                {item.tag}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
