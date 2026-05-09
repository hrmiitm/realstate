'use client';

import { useState, useEffect } from 'react';
import { Cookie, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useTracer } from '@/hooks/use-tracer';

const CONSENT_KEY = 'cookie-consent';

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const { trackClick } = useTracer();

  useEffect(() => {
    const consent = localStorage.getItem(CONSENT_KEY);
    if (!consent) {
      const timer = setTimeout(() => setVisible(true), 2000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem(CONSENT_KEY, 'accepted');
    trackClick('general', 'Cookie consent: Accept');
    setVisible(false);
  };

  const handleDecline = () => {
    localStorage.setItem(CONSENT_KEY, 'declined');
    trackClick('general', 'Cookie consent: Decline');
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-[55] p-3 sm:p-4 transition-transform duration-300 translate-y-0">
      <div className="max-w-3xl mx-auto bg-card border border-border/50 rounded-xl shadow-xl p-4 sm:p-5">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
          {/* Icon */}
          <div className="shrink-0 w-9 h-9 rounded-lg bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center">
            <Cookie className="w-4.5 h-4.5 text-amber-600 dark:text-amber-400" />
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium">We value your privacy</p>
            <p className="text-xs text-muted-foreground mt-0.5">
              We use cookies to enhance your experience. By continuing, you agree to our cookie policy.
            </p>
          </div>

          {/* Buttons */}
          <div className="flex items-center gap-2 shrink-0 w-full sm:w-auto">
            <Button
              variant="outline"
              onClick={handleDecline}
              className="flex-1 sm:flex-none h-9 px-4 text-xs"
            >
              Decline
            </Button>
            <Button
              onClick={handleAccept}
              className="flex-1 sm:flex-none h-9 px-4 text-xs bg-amber-500 hover:bg-amber-600 text-white"
            >
              Accept
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
