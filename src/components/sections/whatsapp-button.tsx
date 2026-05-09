'use client';

import { MessageCircle } from 'lucide-react';
import siteConfig from '@content/site.json';
import { getWhatsAppUrl } from '@/lib/content-helpers';
import { useTracer } from '@/hooks/use-tracer';

export default function WhatsAppButton() {
  const { trackWhatsAppOpen } = useTracer();

  return (
    <a
      href={getWhatsAppUrl("Hi Abhijeet, I'm interested in your properties", siteConfig.whatsapp)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackWhatsAppOpen('Floating button')}
      className="fixed bottom-20 sm:bottom-6 right-4 sm:right-6 z-40 w-12 h-12 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white shadow-lg hover:shadow-xl flex items-center justify-center transition-all duration-200 hover:scale-110 group"
      title="Chat on WhatsApp"
    >
      <MessageCircle className="w-5 h-5" />

      {/* Tooltip on hover - desktop only */}
      <span className="hidden sm:block absolute right-full mr-3 px-3 py-1.5 rounded-lg bg-gray-900 text-white text-xs font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-lg">
        Chat on WhatsApp
      </span>
    </a>
  );
}
