'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cookie, ShieldCheck, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

const CONSENT_KEY = 'cookie-consent';

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem(CONSENT_KEY);
    if (!consent) {
      // Small delay for slide-up animation after page load
      const timer = setTimeout(() => setVisible(true), 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem(CONSENT_KEY, 'accepted');
    setExiting(true);
  };

  const handleDecline = () => {
    localStorage.setItem(CONSENT_KEY, 'declined');
    setExiting(true);
  };

  useEffect(() => {
    if (exiting) {
      const timer = setTimeout(() => setVisible(false), 500);
      return () => clearTimeout(timer);
    }
  }, [exiting]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={exiting ? { y: 100, opacity: 0 } : { y: 0, opacity: 1 }}
          transition={exiting ? { duration: 0.4, ease: 'easeIn' } : { duration: 0.5, ease: 'easeOut' }}
          className="fixed bottom-0 left-0 right-0 z-[60] p-4 sm:p-6"
        >
          <div className="max-w-4xl mx-auto bg-card border-t-2 border-amber-200 dark:border-amber-800 rounded-2xl shadow-2xl p-4 sm:p-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              {/* Icon */}
              <div className="shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center shadow-lg shadow-amber-500/20">
                <Cookie className="w-6 h-6 text-white" />
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <ShieldCheck className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                  <h3 className="font-semibold text-sm text-foreground">
                    Your Privacy Matters
                  </h3>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  We use cookies to enhance your experience. By continuing, you agree to our cookie policy.
                </p>
              </div>

              {/* Buttons */}
              <div className="flex items-center gap-3 shrink-0 w-full sm:w-auto">
                <Button
                  variant="outline"
                  onClick={handleDecline}
                  className="flex-1 sm:flex-none h-10 px-5 text-sm border-border hover:bg-muted transition-colors"
                >
                  Decline
                </Button>
                <Button
                  onClick={handleAccept}
                  className="flex-1 sm:flex-none h-10 px-5 text-sm bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white shadow-lg shadow-amber-500/25 transition-all"
                >
                  Accept All
                </Button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
