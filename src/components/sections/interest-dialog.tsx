'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, Mail, Phone, X, Home, MapPin, Tag, Maximize, Bed, Bath, ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

interface Property {
  id: string;
  title: string;
  type: string;
  location: string;
  city: string;
  price: number;
  area: number;
  bedrooms: number | null;
  bathrooms: number | null;
}

function formatPrice(price: number): string {
  if (price >= 10000000) {
    return `₹${(price / 10000000).toFixed(1)} Cr`;
  } else if (price >= 100000) {
    return `₹${(price / 100000).toFixed(1)} L`;
  }
  return `₹${price.toLocaleString('en-IN')}`;
}

function formatArea(area: number): string {
  return `${area.toLocaleString('en-IN')} Sq Ft`;
}

// WhatsApp template messages - varied and contextual
const whatsappTemplates = [
  (p: Property) => `Hi Abhijeet! 👋\n\nI'm interested in:\n🏠 ${p.title}\n💰 ${formatPrice(p.price)}\n📍 ${p.location}, ${p.city}\n📐 ${formatArea(p.area)}\n\nCould you share more details about this property?`,
  (p: Property) => `Hello Abhijeet,\n\nI came across your listing for ${p.title} at ${p.location}, ${p.city} (${formatPrice(p.price)}) and I'm very interested.\n\nPlease share more information and availability.`,
  (p: Property) => `Hi! I'm looking to invest in a ${p.type} property and found your listing:\n\n${p.title} - ${formatPrice(p.price)}\nLocation: ${p.location}\nArea: ${formatArea(p.area)}\n\nWould love to discuss this further!`,
  (p: Property) => `Hey Abhijeet! 😊\n\nSaw the ${p.type} listing at ${p.location}:\n• ${p.title}\n• Price: ${formatPrice(p.price)}\n• Area: ${formatArea(p.area)}\n${p.bedrooms ? `• ${p.bedrooms} BHK` : ''}\n\nIs this still available? Let's connect!`,
  (p: Property) => `Namaste Abhijeet ji 🙏\n\nMain ${p.title} (${p.type}) mein interested hoon.\nLocation: ${p.location}, ${p.city}\nPrice: ${formatPrice(p.price)}\n\nKya aap details share kar sakte hain?`,
];

// Email template
function getEmailSubject(p: Property): string {
  return `Interest in ${p.title} - ${formatPrice(p.price)} at ${p.location}`;
}

function getEmailBody(p: Property): string {
  return `Dear Abhijeet,

I came across your property listing on your website and I'm very interested.

Property Details:
- Title: ${p.title}
- Type: ${p.type.charAt(0).toUpperCase() + p.type.slice(1)}
- Price: ${formatPrice(p.price)}
- Area: ${formatArea(p.area)}
- Location: ${p.location}, ${p.city}
${p.bedrooms ? `- Bedrooms: ${p.bedrooms}` : ''}
${p.bathrooms ? `- Bathrooms: ${p.bathrooms}` : ''}

I would like to know more about this property, including:
1. Current availability and possession timeline
2. Payment plan and financing options
3. Additional costs (registration, maintenance, etc.)
4. Site visit scheduling

Please feel free to reach out at your convenience.

Best regards`;
}

interface InterestDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  property: Property | null;
}

