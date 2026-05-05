'use client';

import { motion } from 'framer-motion';
import { ChevronDown, HelpCircle } from 'lucide-react';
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
  },
  {
    question: 'Are all properties RERA verified?',
    answer: 'Yes, all the properties I deal with are RERA verified. I believe in complete transparency and ensure that every property meets the regulatory standards. You can verify the RERA ID for any property directly on the listing.',
  },
  {
    question: 'What areas/cities do you cover?',
    answer: 'I primarily operate in Gurgaon, Delhi NCR, Noida, Faridabad, and surrounding areas. These are some of the fastest-growing real estate markets in India with excellent investment potential.',
  },
  {
    question: 'What is the typical process for buying a property through you?',
    answer: 'The process is simple: 1) Share your requirements and budget, 2) I\'ll shortlist the best properties for you, 3) We\'ll visit the properties together, 4) Once you decide, I handle all paperwork and negotiations, 5) Smooth handover with post-sale support. I\'m with you at every step!',
  },
  {
    question: 'Do you charge any brokerage or hidden fees?',
    answer: 'I believe in complete transparency. All costs are discussed upfront before any agreement. There are no hidden charges. The pricing you see is what you get, and I always ensure my clients get the best deal possible.',
  },
  {
    question: 'Can you help with home loan assistance?',
    answer: 'Absolutely! I have partnerships with leading banks and NBFCs to help you secure the best home loan rates. I\'ll guide you through the entire loan process and help you with documentation.',
  },
  {
    question: 'What makes you different from other real estate agents?',
    answer: 'With my experience at Money Tree and over ₹10 Crore in successful transactions, I bring institutional-grade expertise with personalized service. I focus on understanding your needs rather than pushing sales. My clients appreciate my honest advice, market knowledge, and commitment to finding the right property — not just any property.',
  },
  {
    question: 'Do you provide post-sale support?',
    answer: 'Yes! My relationship doesn\'t end at the sale. I provide post-sale support including property management guidance, rental assistance, resale advice, and market updates. Many of my clients come back for their next investment!',
  },
];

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
    <section id="faq" className="py-20 sm:py-28 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-amber-50/30 to-transparent dark:via-amber-950/10" />
      <div className="absolute top-0 left-0 right-0 section-divider" />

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
                  className="border border-border/50 rounded-xl px-6 data-[state=open]:border-amber-200 dark:data-[state=open]:border-amber-800 data-[state=open]:shadow-md data-[state=open]:shadow-amber-500/5 transition-all duration-300 bg-card"
                >
                  <AccordionTrigger className="text-left text-sm sm:text-base font-semibold hover:no-underline hover:text-amber-600 dark:hover:text-amber-400 py-5 gap-3">
                    <span className="flex items-center gap-3">
                      <span className="w-7 h-7 rounded-lg bg-amber-50 dark:bg-amber-900/30 flex items-center justify-center shrink-0 text-xs font-bold text-amber-600 dark:text-amber-400">
                        {index + 1}
                      </span>
                      {faq.question}
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="text-sm text-muted-foreground leading-relaxed pb-5 pl-10">
                    {faq.answer}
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
          className="mt-10 text-center"
        >
          <p className="text-sm text-muted-foreground mb-3">
            Still have questions?
          </p>
          <button
            onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 text-white text-sm font-medium shadow-lg shadow-amber-500/25 hover:from-amber-600 hover:to-amber-700 transition-all"
          >
            Ask Me Directly
          </button>
        </motion.div>
      </div>
    </section>
  );
}
