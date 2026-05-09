'use client';

import { Phone, Mail, MapPin, ArrowUp, MessageCircle, Clock } from 'lucide-react';
import footerContent from '@content/footer.json';
import siteConfig from '@content/site.json';
import { getIcon } from '@/lib/icon-map';
import { getWhatsAppUrl } from '@/lib/content-helpers';
import { useTracer } from '@/hooks/use-tracer';

const quickLinks = footerContent.quickLinks;

const propertyTypes = footerContent.propertyTypes.map((t) => ({
  ...t,
  icon: getIcon(t.iconName),
}));

export default function Footer() {
  const { trackClick, trackWhatsAppOpen, trackEmailOpen, trackBackToTop } = useTracer();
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
    <footer className="relative bg-card border-t border-border/50 mt-auto">
      {/* Amber accent bar */}
      <div className="h-1 bg-gradient-to-r from-amber-500 via-emerald-500 to-amber-500" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main footer grid — 4 columns */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 py-12 sm:py-16">
          {/* Brand — takes more visual weight */}
          <div className="col-span-2 sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-amber-500 to-emerald-600 flex items-center justify-center">
                <span className="text-white font-bold text-sm">{siteConfig.initials}</span>
              </div>
              <div>
                <p className="font-bold text-base">{siteConfig.name}</p>
                <p className="text-xs text-muted-foreground">{siteConfig.title}</p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed mb-5 max-w-xs">
              {siteConfig.description}
            </p>

            {/* Social icons */}
            <div className="flex items-center gap-2">
              <a
                href={`tel:${siteConfig.phone}`}
                onClick={() => trackClick('footer', 'Phone call')}
                className="w-9 h-9 rounded-lg bg-background border border-border/50 flex items-center justify-center hover:border-amber-400 dark:hover:border-amber-600 hover:shadow-sm transition-all group"
                aria-label="Call"
              >
                <Phone className="w-4 h-4 text-amber-600 dark:text-amber-400 group-hover:scale-110 transition-transform" />
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                onClick={() => trackEmailOpen('Footer email link')}
                className="w-9 h-9 rounded-lg bg-background border border-border/50 flex items-center justify-center hover:border-amber-400 dark:hover:border-amber-600 hover:shadow-sm transition-all group"
                aria-label="Email"
              >
                <Mail className="w-4 h-4 text-amber-600 dark:text-amber-400 group-hover:scale-110 transition-transform" />
              </a>
              <a
                href={getWhatsAppUrl('Hi Abhijeet!', siteConfig.whatsapp)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppOpen('Footer WhatsApp link')}
                className="w-9 h-9 rounded-lg bg-background border border-border/50 flex items-center justify-center hover:border-emerald-400 dark:hover:border-emerald-600 hover:shadow-sm transition-all group"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-4 h-4 text-emerald-600 dark:text-emerald-400 group-hover:scale-110 transition-transform" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-sm mb-4 flex items-center gap-2">
              <div className="w-1 h-4 rounded-full bg-amber-500" />
              Quick Links
            </h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => { trackClick('footer', `Quick link: ${link.label}`); scrollToSection(link.href); }}
                    className="text-sm text-muted-foreground hover:text-amber-600 dark:hover:text-amber-400 transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Property Types */}
          <div>
            <h4 className="font-semibold text-sm mb-4 flex items-center gap-2">
              <div className="w-1 h-4 rounded-full bg-emerald-500" />
              Property Types
            </h4>
            <ul className="space-y-2">
              {propertyTypes.map((type) => {
                const Icon = type.icon;
                return (
                  <li key={type.label}>
                    <button
                      onClick={() => { trackClick('footer', `Property type: ${type.label}`); scrollToSection(type.href); }}
                      className="text-sm text-muted-foreground hover:text-amber-600 dark:hover:text-amber-400 transition-colors inline-flex items-center gap-1.5"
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
            <h4 className="font-semibold text-sm mb-4 flex items-center gap-2">
              <div className="w-1 h-4 rounded-full bg-gradient-to-b from-amber-500 to-emerald-500" />
              Contact
            </h4>
            <ul className="space-y-3">
              {footerContent.contactInfo.map((info) => {
                const Icon = getIcon(info.iconName);
                const isLink = !!info.href;
                const content = (
                  <>
                    <div className="w-8 h-8 rounded-lg bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center shrink-0 group-hover:bg-amber-200 dark:group-hover:bg-amber-900/50 transition-colors">
                      <Icon className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                    </div>
                    <div>
                      <p className="text-[10px] text-muted-foreground">{info.label}</p>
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
        <div className="h-px bg-border/50" />

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 py-6">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} {footerContent.copyright}
          </p>
          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            <button
              onClick={() => scrollToSection('#home')}
              className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors"
            >
              Privacy Policy
            </button>
            <span className="text-border">|</span>
            <button
              onClick={() => scrollToSection('#home')}
              className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors"
            >
              Terms of Service
            </button>
          </div>
          <button
            onClick={() => { trackBackToTop(Math.round(window.scrollY)); scrollToTop(); }}
            className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-amber-600 dark:hover:text-amber-400 hover:bg-amber-50 dark:hover:bg-amber-900/20 px-3 py-1.5 rounded-full transition-all"
          >
            Back to Top
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