export default function InterestDialog({ open, onOpenChange, property }: InterestDialogProps) {
  const [selectedTemplate, setSelectedTemplate] = useState(0);

  if (!property) return null;

  const whatsappUrl = `https://wa.me/918182838799?text=${encodeURIComponent(whatsappTemplates[selectedTemplate](property))}`;
  const emailUrl = `mailto:everythingsinurmind@gmail.com?subject=${encodeURIComponent(getEmailSubject(property))}&body=${encodeURIComponent(getEmailBody(property))}`;
  const phoneUrl = 'tel:+918182838799';

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md p-0 overflow-hidden">
        {/* Header with gradient */}
        <div className="relative bg-gradient-to-br from-amber-500 to-amber-600 p-5 pb-4">
          <div className="absolute inset-0 opacity-10" style={{
            backgroundImage: 'radial-gradient(circle at 20% 50%, white 1px, transparent 1px), radial-gradient(circle at 80% 50%, white 1px, transparent 1px)',
            backgroundSize: '20px 20px',
          }} />
          <div className="relative">
            <DialogHeader>
              <DialogTitle className="text-white text-lg flex items-center gap-2">
                <Sparkles className="w-5 h-5" />
                Express Your Interest
              </DialogTitle>
            </DialogHeader>
            <p className="text-amber-100 text-xs mt-1">Choose how you&apos;d like to connect with Abhijeet</p>
          </div>
        </div>

        {/* Property Summary Card */}
        <div className="mx-5 mt-4 p-3 rounded-xl bg-amber-50 dark:bg-amber-900/20 border border-amber-200/50 dark:border-amber-800/30">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center shrink-0">
              <Home className="w-5 h-5 text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-sm truncate">{property.title}</p>
              <div className="flex items-center gap-1 mt-0.5">
                <MapPin className="w-3 h-3 text-amber-500 shrink-0" />
                <span className="text-xs text-muted-foreground truncate">{property.location}, {property.city}</span>
              </div>
              <div className="flex items-center gap-3 mt-1.5 text-xs text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Tag className="w-3 h-3" />
                  {formatPrice(property.price)}
                </span>
                <span className="flex items-center gap-1">
                  <Maximize className="w-3 h-3" />
                  {formatArea(property.area)}
                </span>
                {property.bedrooms && (
                  <span className="flex items-center gap-1">
                    <Bed className="w-3 h-3" />
                    {property.bedrooms} BHK
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Message Template Selector */}
        <div className="mx-5 mt-3">
          <p className="text-xs font-medium text-muted-foreground mb-2">Choose a message template:</p>
          <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-hide">
            {['Formal', 'Casual', 'Investor', 'Detailed', 'Hindi'].map((label, i) => (
              <button
                key={label}
                onClick={() => setSelectedTemplate(i)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
                  selectedTemplate === i
                    ? 'bg-amber-500 text-white shadow-md shadow-amber-500/25'
                    : 'bg-muted text-muted-foreground hover:bg-amber-100 dark:hover:bg-amber-900/30 hover:text-amber-700 dark:hover:text-amber-300'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Connect Options */}
        <div className="p-5 pt-3 space-y-2.5">
          {/* WhatsApp - Primary */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="block"
          >
            <Button className="w-full h-12 bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg shadow-emerald-500/20 rounded-xl text-sm font-medium group">
              <MessageCircle className="w-5 h-5 mr-2.5 group-hover:animate-bounce" />
              Connect via WhatsApp
              <ArrowRight className="w-4 h-4 ml-2 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
            </Button>
          </a>

          {/* Email - Secondary */}
          <a
            href={emailUrl}
            className="block"
          >
            <Button variant="outline" className="w-full h-11 border-amber-300 dark:border-amber-700 hover:bg-amber-50 dark:hover:bg-amber-900/20 text-amber-700 dark:text-amber-300 rounded-xl text-sm font-medium group">
              <Mail className="w-4.5 h-4.5 mr-2.5" />
              Send Email Inquiry
              <ArrowRight className="w-4 h-4 ml-2 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
            </Button>
          </a>

          {/* Phone Call */}
          <a href={phoneUrl} className="block">
            <Button variant="outline" className="w-full h-11 rounded-xl text-sm font-medium group">
              <Phone className="w-4 h-4 mr-2.5" />
              Call Directly: +91 81828 38799
            </Button>
          </a>
        </div>

        {/* Trust indicators */}
        <div className="px-5 pb-4 flex items-center justify-center gap-4 text-[10px] text-muted-foreground">
          <span className="flex items-center gap-1">
            <span className="w-1 h-1 rounded-full bg-emerald-500" />
            Quick Response
          </span>
          <span className="flex items-center gap-1">
            <span className="w-1 h-1 rounded-full bg-emerald-500" />
            RERA Verified
          </span>
          <span className="flex items-center gap-1">
            <span className="w-1 h-1 rounded-full bg-emerald-500" />
            No Spam
          </span>
        </div>
      </DialogContent>
    </Dialog>
  );
}
