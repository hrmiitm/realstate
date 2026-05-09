'use client';

import { useEffect, useRef, useState } from 'react';
import statsContent from '@content/stats.json';
import { getIcon } from '@/lib/icon-map';

interface StatItem {
  icon: React.ElementType;
  value: number;
  suffix: string;
  prefix: string;
  label: string;
  description: string;
}

const stats: StatItem[] = statsContent.stats.map((s) => ({
  icon: getIcon(s.icon),
  value: s.value,
  suffix: s.suffix,
  prefix: s.prefix,
  label: s.label,
  description: s.description,
}));

// CSS-based counter — no Framer Motion
function AnimatedCounter({ value, prefix, suffix, duration = 2000 }: { value: number; prefix: string; suffix: string; duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          let startTime: number | null = null;
          let animationFrame: number;

          const animate = (timestamp: number) => {
            if (!startTime) startTime = timestamp;
            const progress = Math.min((timestamp - startTime) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3); // ease out cubic
            setCount(Math.floor(eased * value));

            if (progress < 1) {
              animationFrame = requestAnimationFrame(animate);
            } else {
              setCount(value);
            }
          };

          animationFrame = requestAnimationFrame(animate);
          return () => {
            if (animationFrame) cancelAnimationFrame(animationFrame);
          };
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [value, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}{count}{suffix}
    </span>
  );
}

export default function StatsSection() {
  return (
    <section className="py-16 sm:py-24 relative overflow-hidden">
      {/* Clean gradient — no blobs, no mesh */}
      <div className="absolute inset-0 bg-gradient-to-r from-amber-600 via-amber-500 to-emerald-600" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 reveal">
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            {statsContent.heading}
          </h2>
          <p className="mt-3 text-amber-100 text-lg max-w-xl mx-auto">
            {statsContent.subtitle}
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6 reveal">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="group text-center p-5 sm:p-6 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 hover:border-white/40 transition-all duration-300"
              >
                <div className="w-12 h-12 mx-auto rounded-xl bg-white/20 flex items-center justify-center mb-3 group-hover:scale-110 group-hover:bg-white/30 transition-all duration-300">
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <p className="text-3xl sm:text-4xl font-bold text-white mb-1">
                  <AnimatedCounter value={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
                </p>
                <p className="text-sm font-semibold text-white/90">{stat.label}</p>
                <p className="text-xs text-white/60 mt-1">{stat.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
