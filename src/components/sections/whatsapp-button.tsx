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
      transition={{ delay: 2, duration: 0.4 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-24 left-4 sm:left-6 z-40 w-12 h-12 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white shadow-xl shadow-emerald-500/30 flex items-center justify-center transition-colors"
      title="Chat on WhatsApp"
    >
      <MessageCircle className="w-5 h-5" />
    </motion.a>
  );
}
