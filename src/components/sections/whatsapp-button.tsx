'use client';

import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import siteConfig from '@content/site.json';
import { getWhatsAppUrl } from '@/lib/content-helpers';

export default function WhatsAppButton() {
  return (
    <motion.a
      href={getWhatsAppUrl("Hi Abhijeet, I'm interested in your properties", siteConfig.whatsapp)}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 2, duration: 0.4, type: 'spring', stiffness: 200 }}
      whileHover={{ scale: 1.15 }}
      whileTap={{ scale: 0.9 }}
      className="fixed bottom-24 left-4 sm:left-6 z-40 w-14 h-14 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white shadow-xl shadow-emerald-500/30 flex items-center justify-center transition-colors group"
      title="Chat on WhatsApp"
    >
      {/* Floating animation ring */}
      <span className="absolute inset-0 rounded-full bg-emerald-400 animate-ping opacity-20" style={{ animationDuration: '2s' }} />
      
      <MessageCircle className="w-6 h-6 relative z-10 group-hover:animate-bounce" />
      
      {/* Tooltip on hover */}
      <span className="absolute left-full ml-3 px-3 py-1.5 rounded-lg bg-gray-900 text-white text-xs font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-lg">
        Chat with us
        <span className="absolute left-0 top-1/2 -translate-x-1 -translate-y-1/2 w-2 h-2 bg-gray-900 rotate-45" />
      </span>
    </motion.a>
  );
}
