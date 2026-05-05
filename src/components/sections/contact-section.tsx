'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Phone, Mail, MapPin, Clock, CheckCircle2, Loader2, MessageCircle, Shield, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import contactContent from '@content/contact.json';
import siteConfig from '@content/site.json';
import { getWhatsAppUrl, getEmailUrl } from '@/lib/content-helpers';

export default function ContactSection() {
  const { toast } = useToast();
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

    // Build message for WhatsApp/email
    const message = `New Inquiry from ${form.name}
Email: ${form.email}
Phone: ${form.phone}
${form.propertyInterest ? `Interested In: ${form.propertyInterest}` : ''}
Message: ${form.message}`;

    // Open WhatsApp with the form data
    const whatsappUrl = getWhatsAppUrl(message, siteConfig.whatsapp);
    
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      
      // Open WhatsApp in new tab
      window.open(whatsappUrl, '_blank');
      
      toast({
        title: 'Redirecting to WhatsApp!',
        description: 'Your message has been prepared. Send it on WhatsApp to reach Abhijeet directly.',
      });

      setTimeout(() => {
        setForm({ name: '', email: '', phone: '', message: '', propertyInterest: '' });
        setSubmitted(false);
      }, 3000);
    }, 500);
  };

  return (
    <section id="contact" className="py-20 sm:py-28 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-emerald-50/30 to-transparent dark:via-emerald-950/10" />
      <div className="absolute top-0 left-0 right-0 section-divider" />
      <div className="absolute top-20 left-1/4 w-64 h-64 bg-emerald-200/15 rounded-full blur-3xl animate-blob" />
      <div className="absolute bottom-10 right-1/4 w-80 h-80 bg-amber-200/10 rounded-full blur-3xl animate-blob animation-delay-4000" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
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
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-10">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-2 space-y-6"
          >
            <div>
              <h3 className="text-2xl font-bold mb-2">{contactContent.info.name}</h3>
              <p className="text-muted-foreground">{contactContent.info.title}</p>
            </div>

            <div className="space-y-3">
              <motion.a
                href={`tel:${contactContent.info.phone}`}
                whileHover={{ x: 4 }}
                className="flex items-center gap-4 p-4 rounded-xl bg-card border border-border/50 hover:border-amber-300 dark:hover:border-amber-700 transition-all group shadow-sm hover:shadow-md"
              >
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-amber-50 to-amber-100 dark:from-amber-900/30 dark:to-amber-800/30 flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm">
                  <Phone className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Phone</p>
                  <p className="font-medium">{contactContent.info.phoneDisplay}</p>
                </div>
              </motion.a>

              <motion.a
                href={`mailto:${contactContent.info.email}`}
                whileHover={{ x: 4 }}
                className="flex items-center gap-4 p-4 rounded-xl bg-card border border-border/50 hover:border-amber-300 dark:hover:border-amber-700 transition-all group shadow-sm hover:shadow-md"
              >
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-amber-50 to-amber-100 dark:from-amber-900/30 dark:to-amber-800/30 flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm">
                  <Mail className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Email</p>
                  <p className="font-medium">{contactContent.info.email}</p>
                </div>
              </motion.a>

              <motion.div
                whileHover={{ x: 4 }}
                className="flex items-center gap-4 p-4 rounded-xl bg-card border border-border/50 shadow-sm"
              >
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-amber-50 to-amber-100 dark:from-amber-900/30 dark:to-amber-800/30 flex items-center justify-center shadow-sm">
                  <MapPin className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Location</p>
                  <p className="font-medium">{contactContent.info.location}</p>
                </div>
              </motion.div>

              <motion.div
                whileHover={{ x: 4 }}
                className="flex items-center gap-4 p-4 rounded-xl bg-card border border-border/50 shadow-sm"
              >
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-emerald-50 to-emerald-100 dark:from-emerald-900/30 dark:to-emerald-800/30 flex items-center justify-center shadow-sm">
                  <Clock className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Availability</p>
                  <p className="font-medium">{contactContent.info.availability}</p>
                </div>
              </motion.div>
            </div>

            {/* Social proof card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="p-5 rounded-2xl bg-gradient-to-br from-amber-50 to-emerald-50 dark:from-amber-900/20 dark:to-emerald-900/20 border border-amber-200/50 dark:border-amber-800/30"
            >
              <div className="flex items-center gap-3 mb-3">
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
              <p className="text-xs font-medium mt-2 text-amber-700 dark:text-amber-300">— {contactContent.socialProof.author}</p>
            </motion.div>

            {/* Quick WhatsApp CTA */}
            <motion.a
              href={getWhatsAppUrl("Hi Abhijeet, I'm interested in your properties", siteConfig.whatsapp)}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center justify-center gap-2 p-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-medium shadow-lg shadow-emerald-500/20 transition-colors"
            >
              <MessageCircle className="w-5 h-5" />
              Quick Chat on WhatsApp
            </motion.a>

            {/* Quick Email CTA */}
            <motion.a
              href={getEmailUrl('Property Inquiry', "Hi Abhijeet,\n\nI'm interested in your properties. Could you please share more details?\n\nThank you", siteConfig.email)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center justify-center gap-2 p-4 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-medium shadow-lg shadow-amber-500/20 transition-colors"
            >
              <Mail className="w-5 h-5" />
              Send Email Inquiry
            </motion.a>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-3"
          >
            <form
              onSubmit={handleSubmit}
              className="p-4 sm:p-6 md:p-8 rounded-2xl bg-card border border-border/50 shadow-xl shadow-amber-500/5 relative overflow-hidden"
            >
              {/* Form top gradient accent */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-500 via-emerald-500 to-amber-500" />

              <h3 className="text-xl font-semibold mb-2">Send a Message</h3>
              <p className="text-sm text-muted-foreground mb-6">Fill in the details and I&apos;ll get back to you within 24 hours.</p>

              <div className="grid sm:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="text-sm font-medium mb-1.5 block">Full Name *</label>
                  <Input
                    required
                    placeholder="Your name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="h-11 focus:ring-2 focus:ring-amber-500/20 transition-shadow"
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
                    className="h-11 focus:ring-2 focus:ring-amber-500/20 transition-shadow"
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
                    className="h-11 focus:ring-2 focus:ring-amber-500/20 transition-shadow"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-1.5 block">Interested In</label>
                  <Input
                    placeholder="e.g., 3BHK Apartment, Plot"
                    value={form.propertyInterest}
                    onChange={(e) => setForm({ ...form, propertyInterest: e.target.value })}
                    className="h-11 focus:ring-2 focus:ring-amber-500/20 transition-shadow"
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
                  rows={4}
                  className="resize-none focus:ring-2 focus:ring-amber-500/20 transition-shadow"
                />
              </div>

              <Button
                type="submit"
                disabled={loading || submitted}
                className="w-full h-12 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white shadow-lg shadow-amber-500/25 rounded-xl magnetic-hover"
              >
                {submitted ? (
                  <>
                    <CheckCircle2 className="w-5 h-5 mr-2" />
                    Redirecting to WhatsApp!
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

              {/* Trust indicators below form */}
              <div className="mt-5 flex flex-wrap items-center justify-center gap-4 text-xs text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Shield className="w-3 h-3 text-emerald-500" />
                  Your info is secure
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
          </motion.div>
        </div>
      </div>
    </section>
  );
}
