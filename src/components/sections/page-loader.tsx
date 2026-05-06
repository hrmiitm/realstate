'use client';

import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export default function PageLoader() {
  // Initialize as false if page is already loaded (SSR hydration safety)
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let dismissed = false;

    const dismiss = () => {
      if (!dismissed) {
        dismissed = true;
        setIsLoading(false);
      }
    };

    // Listen for page load event
    window.addEventListener('load', dismiss);

    // Failsafe: always dismiss after 2 seconds
    const failsafe = setTimeout(dismiss, 2000);

    // Check if already loaded (after mount)
    if (document.readyState === 'complete') {
      dismiss();
    }

    return () => {
      clearTimeout(failsafe);
      window.removeEventListener('load', dismiss);
    };
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: 'easeInOut' }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background"
        >
          {/* Logo - simple and fast */}
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-500 to-emerald-600 flex items-center justify-center shadow-xl shadow-amber-500/20 mb-4">
            <span className="text-white font-bold text-2xl">AM</span>
          </div>

          <p className="text-sm font-medium text-muted-foreground mb-4">Loading...</p>

          {/* Minimal loading bar */}
          <div className="w-36 h-1 rounded-full bg-muted overflow-hidden">
            <motion.div
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{ duration: 1.2, ease: 'easeInOut' }}
              className="h-full rounded-full bg-gradient-to-r from-amber-500 to-emerald-500"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
