'use client';

import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, ArrowUp, Heart, ExternalLink, MessageCircle, Clock } from 'lucide-react';
import footerContent from '@content/footer.json';
import siteConfig from '@content/site.json';
import { getIcon } from '@/lib/icon-map';
import { getWhatsAppUrl, getEmailUrl } from '@/lib/content-helpers';

const quickLinks = footerContent.quickLinks;

const propertyTypes = footerContent.propertyTypes.map((t) => ({
  ...t,
  icon: getIcon(t.iconName),
}));

const stats = footerContent.stats;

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
    <footer className="relative bg-gradient-to-b from-card to-muted/30 border-t border-border/50 mt-auto">
      {/* Top accent bar */}
      <div className="h-1 bg-gradient-to-r from-amber-500 via-emerald-500 to-amber-500" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* CTA Banner */}
        <div className="py-6 sm:py-10 border-b border-border/30">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 sm:gap-6">
            <div className="text-center md:text-left">
              <h3 className="text-lg sm:text-xl md:text-2xl font-bold">
                {footerContent.ctaBanner.headline.split(' ').map((word, i) => 
                  word === 'Dream' || word === 'Property?' ? <span key={i} className="gradient-text"> {word}</span> : (i > 0 ? ' ' : '') + word
                )}
              </h3>
              <p className="text-muted-foreground text-xs sm:text-sm mt-1">
                {footerContent.ctaBanner.subtitle}
              </p>
            </div>
            <div className="flex gap-3">
              <a href={getWhatsAppUrl("Hi Abhijeet!", siteConfig.whatsapp)} target="_blank" rel="noopener noreferrer">
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex items-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium shadow-lg shadow-emerald-500/20 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  {footerContent.ctaBanner.whatsappText}
                </motion.button>
              </a>
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => scrollToSection('#contact')}
                className="flex items-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white text-sm font-medium shadow-lg shadow-amber-500/20 transition-colors"
              >
                <Phone className="w-4 h-4" />
                {footerContent.ctaBanner.connectText}
              </motion.button>
            </div>
          </div>
        </div>

        {/* Main footer grid */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-5 gap-6 sm:gap-8 lg:gap-10 py-8 sm:py-12">
          {/* Brand - spans 2 cols */}
          <div className="col-span-2 sm:col-span-2 lg:col-span-2">
            <div className="flex items-center gap-2.5 mb-5">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 to-emerald-600 flex items-center justify-center shadow-lg shadow-amber-500/20">
                <span className="text-white font-bold text-lg">{siteConfig.initials}</span>
              </div>
              <div>
                <p className="font-bold text-lg">{siteConfig.name}</p>
                <p className="text-xs text-muted-foreground">{siteConfig.title}</p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed mb-6 max-w-sm">
              {siteConfig.description}
            </p>
            
            {/* Mini stats */}
            <div className="grid grid-cols-4 gap-2 mb-6">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center p-1.5 sm:p-2 rounded-lg bg-background border border-border/30">
                  <p className="font-bold text-sm gradient-text">{stat.value}</p>
                  <p className="text-[10px] text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>

            {/* Social icons */}
            <div className="flex items-center gap-2.5">
              <a href={`tel:${siteConfig.phone}`} className="w-10 h-10 rounded-xl bg-background border border-border/50 flex items-center justify-center hover:border-amber-400 dark:hover:border-amber-600 hover:shadow-md transition-all group">
                <Phone className="w-4 h-4 text-amber-600 dark:text-amber-400 group-hover:scale-110 transition-transform" />
              </a>
              <a href={`mailto:${siteConfig.email}`} className="w-10 h-10 rounded-xl bg-background border border-border/50 flex items-center justify-center hover:border-amber-400 dark:hover:border-amber-600 hover:shadow-md transition-all group">
                <Mail className="w-4 h-4 text-amber-600 dark:text-amber-400 group-hover:scale-110 transition-transform" />
              </a>
              <a href={getWhatsAppUrl("Hi Abhijeet!", siteConfig.whatsapp)} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-xl bg-background border border-border/50 flex items-center justify-center hover:border-emerald-400 dark:hover:border-emerald-600 hover:shadow-md transition-all group">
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
                    className="text-sm text-muted-foreground hover:text-amber-600 dark:hover:text-amber-400 transition-all hover:translate-x-1 inline-flex items-center gap-1.5"
                  >
                    <span className="w-1 h-1 rounded-full bg-amber-400/60" />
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
              {propertyTypes.map((type) => {
                const Icon = type.icon;
                return (
                  <li key={type.label}>
                    <button
                      onClick={() => scrollToSection(type.href)}
                      className="text-sm text-muted-foreground hover:text-amber-600 dark:hover:text-amber-400 transition-all hover:translate-x-1 inline-flex items-center gap-2"
                    >
                      <Icon className="w-3.5 h-3.5 text-amber-500/60" />
                      {type.label}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-bold text-base mb-5 flex items-center gap-2">
              <div className="w-1 h-5 rounded-full bg-gradient-to-b from-amber-500 to-emerald-600" />
              Contact Info
            </h4>
            <ul className="space-y-3.5">
              {footerContent.contactInfo.map((info) => {
                const Icon = getIcon(info.iconName);
                const isLink = !!info.href;
                const content = (
                  <>
                    <div className="w-8 h-8 rounded-lg bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center shrink-0 group-hover:bg-amber-200 dark:group-hover:bg-amber-900/50 transition-colors">
                      <Icon className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">{info.label}</p>
                      <p className="text-sm font-medium group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">{info.value}</p>
                    </div>
                  </>
                );
                return (
                  <li key={info.type}>
                    {isLink ? (
                      <a href={info.href!} className="flex items-start gap-2.5 group">
                        {content}
                      </a>
                    ) : (
                      <div className="flex items-start gap-2.5">
                        {content}
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-amber-300/50 dark:via-amber-700/30 to-transparent" />

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 py-6">
          <div className="flex items-center gap-1 text-sm text-muted-foreground">
            <span>© {new Date().getFullYear()} {footerContent.copyright}</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-xs text-muted-foreground flex items-center gap-1">
              Made with <Heart className="w-3 h-3 text-red-400 fill-red-400" /> in Gurgaon
            </span>
            <span className="text-border">|</span>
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
              Terms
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
