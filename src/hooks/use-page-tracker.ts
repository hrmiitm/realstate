'use client';

import { useEffect, useRef } from 'react';
import { getTracer } from '@/lib/tracer';

/**
 * usePageTracker() — Auto-tracks page views and time on page
 *
 * Emits a `page_view` event on mount and tracks the time spent on the page.
 * On beforeunload, it records the total time spent.
 *
 * Usage:
 *   usePageTracker(); // Call once in your root component
 */
export function usePageTracker() {
  const mountTime = useRef<number>(0);

  useEffect(() => {
    const tracer = getTracer();
    mountTime.current = Date.now();

    // Track page view
    tracer.trace('page_view', 'general', typeof window !== 'undefined' ? window.location.pathname : '/', {
      url: typeof window !== 'undefined' ? window.location.href : '',
      referrer: typeof document !== 'undefined' ? document.referrer : '',
      title: typeof document !== 'undefined' ? document.title : '',
    });

    // Track time on page on unload
    const handleUnload = () => {
      const timeOnPage = Math.round((Date.now() - mountTime.current) / 1000);
      tracer.trace('page_view', 'general', 'page_exit', {
        timeOnPageSeconds: timeOnPage,
      });
    };

    window.addEventListener('beforeunload', handleUnload);

    return () => {
      window.removeEventListener('beforeunload', handleUnload);
    };
  }, []);
}
