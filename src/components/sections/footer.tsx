'use client';

import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, ArrowUp, Heart, ExternalLink, MessageCircle } from 'lucide-react';

const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Properties', href: '#properties' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
];

const propertyTypes = [
  { label: 'Residential Plots', icon: '📍' },
  { label: 'Premium Flats', icon: '🏢' },
  { label: 'Luxury Villas', icon: '🏡' },
  { label: 'Apartments', icon: '🏠' },
  { label: 'Commercial Spaces', icon: '🏬' },
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="relative bg-gradient-to-b from-amber-50/80 to-amber-100/50 dark:from-amber-950/20 dark:to-background border-t border-amber-200/50 dark:border-amber-900/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-14">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-5">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-amber-500 to-emerald-600 flex items-center justify-center shadow-lg shadow-amber-500/20">
                <span className="text-white font-bold text-lg">AM</span>
              </div>
              <div>
                <p className="font-bold text-base">Abhijeet Maurya</p>
                <p className="text-xs text-muted-foreground">Real Estate Consultant</p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed mb-5">
              Your trusted partner for finding the perfect property. With ₹10Cr+ in successful transactions, I deliver results with integrity and transparency.
            </p>
            <div className="flex items-center gap-2.5">
              <a href="tel:+919999999999" className="w-10 h-10 rounded-xl bg-white dark:bg-card border border-amber-200 dark:border-amber-800/50 flex items-center justify-center hover:border-amber-400 dark:hover:border-amber-600 hover:shadow-md transition-all group">
                <Phone className="w-4 h-4 text-amber-600 dark:text-amber-400 group-hover:scale-110 transition-transform" />
              </a>
              <a href="mailto:abhijeet@realestate.com" className="w-10 h-10 rounded-xl bg-white dark:bg-card border border-amber-200 dark:border-amber-800/50 flex items-center justify-center hover:border-amber-400 dark:hover:border-amber-600 hover:shadow-md transition-all group">
                <Mail className="w-4 h-4 text-amber-600 dark:text-amber-400 group-hover:scale-110 transition-transform" />
              </a>
              <a href="https://wa.me/919999999999" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-xl bg-white dark:bg-card border border-amber-200 dark:border-amber-800/50 flex items-center justify-center hover:border-emerald-400 dark:hover:border-emerald-600 hover:shadow-md transition-all group">
                <MessageCircle className="w-4 h-4 text-emerald-600 dark:text-emerald-400 group-hover:scale-110 transition-transform" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-base mb-5 flex items-center gap-2">
              <div className="w-1 h-5 rounded-full bg-gradient-to-b from-amber-500 to-amber-600" />
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-sm text-muted-foreground hover:text-amber-600 dark:hover:text-amber-400 transition-colors hover:translate-x-1 inline-flex items-center gap-1.5"
                  >
                    <span className="w-1 h-1 rounded-full bg-amber-400" />
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Property Types */}
          <div>
            <h4 className="font-bold text-base mb-5 flex items-center gap-2">
              <div className="w-1 h-5 rounded-full bg-gradient-to-b from-emerald-500 to-emerald-600" />
              Property Types
            </h4>
            <ul className="space-y-2.5">
              {propertyTypes.map((type) => (
                <li key={type.label}>
                  <button
                    onClick={() => scrollToSection('#properties')}
                    className="text-sm text-muted-foreground hover:text-amber-600 dark:hover:text-amber-400 transition-colors hover:translate-x-1 inline-flex items-center gap-1.5"
                  >
                    <span className="text-xs">{type.icon}</span>
                    {type.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-bold text-base mb-5 flex items-center gap-2">
              <div className="w-1 h-5 rounded-full bg-gradient-to-b from-amber-500 to-emerald-600" />
              Contact Info
            </h4>
            <ul className="space-y-3.5">
              <li>
                <a href="tel:+919999999999" className="flex items-start gap-2.5 group">
                  <div className="w-8 h-8 rounded-lg bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center shrink-0 group-hover:bg-amber-200 dark:group-hover:bg-amber-900/50 transition-colors">
                    <Phone className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Phone</p>
                    <p className="text-sm font-medium group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">+91 99999 99999</p>
                  </div>
                </a>
              </li>
              <li>
                <a href="mailto:abhijeet@realestate.com" className="flex items-start gap-2.5 group">
                  <div className="w-8 h-8 rounded-lg bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center shrink-0 group-hover:bg-amber-200 dark:group-hover:bg-amber-900/50 transition-colors">
                    <Mail className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Email</p>
                    <p className="text-sm font-medium group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">abhijeet@realestate.com</p>
                  </div>
                </a>
              </li>
              <li>
                <div className="flex items-start gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center shrink-0">
                    <MapPin className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Location</p>
                    <p className="text-sm font-medium">Gurgaon, Haryana, India</p>
                  </div>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-amber-300/50 dark:via-amber-700/30 to-transparent mb-8" />

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-1 text-sm text-muted-foreground">
            <span>© {new Date().getFullYear()} Abhijeet Maurya.</span>
            <span className="hidden sm:inline">Made with</span>
            <Heart className="w-3.5 h-3.5 text-red-400 fill-red-400 hidden sm:inline" />
            <span className="hidden sm:inline">in Gurgaon</span>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={() => scrollToSection('#home')}
              className="text-xs text-muted-foreground hover:text-amber-600 dark:hover:text-amber-400 transition-colors"
            >
              Privacy Policy
            </button>
            <span className="text-border">|</span>
            <button
              onClick={() => scrollToSection('#home')}
              className="text-xs text-muted-foreground hover:text-amber-600 dark:hover:text-amber-400 transition-colors"
            >
              Terms of Service
            </button>
          </div>
          <motion.button
            onClick={scrollToTop}
            whileHover={{ y: -2 }}
            className="flex items-center gap-2 px-4 py-2 rounded-full text-sm text-muted-foreground hover:text-amber-600 dark:hover:text-amber-400 hover:bg-amber-100 dark:hover:bg-amber-900/30 transition-all"
          >
            Back to Top
            <ArrowUp className="w-4 h-4" />
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
