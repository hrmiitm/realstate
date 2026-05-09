'use client';

import { useState } from 'react';
import {
  Send,
  Phone,
  Mail,
  MapPin,
  Clock,
  CheckCircle2,
  Loader2,
  MessageCircle,
  Shield,
  Star,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import contactContent from '@content/contact.json';
import siteConfig from '@content/site.json';
import { getWhatsAppUrl, getEmailUrl } from '@/lib/content-helpers';
import { useTracer } from '@/hooks/use-tracer';

export default function ContactSection() {
  const { toast } = useToast();
  const { trackFormStart, trackFormSubmit, trackFormFocus, trackWhatsAppOpen, trackEmailOpen } = useTracer();
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
    propertyInterest: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    trackFormSubmit('contact', { name: form.name, email: form.email, phone: form.phone, propertyInterest: form.propertyInterest });

    const message = `New Inquiry from ${form.name}
Email: ${form.email}
Phone: ${form.phone}
${form.propertyInterest ? `Interested In: ${form.propertyInterest}` : ''}
Message: ${form.message}`;

    const whatsappUrl = getWhatsAppUrl(message, siteConfig.whatsapp);

    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);

      window.open(whatsappUrl, '_blank');

      toast({
        title: 'Opening WhatsApp!',
        description: 'Your message has been prepared. Send it on WhatsApp to reach Abhijeet directly.',
      });

      setTimeout(() => {
        setForm({ name: '', email: '', phone: '', message: '', propertyInterest: '' });
        setSubmitted(false);
      }, 3000);
    }, 500);
  };

  const contactCards = [
    {
      icon: Phone,
      label: 'Phone',
      value: contactContent.info.phoneDisplay,
      href: `tel:${contactContent.info.phone}`,
      color: 'text-amber-600 dark:text-amber-400',
      bg: 'bg-amber-50 dark:bg-amber-900/30',
    },
    {
      icon: Mail,
      label: 'Email',
      value: contactContent.info.email,
      href: `mailto:${contactContent.info.email}`,
      color: 'text-amber-600 dark:text-amber-400',
      bg: 'bg-amber-50 dark:bg-amber-900/30',
    },
    {
      icon: MapPin,
      label: 'Location',
      value: contactContent.info.location,
      href: undefined,
      color: 'text-amber-600 dark:text-amber-400',
      bg: 'bg-amber-50 dark:bg-amber-900/30',
    },
    {
      icon: Clock,
      label: 'Availability',
      value: contactContent.info.availability,
      href: undefined,
      color: 'text-emerald-600 dark:text-emerald-400',
      bg: 'bg-emerald-50 dark:bg-emerald-900/30',
    },
  ];

  return (
    <section id="contact" className="py-16 sm:py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-emerald-50/30 to-transparent dark:via-emerald-950/10" />
      <div className="absolute top-0 left-0 right-0 section-divider" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 reveal">
          <span className="inline-block px-4 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 text-sm font-medium mb-4">
            {contactContent.sectionTitle}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
            {contactContent.heading.prefix}{' '}
            <span className="gradient-text">{contactContent.heading.highlight}</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            {contactContent.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-10">
          {/* Contact Info */}
          <div className="lg:col-span-2 space-y-5 reveal">
            <div>
              <h3 className="text-2xl font-bold mb-1">{contactContent.info.name}</h3>
              <p className="text-muted-foreground">{contactContent.info.title}</p>
            </div>

            {/* Contact Cards */}
            <div className="space-y-3">
              {contactCards.map((card) => {
                const Wrapper = card.href ? 'a' : 'div';
                return (
                  <Wrapper
                    key={card.label}
                    {...(card.href ? { href: card.href } : {})}
                    className="flex items-center gap-4 p-4 rounded-xl bg-card border border-border/50 hover:border-amber-300 dark:hover:border-amber-700 transition-all group shadow-sm hover:shadow-md block"
                  >
                    <div className={`w-11 h-11 rounded-xl ${card.bg} flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm shrink-0`}>
                      <card.icon className={`w-5 h-5 ${card.color}`} />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">{card.label}</p>
                      <p className="font-medium text-sm">{card.value}</p>
                    </div>
                  </Wrapper>
                );
              })}
            </div>

            {/* Trust & RERA Badge */}
            <div className="p-4 rounded-xl bg-gradient-to-br from-emerald-50 to-amber-50 dark:from-emerald-900/20 dark:to-amber-900/20 border border-emerald-200/50 dark:border-emerald-800/30">
              <div className="flex items-center gap-3 mb-3">
                <Shield className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                <span className="text-sm font-semibold">RERA Certified Consultant</span>
              </div>
              <div className="flex items-center gap-4 text-xs text-muted-foreground">
                <span className="flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                  Verified Properties
                </span>
                <span className="flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                  Transparent Deals
                </span>
              </div>
            </div>

            {/* Social Proof */}
            <div className="p-4 rounded-xl bg-card border border-border/50">
              <div className="flex items-center gap-3 mb-2">
                <div className="flex -space-x-1.5">
                  {['R', 'P', 'M', 'A'].map((letter, i) => (
                    <div key={i} className="w-7 h-7 rounded-full bg-gradient-to-br from-amber-400 to-emerald-500 flex items-center justify-center text-white text-[10px] font-bold border-2 border-background">
                      {letter}
                    </div>
                  ))}
                </div>
                <div className="flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-3 h-3 text-amber-400 fill-amber-400" />
                  ))}
                </div>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                &ldquo;{contactContent.socialProof.quote}&rdquo;
              </p>
              <p className="text-xs font-medium mt-2 text-amber-700 dark:text-amber-300">
                &mdash; {contactContent.socialProof.author}
              </p>
            </div>

            {/* Quick CTA Buttons */}
            <div className="grid grid-cols-2 gap-3">
              <a
                href={getWhatsAppUrl("Hi Abhijeet, I'm interested in your properties", siteConfig.whatsapp)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppOpen('Contact section CTA')}
                className="flex items-center justify-center gap-2 p-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-medium shadow-lg shadow-emerald-500/20 transition-colors text-sm"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp
              </a>
              <a
                href={getEmailUrl('Property Inquiry', "Hi Abhijeet,\n\nI'm interested in your properties. Could you please share more details?\n\nThank you", siteConfig.email)}
                onClick={() => trackEmailOpen('Contact section CTA')}
                className="flex items-center justify-center gap-2 p-3.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-medium shadow-lg shadow-amber-500/20 transition-colors text-sm"
              >
                <Mail className="w-4 h-4" />
                Email
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-3 reveal">
            <form
              onSubmit={handleSubmit}
              className="p-4 sm:p-6 md:p-8 rounded-2xl bg-card border border-border/50 shadow-xl shadow-amber-500/5 relative overflow-hidden"
            >
              {/* Form top gradient accent */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-500 via-emerald-500 to-amber-500" />

              <h3 className="text-xl font-semibold mb-1">Send a Message</h3>
              <p className="text-sm text-muted-foreground mb-6">
                Fill in the details and your message will open in WhatsApp for a quick response.
              </p>

              <div className="grid sm:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="text-sm font-medium mb-1.5 block">Full Name *</label>
                  <Input
                    required
                    placeholder="Your name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    onFocus={() => trackFormFocus('contact', 'name')}
                    className="h-11"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-1.5 block">Email *</label>
                  <Input
                    required
                    type="email"
                    placeholder="your@email.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    onFocus={() => trackFormFocus('contact', 'email')}
                    className="h-11"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="text-sm font-medium mb-1.5 block">Phone *</label>
                  <Input
                    required
                    type="tel"
                    placeholder="+91 81828 38799"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    onFocus={() => trackFormFocus('contact', 'phone')}
                    className="h-11"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-1.5 block">Interested In</label>
                  <Input
                    placeholder="e.g., 3BHK Apartment, Plot"
                    value={form.propertyInterest}
                    onChange={(e) => setForm({ ...form, propertyInterest: e.target.value })}
                    onFocus={() => trackFormFocus('contact', 'propertyInterest')}
                    className="h-11"
                  />
                </div>
              </div>

              <div className="mb-6">
                <label className="text-sm font-medium mb-1.5 block">Message *</label>
                <Textarea
                  required
                  placeholder="Tell me about your property requirements..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  onFocus={() => trackFormFocus('contact', 'message')}
                  rows={4}
                  className="resize-none"
                />
              </div>

              <Button
                type="submit"
                disabled={loading || submitted}
                className="w-full h-12 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white shadow-lg shadow-emerald-500/25 rounded-xl"
              >
                {submitted ? (
                  <>
                    <CheckCircle2 className="w-5 h-5 mr-2" />
                    Opening WhatsApp!
                  </>
                ) : loading ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Preparing...
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5 mr-2" />
                    Send via WhatsApp
                  </>
                )}
              </Button>

              {/* Trust indicators */}
              <div className="mt-5 flex flex-wrap items-center justify-center gap-4 text-xs text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Shield className="w-3 h-3 text-emerald-500" />
                  RERA Verified
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3 text-amber-500" />
                  Response within 24hrs
                </span>
                <span className="flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                  No spam guaranteed
                </span>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
