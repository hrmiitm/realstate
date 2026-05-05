'use client';

import { motion } from 'framer-motion';
import { Star, Quote, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

const testimonials = [
  {
    name: 'Rajesh Sharma',
    role: 'Business Owner',
    location: 'Gurgaon',
    text: 'Abhijeet helped us find the perfect villa in Sector 45. His market knowledge is exceptional, and he guided us through the entire process seamlessly. Highly recommended!',
    rating: 5,
    property: '4BHK Villa',
    color: 'from-amber-400 to-amber-600',
  },
  {
    name: 'Priya Verma',
    role: 'IT Professional',
    location: 'Delhi',
    text: 'As a first-time buyer, I was nervous about the process. Abhijeet made everything so easy and transparent. Got a beautiful 3BHK flat within my budget. Thank you!',
    rating: 5,
    property: '3BHK Flat',
    color: 'from-emerald-400 to-emerald-600',
  },
  {
    name: 'Mohammed Khan',
    role: 'Investor',
    location: 'Faridabad',
    text: "I've invested in multiple plots through Abhijeet. His understanding of market trends and future growth potential is unmatched. Great returns on all my investments!",
    rating: 5,
    property: 'Residential Plots',
    color: 'from-amber-500 to-emerald-500',
  },
  {
    name: 'Anita Gupta',
    role: 'Doctor',
    location: 'Gurgaon',
    text: 'Professional, honest, and dedicated. Abhijeet found us our dream apartment on Dwarka Expressway. His post-sale support was also very helpful.',
    rating: 5,
    property: 'Premium Apartment',
    color: 'from-amber-400 to-orange-500',
  },
  {
    name: 'Vikram Singh',
    role: 'Retired Army Officer',
    location: 'Noida',
    text: 'Found an excellent residential plot in a developing area. Abhijeet\'s advice on location and pricing was spot on. Very trustworthy consultant.',
    rating: 4,
    property: 'Residential Plot',
    color: 'from-emerald-400 to-teal-500',
  },
  {
    name: 'Sneha Patel',
    role: 'Entrepreneur',
    location: 'Gurgaon',
    text: 'Bought a commercial shop through Abhijeet for my business. His understanding of commercial real estate is excellent. The location he suggested has great footfall.',
    rating: 5,
    property: 'Commercial Space',
    color: 'from-amber-400 to-amber-600',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

export default function TestimonialsSection() {
  const scrollToContact = () => {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="testimonials" className="py-20 sm:py-28 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-b from-emerald-50/30 via-amber-50/20 to-transparent dark:from-emerald-950/10 dark:via-amber-950/10" />
      <div className="absolute top-0 left-0 right-0 section-divider" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-amber-200/20 rounded-full blur-3xl animate-blob" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-emerald-200/20 rounded-full blur-3xl animate-blob animation-delay-2000" />

      {/* Decorative dot pattern */}
      <div className="absolute inset-0 dot-pattern opacity-[0.2]" />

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
            Client Testimonials
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
            What My{' '}
            <span className="gradient-text">Clients Say</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Real stories from real clients who trusted me with their property journey.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              variants={itemVariants}
              whileHover={{ y: -6, transition: { duration: 0.25 } }}
              className="group relative p-6 rounded-2xl bg-card border border-border/50 hover:border-amber-200 dark:hover:border-amber-800 shadow-sm hover:shadow-xl hover:shadow-amber-500/8 transition-all duration-300 card-shine"
            >
              {/* Gradient top accent */}
              <div className={`absolute top-0 left-6 right-6 h-0.5 bg-gradient-to-r ${testimonial.color} rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

              {/* Quote icon */}
              <motion.div
                className="absolute top-4 right-4 opacity-5 group-hover:opacity-15 transition-opacity duration-300"
                whileHover={{ scale: 1.2, rotate: 10 }}
              >
                <Quote className="w-14 h-14 text-amber-500" />
              </motion.div>

              {/* Rating */}
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 + i * 0.05 }}
                  >
                    <Star
                      className={`w-4 h-4 ${
                        i < testimonial.rating
                          ? 'text-amber-400 fill-amber-400'
                          : 'text-gray-200 dark:text-gray-700'
                      }`}
                    />
                  </motion.div>
                ))}
              </div>

              {/* Text */}
              <p className="text-sm text-muted-foreground leading-relaxed mb-6 relative z-10">
                &ldquo;{testimonial.text}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-border/50">
                <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${testimonial.color} flex items-center justify-center text-white font-bold text-sm shadow-md group-hover:scale-110 transition-transform duration-300`}>
                  {testimonial.name.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-sm truncate group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">{testimonial.name}</p>
                  <p className="text-xs text-muted-foreground">{testimonial.role} • {testimonial.location}</p>
                </div>
                <span className="text-xs px-2.5 py-1 rounded-full bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-300 font-medium whitespace-nowrap border border-amber-100 dark:border-amber-800/30">
                  {testimonial.property}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Trust Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-14 flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          <div className="inline-flex items-center gap-4 px-6 py-3.5 rounded-2xl bg-card border border-border/50 shadow-md hover:shadow-lg transition-shadow">
            <div className="flex -space-x-2">
              {['R', 'P', 'M', 'A', 'V'].map((letter, i) => (
                <div
                  key={i}
                  className="w-8 h-8 rounded-full bg-gradient-to-br from-amber-400 to-emerald-500 flex items-center justify-center text-white text-xs font-bold border-2 border-background"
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
            className="rounded-full border-amber-200 dark:border-amber-800 text-amber-700 dark:text-amber-300 hover:bg-amber-50 dark:hover:bg-amber-900/20 gap-2 magnetic-hover"
          >
            <MessageCircle className="w-4 h-4" />
            Share Your Experience
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
