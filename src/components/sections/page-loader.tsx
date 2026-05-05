'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function PageLoader() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Dismiss loader after a short delay or when page is loaded
    const dismiss = () => setIsLoading(false);

    // Use shorter timeout - the page should be interactive quickly
    const timer = setTimeout(dismiss, 1500);

    // Also dismiss when the page is fully loaded
    if (document.readyState === 'complete') {
      dismiss();
    } else {
      window.addEventListener('load', dismiss);
    }

    // Failsafe: always dismiss after 3 seconds no matter what
    const failsafe = setTimeout(dismiss, 3000);

    return () => {
      clearTimeout(timer);
      clearTimeout(failsafe);
      window.removeEventListener('load', dismiss);
    };
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.4, ease: 'easeInOut' }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-gradient-to-br from-amber-50 via-white to-emerald-50 dark:from-background dark:via-background dark:to-background"
        >
          {/* Logo */}
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.1 }}
            className="w-20 h-20 rounded-2xl bg-gradient-to-br from-amber-500 to-emerald-600 flex items-center justify-center shadow-2xl shadow-amber-500/30 mb-6"
          >
            <span className="text-white font-bold text-3xl">AM</span>
          </motion.div>

          {/* Name */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.4 }}
            className="text-2xl font-bold mb-1"
          >
            Abhijeet Maurya
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.4 }}
            className="text-muted-foreground text-sm mb-8"
          >
            Real Estate Consultant
          </motion.p>

          {/* Loading bar */}
          <div className="w-48 h-1 rounded-full bg-muted overflow-hidden">
            <motion.div
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{ delay: 0.2, duration: 1, ease: 'easeInOut' }}
              className="h-full rounded-full bg-gradient-to-r from-amber-500 to-emerald-500"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
