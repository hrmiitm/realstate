'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Menu, X, Phone, Sun, Moon, ChevronDown, Calculator,
  Landmark, TrendingUp, Wallet, Ruler, BarChart3, HelpCircle,
  Home, Building2, MessageCircle, Receipt,
  PiggyBank, Percent,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useTheme } from 'next-themes';
import navContent from '@content/navigation.json';
import siteConfig from '@content/site.json';
import { getWhatsAppUrl } from '@/lib/content-helpers';
import { useTracer } from '@/hooks/use-tracer';

// Icon map for tools menu
const TOOL_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  Calculator, Landmark, TrendingUp, Wallet, Ruler, BarChart3, HelpCircle,
  Home, Building2, MessageCircle, Receipt, PiggyBank, Percent,
};

// Map tool labels to their tab identifiers in the tools section
const TOOL_TAB_MAP: Record<string, string> = {
  'Stamp Duty': 'stamp-duty',
  'ROI Calculator': 'roi',
  'Affordability': 'affordability',
  'Area Converter': 'area',
  'Property Tax': 'property-tax',
  'Loan Eligibility': 'loan-eligibility',
  'Rental Yield': 'rental-yield',
};

// ─── Mobile Bottom Tab Bar ────────────────────────────────────────────────────

function MobileTabBar({ activeSection }: { activeSection: string }) {
  const { trackClick } = useTracer();
  const tabs = [
    { id: 'home', label: 'Home', icon: Home, href: '#home' },
    { id: 'properties', label: 'Properties', icon: Building2, href: '#properties' },
    { id: 'real-estate-tools', label: 'Tools', icon: Calculator, href: '#real-estate-tools' },
    { id: 'contact', label: 'Contact', icon: Phone, href: '#contact' },
  ];

  const handleTabClick = (href: string) => {
    const sectionId = href.replace('#', '');
    trackClick('navigation', `Mobile tab: ${sectionId}`);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 lg:hidden">
      <div className="glass border-t border-border/40">
        <nav className="flex items-center justify-around h-14 pb-[env(safe-area-inset-bottom)]" role="tablist">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeSection === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                aria-selected={isActive}
                onClick={() => handleTabClick(tab.href)}
                className={`flex flex-col items-center justify-center gap-0.5 flex-1 h-full transition-colors ${
                  isActive
                    ? 'text-amber-600 dark:text-amber-400'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-[10px] font-medium leading-none">{tab.label}</span>
                {isActive && (
                  <span className="absolute bottom-1 w-5 h-0.5 rounded-full bg-amber-500" />
                )}
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
}

// ─── Main Navbar ──────────────────────────────────────────────────────────────

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [mounted, setMounted] = useState(false);
  const [toolsOpen, setToolsOpen] = useState(false);
  const [mobileToolsOpen, setMobileToolsOpen] = useState(true);
  const toolsRef = useRef<HTMLDivElement>(null);
  const { theme, setTheme } = useTheme();
  const { trackClick, trackCTA, trackNavigation, trackThemeChange, trackWhatsAppOpen, trackTabChange } = useTracer();

  // Hydration guard for theme toggle
  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 0);
    return () => clearTimeout(t);
  }, []);

  // Scroll handler — throttled with rAF
  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        setIsScrolled(window.scrollY > 40);
        // Active section tracking
        const ids = navContent.navLinks.map((l) => l.href.replace('#', '')).filter(Boolean);
        for (const id of [...ids].reverse()) {
          const el = document.getElementById(id);
          if (el && el.getBoundingClientRect().top <= 120) {
            setActiveSection(id);
            break;
          }
        }
        ticking = false;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close tools dropdown on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (toolsRef.current && !toolsRef.current.contains(e.target as Node)) {
        setToolsOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  // Close mobile menu on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsMobileOpen(false);
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = isMobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isMobileOpen]);

  const scrollTo = useCallback((href: string) => {
    setIsMobileOpen(false);
    setToolsOpen(false);
    const sectionId = href.replace('#', '');
    trackNavigation(activeSection, sectionId, 'nav');
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }, [activeSection, trackNavigation]);

  const scrollToTool = useCallback((tool: { label: string; href: string }) => {
    setIsMobileOpen(false);
    setToolsOpen(false);
    const tab = TOOL_TAB_MAP[tool.label];
    if (tab) {
      trackTabChange('navbar-tools', tab);
    }
    const el = document.querySelector(tool.href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      if (tool.href === '#emi-calculator') return;
      if (tab) {
        setTimeout(() => {
          window.dispatchEvent(new CustomEvent('selectToolTab', { detail: tab }));
        }, 600);
      }
    }
  }, [trackTabChange]);

  // ── Render ────────────────────────────────────────────────────────────────

  return (
    <>
      {/* Top Navbar */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'glass shadow-md shadow-black/5'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14 lg:h-16">

            {/* ── Logo ── */}
            <button
              onClick={() => scrollTo('#home')}
              className="flex items-center gap-2.5 shrink-0 focus-ring rounded-lg"
              aria-label="Go to home"
            >
              <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-gradient-to-br from-amber-500 to-emerald-600 flex items-center justify-center shadow-sm shadow-amber-500/20">
                <span className="text-white font-bold text-xs sm:text-sm">{siteConfig.initials}</span>
              </div>
              <div className="hidden sm:block">
                <p className="font-semibold text-sm leading-tight">{siteConfig.name}</p>
                <p className="text-[10px] text-muted-foreground leading-tight">{siteConfig.title}</p>
              </div>
            </button>

            {/* ── Desktop Navigation Pill ── */}
            <div className="hidden lg:flex items-center gap-0.5 bg-background/60 backdrop-blur-sm rounded-full px-1.5 py-1 border border-border/30">
              {navContent.navLinks.map((link) => {
                const sectionId = link.href.replace('#', '');
                const isActive = activeSection === sectionId;
                const isToolsMenu = link.isToolsMenu;

                // Tools dropdown trigger
                if (isToolsMenu) {
                  return (
                    <div key={link.href} ref={toolsRef} className="relative">
                      <button
                        onClick={() => setToolsOpen((v) => !v)}
                        onMouseEnter={() => setToolsOpen(true)}
                        className={`relative flex items-center gap-1.5 px-3 xl:px-4 py-1.5 text-sm font-medium rounded-full transition-colors ${
                          toolsOpen || activeSection === 'real-estate-tools'
                            ? 'text-white'
                            : 'text-foreground/70 hover:text-foreground'
                        }`}
                      >
                        {(toolsOpen || activeSection === 'real-estate-tools') && (
                          <span className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-full shadow-sm" />
                        )}
                        <span className="relative z-10 flex items-center gap-1.5">
                          <Calculator className="w-3.5 h-3.5 opacity-70" />
                          {link.label}
                        </span>
                        <ChevronDown
                          className={`relative z-10 w-3 h-3 transition-transform duration-200 ${
                            toolsOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>

                      {/* Tools Dropdown */}
                      <AnimatePresence>
                        {toolsOpen && (
                          <motion.div
                            initial={{ opacity: 0, y: 6, scale: 0.97 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 6, scale: 0.97 }}
                            transition={{ duration: 0.15 }}
                            onMouseLeave={() => setToolsOpen(false)}
                            className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[340px] glass rounded-2xl border border-border/30 shadow-xl shadow-black/10 p-3"
                          >
                            <div className="flex items-center gap-2 px-3 py-2 mb-1">
                              <Calculator className="w-4 h-4 text-amber-500" />
                              <span className="text-sm font-semibold">{navContent.toolsMenu.label}</span>
                            </div>
                            <div className="space-y-0.5 max-h-80 overflow-y-auto custom-scrollbar">
                              {navContent.toolsMenu.items.map((tool) => {
                                const Icon = TOOL_ICONS[tool.iconName] || Calculator;
                                return (
                                  <button
                                    key={tool.label}
                                    onClick={() => scrollToTool(tool)}
                                    className="flex items-center gap-3 w-full px-3 py-2 rounded-lg hover:bg-amber-50 dark:hover:bg-amber-900/20 transition-colors text-left group"
                                  >
                                    <div className="w-8 h-8 rounded-lg bg-amber-50 dark:bg-amber-900/30 flex items-center justify-center group-hover:scale-105 transition-transform shrink-0">
                                      <Icon className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                                    </div>
                                    <div className="min-w-0">
                                      <p className="text-sm font-medium group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors truncate">
                                        {tool.label}
                                      </p>
                                      <p className="text-[10px] text-muted-foreground truncate">
                                        {tool.description}
                                      </p>
                                    </div>
                                  </button>
                                );
                              })}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                }

                // Regular nav link
                return (
                  <button
                    key={link.href}
                    onClick={() => scrollTo(link.href)}
                    className={`relative px-3 xl:px-4 py-1.5 text-sm font-medium rounded-full transition-colors ${
                      isActive ? 'text-white' : 'text-foreground/70 hover:text-foreground'
                    }`}
                  >
                    {isActive && (
                      <span className="absolute inset-0 bg-gradient-to-r from-amber-500 to-amber-600 rounded-full shadow-sm" />
                    )}
                    <span className="relative z-10">{link.label}</span>
                  </button>
                );
              })}
            </div>

            {/* ── Desktop CTA ── */}
            <div className="hidden lg:flex items-center gap-2">
              {/* Theme toggle */}
              {mounted && (
                <button
                  onClick={() => { const next = theme === 'dark' ? 'light' : 'dark'; setTheme(next); trackThemeChange(next); }}
                  className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-amber-50 dark:hover:bg-amber-900/20 transition-colors focus-ring"
                  aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
                >
                  {theme === 'dark' ? (
                    <Sun className="w-4 h-4 text-amber-400" />
                  ) : (
                    <Moon className="w-4 h-4 text-foreground/60" />
                  )}
                </button>
              )}

              {/* WhatsApp link */}
              <a
                href={getWhatsAppUrl("Hi Abhijeet, I'm interested in your properties", siteConfig.whatsapp)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppOpen('Navbar desktop link')}
                className="flex items-center gap-1.5 text-sm text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300 transition-colors focus-ring rounded-full px-2 py-1"
              >
                <MessageCircle className="w-4 h-4" />
                <span className="hidden xl:inline">WhatsApp</span>
              </a>

              {/* Get Connected CTA */}
              <Button
                onClick={() => { trackCTA('navigation', 'Get Connected'); scrollTo('#contact'); }}
                className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white shadow-md shadow-amber-500/20 rounded-full px-5 h-9"
                size="sm"
              >
                Get Connected
              </Button>
            </div>

            {/* ── Mobile Right Actions ── */}
            <div className="flex lg:hidden items-center gap-1">
              {mounted && (
                <button
                  onClick={() => { const next = theme === 'dark' ? 'light' : 'dark'; setTheme(next); trackThemeChange(next); }}
                  className="p-2 rounded-lg hover:bg-amber-50 dark:hover:bg-amber-900/20 transition-colors"
                  aria-label="Toggle theme"
                >
                  {theme === 'dark' ? (
                    <Sun className="w-4 h-4 text-amber-400" />
                  ) : (
                    <Moon className="w-4 h-4" />
                  )}
                </button>
              )}
              <a
                href={getWhatsAppUrl('Hi Abhijeet!', siteConfig.whatsapp)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppOpen('Navbar mobile icon')}
                className="p-2 rounded-lg hover:bg-emerald-50 dark:hover:bg-emerald-900/20 transition-colors"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              </a>
              <button
                onClick={() => { setIsMobileOpen((v) => !v); trackClick('navigation', isMobileOpen ? 'Close menu' : 'Open menu'); }}
                className="p-2 rounded-lg hover:bg-amber-50 dark:hover:bg-amber-900/20 transition-colors"
                aria-label={isMobileOpen ? 'Close menu' : 'Open menu'}
              >
                {isMobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* ── Mobile Menu ── */}
        <AnimatePresence>
          {isMobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="lg:hidden glass border-t border-border/40 overflow-hidden"
            >
              <div className="px-4 py-4 space-y-1 max-h-[70vh] overflow-y-auto custom-scrollbar">
                {navContent.navLinks.map((link) => {
                  const sectionId = link.href.replace('#', '');
                  const isActive = activeSection === sectionId;

                  // Tools section in mobile menu
                  if (link.isToolsMenu) {
                    return (
                      <div key={link.href}>
                        <button
                          onClick={() => setMobileToolsOpen((v) => !v)}
                          className={`flex items-center justify-between w-full text-left px-4 py-3 text-sm font-medium rounded-lg transition-colors hover:bg-amber-50 dark:hover:bg-amber-900/20 ${
                            mobileToolsOpen ? 'text-amber-700 dark:text-amber-300' : ''
                          }`}
                        >
                          <span className="flex items-center gap-2">
                            <Calculator className="w-4 h-4 text-amber-500" />
                            {link.label}
                          </span>
                          <ChevronDown
                            className={`w-4 h-4 transition-transform duration-200 ${
                              mobileToolsOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </button>

                        <AnimatePresence>
                          {mobileToolsOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.15 }}
                              className="overflow-hidden"
                            >
                              <div className="ml-4 pl-3 border-l-2 border-amber-200 dark:border-amber-800 space-y-0.5 py-1">
                                {navContent.toolsMenu.items.map((tool) => {
                                  const Icon = TOOL_ICONS[tool.iconName] || Calculator;
                                  return (
                                    <button
                                      key={tool.label}
                                      onClick={() => scrollToTool(tool)}
                                      className="flex items-center gap-2.5 w-full px-3 py-2 text-sm rounded-lg hover:bg-amber-50 dark:hover:bg-amber-900/20 transition-colors text-left"
                                    >
                                      <div className="w-7 h-7 rounded-md bg-amber-50 dark:bg-amber-900/30 flex items-center justify-center shrink-0">
                                        <Icon className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                                      </div>
                                      <div className="min-w-0">
                                        <p className="font-medium text-foreground/80 truncate">{tool.label}</p>
                                        <p className="text-[10px] text-muted-foreground truncate">{tool.description}</p>
                                      </div>
                                    </button>
                                  );
                                })}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  }

                  // Regular mobile nav link
                  return (
                    <button
                      key={link.href}
                      onClick={() => scrollTo(link.href)}
                      className={`block w-full text-left px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
                        isActive
                          ? 'bg-amber-50 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300'
                          : 'hover:bg-amber-50 dark:hover:bg-amber-900/20'
                      }`}
                    >
                      {link.label}
                    </button>
                  );
                })}

                {/* Mobile CTA buttons */}
                <div className="pt-3 space-y-2">
                  <a
                    href={getWhatsAppUrl("Hi Abhijeet, I'm interested in your properties", siteConfig.whatsapp)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white rounded-full h-10" size="sm">
                      <MessageCircle className="w-4 h-4 mr-2" />
                      WhatsApp Chat
                    </Button>
                  </a>
                  <div className="flex gap-2">
                    <a href={`tel:${siteConfig.phone}`} className="flex-1">
                      <Button variant="outline" className="w-full border-amber-200 dark:border-amber-800 rounded-full h-10" size="sm">
                        <Phone className="w-4 h-4 mr-2" />
                        Call Now
                      </Button>
                    </a>
                    <a href={`mailto:${siteConfig.email}`} className="flex-1">
                      <Button variant="outline" className="w-full border-amber-200 dark:border-amber-800 rounded-full h-10" size="sm">
                        Get Connected
                      </Button>
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* ── Mobile Bottom Tab Bar ── */}
      <MobileTabBar activeSection={activeSection} />
    </>
  );
}
