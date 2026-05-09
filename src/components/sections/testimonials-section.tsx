'use client';

import { Star, MessageCircle, Quote } from 'lucide-react';
import { Button } from '@/components/ui/button';
import testimonialsContent from '@content/testimonials.json';
import { useTracer } from '@/hooks/use-tracer';

const testimonials = testimonialsContent.testimonials;

export default function TestimonialsSection() {
  const { trackClick, trackCTA } = useTracer();
  const scrollToContact = () => {
    trackCTA('testimonials', 'Share Your Experience');
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="testimonials" className="py-16 sm:py-24 relative">
      {/* Subtle top divider */}
      <div className="absolute top-0 left-0 right-0 section-divider" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 reveal">
          <span className="inline-block px-3 py-1 rounded-full bg-amber-50 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 text-xs font-medium mb-3">
            {testimonialsContent.sectionTitle}
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight">
            {testimonialsContent.heading.prefix}{' '}
            <span className="gradient-text">{testimonialsContent.heading.highlight}</span>
          </h2>
          <p className="mt-3 text-muted-foreground max-w-xl mx-auto">
            {testimonialsContent.subtitle}
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.name}
              className={`reveal reveal-delay-${Math.min(index + 1, 3)} group relative p-5 sm:p-6 rounded-2xl bg-card border border-border/50 hover:border-amber-200 dark:hover:border-amber-800 shadow-sm hover:shadow-md transition-all duration-300`}
            >
              {/* Subtle quote accent */}
              <Quote className="absolute top-4 right-4 w-8 h-8 text-amber-500/10" />

              {/* Star Rating */}
              <div className="flex gap-0.5 mb-3">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < testimonial.rating
                        ? 'text-amber-400 fill-amber-400'
                        : 'text-gray-200 dark:text-gray-700'
                    }`}
                  />
                ))}
              </div>

              {/* Testimonial Text */}
              <p className="text-sm text-muted-foreground leading-relaxed mb-4 relative z-10">
                &ldquo;{testimonial.text}&rdquo;
              </p>

              {/* Author Info */}
              <div className="flex items-center gap-3 pt-4 border-t border-border/50">
                <div className={`w-9 h-9 rounded-full bg-gradient-to-br ${testimonial.color} flex items-center justify-center text-white font-bold text-xs shrink-0`}>
                  {testimonial.name.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold truncate">{testimonial.name}</p>
                  <p className="text-xs text-muted-foreground">{testimonial.role} &middot; {testimonial.location}</p>
                </div>
                <span className="text-xs px-2 py-1 rounded-full bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-300 font-medium whitespace-nowrap border border-amber-100 dark:border-amber-800/30">
                  {testimonial.property}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Trust Summary */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 reveal">
          <div className="inline-flex items-center gap-3 px-5 py-3 rounded-xl bg-card border border-border/50 shadow-sm">
            <div className="flex -space-x-1.5">
              {['R', 'P', 'M', 'A', 'V'].map((letter, i) => (
                <div
                  key={i}
                  className="w-7 h-7 rounded-full bg-gradient-to-br from-amber-400 to-emerald-500 flex items-center justify-center text-white text-[10px] font-bold border-2 border-background"
                >
                  {letter}
                </div>
              ))}
            </div>
            <div className="text-left">
              <p className="text-sm font-semibold">50+ Happy Clients</p>
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-3 h-3 text-amber-400 fill-amber-400" />
                ))}
                <span className="text-xs text-muted-foreground ml-1">4.9/5 average</span>
              </div>
            </div>
          </div>

          <Button
            onClick={scrollToContact}
            variant="outline"
            className="rounded-full border-amber-200 dark:border-amber-800 text-amber-700 dark:text-amber-300 hover:bg-amber-50 dark:hover:bg-amber-900/20 gap-2"
          >
            <MessageCircle className="w-4 h-4" />
            Share Your Experience
          </Button>
        </div>
      </div>
    </section>
  );
}
