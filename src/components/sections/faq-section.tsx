'use client';

import { motion } from 'framer-motion';
import { HelpCircle, MessageCircle, Search } from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const faqs = [
  {
    question: 'What types of properties do you deal in?',
    answer: 'I specialize in a wide range of properties including residential plots, premium flats, luxury villas, modern apartments, and commercial spaces. Whether you\'re looking for an investment opportunity or your dream home, I can help you find the perfect property.',
    category: 'General',
  },
  {
    question: 'Are all properties RERA verified?',
    answer: 'Yes, all the properties I deal with are RERA verified. I believe in complete transparency and ensure that every property meets the regulatory standards. You can verify the RERA ID for any property directly on the listing.',
    category: 'Legal',
  },
  {
    question: 'What areas/cities do you cover?',
    answer: 'I primarily operate in Gurgaon, Delhi NCR, Noida, Faridabad, and surrounding areas. These are some of the fastest-growing real estate markets in India with excellent investment potential.',
    category: 'Location',
  },
  {
    question: 'What is the typical process for buying a property through you?',
    answer: 'The process is simple: 1) Share your requirements and budget, 2) I\'ll shortlist the best properties for you, 3) We\'ll visit the properties together, 4) Once you decide, I handle all paperwork and negotiations, 5) Smooth handover with post-sale support. I\'m with you at every step!',
    category: 'Process',
  },
  {
    question: 'Do you charge any brokerage or hidden fees?',
    answer: 'I believe in complete transparency. All costs are discussed upfront before any agreement. There are no hidden charges. The pricing you see is what you get, and I always ensure my clients get the best deal possible.',
    category: 'Pricing',
  },
  {
    question: 'Can you help with home loan assistance?',
    answer: 'Absolutely! I have partnerships with leading banks and NBFCs to help you secure the best home loan rates. I\'ll guide you through the entire loan process and help you with documentation.',
    category: 'Financial',
  },
  {
    question: 'What makes you different from other real estate agents?',
    answer: 'With my experience at Money Tree and over ₹10 Crore in successful transactions, I bring institutional-grade expertise with personalized service. I focus on understanding your needs rather than pushing sales. My clients appreciate my honest advice, market knowledge, and commitment to finding the right property — not just any property.',
    category: 'General',
  },
  {
    question: 'Do you provide post-sale support?',
    answer: 'Yes! My relationship doesn\'t end at the sale. I provide post-sale support including property management guidance, rental assistance, resale advice, and market updates. Many of my clients come back for their next investment!',
    category: 'Support',
  },
];

const categoryColors: Record<string, string> = {
  General: 'bg-amber-50 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300',
  Legal: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300',
  Location: 'bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300',
  Process: 'bg-violet-50 text-violet-700 dark:bg-violet-900/30 dark:text-violet-300',
  Pricing: 'bg-orange-50 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300',
  Financial: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300',
  Support: 'bg-rose-50 text-rose-700 dark:bg-rose-900/30 dark:text-rose-300',
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.05 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4 },
  },
};

export default function FAQSection() {
  return (
    <section id="faq" className="py-20 sm:py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-amber-50/30 to-transparent dark:via-amber-950/10" />
      <div className="absolute top-0 left-0 right-0 section-divider" />

      {/* Background decorations */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-amber-200/10 rounded-full blur-3xl animate-blob" />
      <div className="absolute bottom-20 left-10 w-80 h-80 bg-emerald-200/10 rounded-full blur-3xl animate-blob animation-delay-4000" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-amber-50 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 text-sm font-medium mb-4">
            <HelpCircle className="w-3.5 h-3.5 inline mr-1.5 -mt-0.5" />
            FAQ
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
            Frequently Asked{' '}
            <span className="gradient-text">Questions</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-xl mx-auto">
            Everything you need to know about working with me. Can&apos;t find what you&apos;re looking for? Just ask!
          </p>
        </motion.div>

        {/* Quick category pills */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-2 mb-8"
        >
          {['General', 'Legal', 'Process', 'Pricing', 'Financial'].map((cat) => (
            <span
              key={cat}
              className={`px-3 py-1 rounded-full text-xs font-medium ${categoryColors[cat] || 'bg-muted text-muted-foreground'}`}
            >
              {cat}
            </span>
          ))}
        </motion.div>

        {/* FAQ Accordion */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
        >
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, index) => (
              <motion.div key={index} variants={itemVariants}>
                <AccordionItem
                  value={`item-${index}`}
                  className="group border border-border/50 rounded-xl px-5 sm:px-6 data-[state=open]:border-amber-300 dark:data-[state=open]:border-amber-700 data-[state=open]:shadow-lg data-[state=open]:shadow-amber-500/5 transition-all duration-300 bg-card hover:border-amber-200 dark:hover:border-amber-800"
                >
                  <AccordionTrigger className="text-left text-sm sm:text-base font-semibold hover:no-underline hover:text-amber-600 dark:hover:text-amber-400 py-4 sm:py-5 gap-3">
                    <span className="flex items-center gap-3 flex-1">
                      <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-gradient-to-br from-amber-50 to-amber-100 dark:from-amber-900/40 dark:to-amber-800/40 flex items-center justify-center shrink-0 text-xs font-bold text-amber-600 dark:text-amber-400 group-hover:scale-110 transition-transform">
                        {index + 1}
                      </span>
                      <span className="flex-1">{faq.question}</span>
                      <span className={`hidden sm:inline-flex px-2 py-0.5 rounded-full text-[10px] font-medium shrink-0 ${categoryColors[faq.category] || ''}`}>
                        {faq.category}
                      </span>
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="text-sm text-muted-foreground leading-relaxed pb-5 pl-10 sm:pl-11">
                    <div className="pr-2">
                      {faq.answer}
                    </div>
                  </AccordionContent>
                </AccordionItem>
              </motion.div>
            ))}
          </Accordion>
        </motion.div>

        {/* Contact CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-12 text-center"
        >
          <div className="inline-flex flex-col items-center gap-4 p-6 rounded-2xl bg-card border border-border/50 shadow-sm">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-50 to-emerald-50 dark:from-amber-900/30 dark:to-emerald-900/30 flex items-center justify-center">
              <Search className="w-5 h-5 text-amber-600 dark:text-amber-400" />
            </div>
            <div>
              <p className="font-semibold text-sm mb-1">Still have questions?</p>
              <p className="text-xs text-muted-foreground">Get personalized answers directly from Abhijeet</p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 text-white text-sm font-medium shadow-lg shadow-amber-500/25 hover:from-amber-600 hover:to-amber-700 transition-all magnetic-hover"
              >
                <MessageCircle className="w-4 h-4" />
                Ask Me Directly
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
