'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Menu, X, Phone, Mail, Sun, Moon, ChevronDown, Calculator,
  Landmark, TrendingUp, Wallet, Ruler, BarChart3, HelpCircle,
  Home, MapPin, Building2, Sparkles, MessageCircle, Receipt,
  PiggyBank, Percent
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useTheme } from 'next-themes';
import navContent from '@content/navigation.json';
import siteConfig from '@content/site.json';
import { getWhatsAppUrl } from '@/lib/content-helpers';

// Icon map for tools menu
const TOOL_ICONS: Record<string, React.ComponentType<any>> = {
  Calculator, Landmark, TrendingUp, Wallet, Ruler, BarChart3, HelpCircle,
  Home, MapPin, Building2, Sparkles, MessageCircle, Receipt, PiggyBank, Percent,
};

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [mounted, setMounted] = useState(false);
  const [toolsOpen, setToolsOpen] = useState(false);
  // Mobile tools OPEN by default for discoverability
  const [mobileToolsOpen, setMobileToolsOpen] = useState(true);
  const toolsRef = useRef<HTMLDivElement>(null);
  const { theme, setTheme } = useTheme();

  // Track mount state for theme toggle hydration
  useEffect(() => {
    const timeout = setTimeout(() => setMounted(true), 0);
    return () => clearTimeout(timeout);
  }, []);

  // Scroll handler - throttled with rAF
  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          setIsScrolled(window.scrollY > 50);

          const sections = navContent.navLinks
            .map(l => l.href.replace('#', ''))
            .filter(id => id !== '');
          for (const section of [...sections].reverse()) {
            const element = document.getElementById(section);
            if (element) {
              const rect = element.getBoundingClientRect();
              if (rect.top <= 150) {
                setActiveSection(section);
                break;
              }
            }
          }
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close tools dropdown on click outside
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (toolsRef.current && !toolsRef.current.contains(e.target as Node)) {
        setToolsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const scrollToSection = (href: string) => {
    setIsMobileOpen(false);
    setToolsOpen(false);
    setMobileToolsOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Check which tab the tools section should open
  const scrollToTool = (href: string, toolTab?: string) => {
    setIsMobileOpen(false);
    setToolsOpen(false);
    setMobileToolsOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      // If pointing to tools section with a specific tab, dispatch a custom event
      if (toolTab && href === '#real-estate-tools') {
        setTimeout(() => {
          window.dispatchEvent(new CustomEvent('selectToolTab', { detail: toolTab }));
        }, 600);
      }
    }
  };

  // Scroll to EMI calculator section directly
  const scrollToEMI = () => {
    setIsMobileOpen(false);
    setToolsOpen(false);
    setMobileToolsOpen(false);
    const element = document.querySelector('#emi-calculator');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Get the tab name from tool label
  const getToolTab = (label: string): string => {
    const map: Record<string, string> = {
      'Stamp Duty': 'stamp-duty',
      'ROI Calculator': 'roi',
      'Affordability': 'affordability',
      'Area Converter': 'area',
      'Property Tax': 'property-tax',
      'Loan Eligibility': 'loan-eligibility',
      'Rental Yield': 'rental-yield',
    };
    return map[label] || '';
  };

  // Handle tool click - different logic for EMI vs tools section tabs
  const handleToolClick = (tool: { label: string; href: string }) => {
    if (tool.href === '#emi-calculator') {
      scrollToEMI();
    } else {
      const toolTab = getToolTab(tool.label);
      scrollToTool(tool.href, toolTab || undefined);
    }
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'glass shadow-lg shadow-black/5'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 sm:h-16 lg:h-20">
          {/* Logo */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            onClick={() => scrollToSection('#home')}
            className="flex items-center gap-2 shrink-0"
          >
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-amber-500 to-emerald-600 flex items-center justify-center shadow-md shadow-amber-500/20">
              <span className="text-white font-bold text-xs sm:text-base">AM</span>
            </div>
            <div className="hidden sm:block">
              <p className="font-semibold text-sm leading-tight">{siteConfig.name}</p>
              <p className="text-[10px] sm:text-xs text-muted-foreground">{siteConfig.title}</p>
            </div>
          </motion.button>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-0.5 bg-background/50 backdrop-blur-sm rounded-full px-1.5 py-1 border border-border/30">
            {navContent.navLinks.map((link) => {
              const sectionId = link.href.replace('#', '');
              const isActive = activeSection === sectionId;
              const isToolsMenu = link.isToolsMenu;

              if (isToolsMenu) {
                return (
                  <div key={link.href} ref={toolsRef} className="relative">
                    <button
                      onClick={() => setToolsOpen(!toolsOpen)}
                      onMouseEnter={() => setToolsOpen(true)}
                      className={`relative flex items-center gap-1 px-3 xl:px-4 py-1.5 text-sm font-medium transition-colors rounded-full ${
                        toolsOpen
                          ? 'text-white'
                          : 'text-foreground/70 hover:text-foreground'
                      }`}
                    >
                      {(toolsOpen) && (
                        <motion.div
                          layoutId="activeNav"
                          className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-full shadow-md shadow-emerald-500/25"
                          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        />
                      )}
                      <span className="relative z-10 flex items-center gap-1">
                        {link.label}
                        {/* NEW badge with sparkle */}
                        <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full bg-gradient-to-r from-amber-400 to-amber-500 text-[9px] font-bold text-white shadow-sm shadow-amber-400/30 animate-pulse">
                          <Sparkles className="w-2.5 h-2.5" />
                          NEW
                        </span>
                      </span>
                      <ChevronDown className={`relative z-10 w-3 h-3 transition-transform duration-200 ${toolsOpen ? 'rotate-180' : ''}`} />
                    </button>

                    {/* Tools Mega Dropdown */}
                    <AnimatePresence>
                      {toolsOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 8, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 8, scale: 0.95 }}
                          transition={{ duration: 0.2 }}
                          onMouseLeave={() => setToolsOpen(false)}
                          className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[360px] glass rounded-2xl border border-border/30 shadow-2xl shadow-black/10 p-3"
                        >
                          <div className="flex items-center gap-2 px-3 py-2 mb-2">
                            <Sparkles className="w-4 h-4 text-amber-500" />
                            <span className="text-sm font-semibold">{navContent.toolsMenu.label}</span>
                          </div>
                          <div className="space-y-0.5 max-h-[400px] overflow-y-auto custom-scrollbar">
                            {navContent.toolsMenu.items.map((tool) => {
                              const Icon = TOOL_ICONS[tool.iconName] || Calculator;
                              const isNew = tool.isNew;
                              return (
                                <button
                                  key={tool.label}
                                  onClick={() => handleToolClick(tool)}
                                  className="flex items-center gap-3 w-full px-3 py-2.5 rounded-xl hover:bg-amber-50 dark:hover:bg-amber-900/20 transition-colors text-left group"
                                >
                                  <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-amber-50 to-amber-100 dark:from-amber-900/30 dark:to-amber-800/30 flex items-center justify-center group-hover:scale-110 transition-transform shrink-0">
                                    <Icon className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                                  </div>
                                  <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2">
                                      <p className="text-sm font-medium group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">{tool.label}</p>
                                      {isNew && (
                                        <span className="px-1.5 py-0.5 rounded-full bg-gradient-to-r from-emerald-400 to-emerald-500 text-[8px] font-bold text-white">
                                          NEW
                                        </span>
                                      )}
                                    </div>
                                    <p className="text-[10px] text-muted-foreground">{tool.description}</p>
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

              return (
                <button
                  key={link.href}
                  onClick={() => scrollToSection(link.href)}
                  className={`relative px-3 xl:px-4 py-1.5 text-sm font-medium transition-colors rounded-full ${
                    isActive
                      ? 'text-white'
                      : 'text-foreground/70 hover:text-foreground'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeNav"
                      className="absolute inset-0 bg-gradient-to-r from-amber-500 to-amber-600 rounded-full shadow-md shadow-amber-500/25"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </button>
              );
            })}
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-2">
            {/* Theme Toggle */}
            {mounted && (
              <button
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-amber-50 dark:hover:bg-amber-900/20 transition-colors"
                title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              >
                <AnimatePresence mode="wait" initial={false}>
                  {theme === 'dark' ? (
                    <motion.div key="sun" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.15 }}>
                      <Sun className="w-4 h-4 text-amber-400" />
                    </motion.div>
                  ) : (
                    <motion.div key="moon" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.15 }}>
                      <Moon className="w-4 h-4 text-foreground/70" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </button>
            )}
            <a href={`tel:${siteConfig.phone}`} className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors">
              <Phone className="w-3.5 h-3.5" />
              <span className="hidden xl:inline">Call Now</span>
            </a>
            <a
              href={getWhatsAppUrl("Hi Abhijeet, I'm interested in your properties", siteConfig.whatsapp)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-sm text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300 transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span className="hidden xl:inline">WhatsApp</span>
            </a>
            <Button
              onClick={() => scrollToSection('#contact')}
              className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white shadow-lg shadow-amber-500/25 rounded-full px-5 h-9"
              size="sm"
            >
              Get Connected
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden items-center gap-1">
            {mounted && (
              <button
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                className="p-2 rounded-lg hover:bg-amber-50 dark:hover:bg-amber-900/20 transition-colors"
              >
                {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
              </button>
            )}
            <a
              href={getWhatsAppUrl("Hi Abhijeet!", siteConfig.whatsapp)}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg hover:bg-emerald-50 dark:hover:bg-emerald-900/20 transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            </a>
            <button
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              className="p-2 rounded-lg hover:bg-amber-50 dark:hover:bg-amber-900/20 transition-colors"
            >
              {isMobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden glass border-t border-amber-100 dark:border-amber-900/30"
          >
            <div className="px-4 py-4 space-y-1 max-h-[70vh] overflow-y-auto custom-scrollbar">
              {navContent.navLinks.map((link) => {
                const sectionId = link.href.replace('#', '');
                const isActive = activeSection === sectionId;
                const isToolsMenu = link.isToolsMenu;

                if (isToolsMenu) {
                  return (
                    <div key={link.href}>
                      <button
                        onClick={() => setMobileToolsOpen(!mobileToolsOpen)}
                        className={`flex items-center justify-between w-full text-left px-4 py-3 text-sm font-medium rounded-lg transition-colors hover:bg-amber-50 dark:hover:bg-amber-900/20 ${
                          mobileToolsOpen ? 'text-amber-700 dark:text-amber-300' : ''
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <Sparkles className="w-4 h-4 text-amber-500" />
                          {link.label}
                          {/* NEW badge on mobile */}
                          <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full bg-gradient-to-r from-amber-400 to-amber-500 text-[8px] font-bold text-white shadow-sm shadow-amber-400/30">
                            <Sparkles className="w-2 h-2" />
                            NEW
                          </span>
                        </span>
                        <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${mobileToolsOpen ? 'rotate-180' : ''}`} />
                      </button>
                      <AnimatePresence>
                        {mobileToolsOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="overflow-hidden"
                          >
                            <div className="ml-4 pl-3 border-l-2 border-amber-200 dark:border-amber-800 space-y-0.5 py-1">
                              {navContent.toolsMenu.items.map((tool) => {
                                const Icon = TOOL_ICONS[tool.iconName] || Calculator;
                                const isNew = tool.isNew;
                                return (
                                  <button
                                    key={tool.label}
                                    onClick={() => handleToolClick(tool)}
                                    className="flex items-center gap-2.5 w-full px-3 py-2.5 text-sm rounded-lg hover:bg-amber-50 dark:hover:bg-amber-900/20 transition-colors text-left"
                                  >
                                    <div className="w-7 h-7 rounded-md bg-amber-50 dark:bg-amber-900/30 flex items-center justify-center shrink-0">
                                      <Icon className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                                    </div>
                                    <div className="flex items-center gap-2">
                                      <div>
                                        <div className="flex items-center gap-1.5">
                                          <p className="font-medium text-foreground/80">{tool.label}</p>
                                          {isNew && (
                                            <span className="px-1 py-0.5 rounded-full bg-emerald-500 text-[7px] font-bold text-white">
                                              NEW
                                            </span>
                                          )}
                                        </div>
                                        <p className="text-[10px] text-muted-foreground">{tool.description}</p>
                                      </div>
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

                return (
                  <button
                    key={link.href}
                    onClick={() => scrollToSection(link.href)}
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
                      <Mail className="w-4 h-4 mr-2" />
                      Email
                    </Button>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
