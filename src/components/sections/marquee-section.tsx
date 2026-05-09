'use client';

import marqueeContent from '@content/marquee.json';
import { getIcon } from '@/lib/icon-map';

const items = marqueeContent.items.map((item) => ({
  ...item,
  icon: getIcon(item.icon),
}));

export default function MarqueeSection() {
  return (
    <section className="py-4 overflow-hidden border-y border-border/40 bg-amber-50/30 dark:bg-amber-950/10">
      <div className="marquee-wrapper">
        {/* First copy */}
        <div className="marquee-track">
          {items.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={`a-${index}`}
                className="flex items-center gap-2 whitespace-nowrap px-4 py-1.5 rounded-full bg-card border border-border/30"
              >
                <Icon className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                <span className="text-sm font-medium">{item.text}</span>
                <span className="text-[11px] text-muted-foreground px-1.5 py-0.5 rounded-full bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-300">
                  {item.tag}
                </span>
              </div>
            );
          })}
        </div>

        {/* Second copy for seamless loop */}
        <div className="marquee-track" aria-hidden="true">
          {items.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={`b-${index}`}
                className="flex items-center gap-2 whitespace-nowrap px-4 py-1.5 rounded-full bg-card border border-border/30"
              >
                <Icon className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                <span className="text-sm font-medium">{item.text}</span>
                <span className="text-[11px] text-muted-foreground px-1.5 py-0.5 rounded-full bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-300">
                  {item.tag}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* CSS-only marquee animation */}
      <style jsx>{`
        .marquee-wrapper {
          display: flex;
          width: max-content;
          animation: marquee-scroll 40s linear infinite;
        }
        .marquee-wrapper:hover {
          animation-play-state: paused;
        }
        .marquee-track {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding-right: 0.75rem;
          flex-shrink: 0;
        }
        @keyframes marquee-scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
}
