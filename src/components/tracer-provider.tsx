'use client';

import { useEffect } from 'react';
import { getTracer } from '@/lib/tracer';
import { usePageTracker } from '@/hooks/use-page-tracker';
import { useSectionTracker } from '@/hooks/use-section-tracker';

/**
 * TracerProvider — Root-level context wrapper for the tracing system
 *
 * Wraps the application and initializes:
 * - Tracer singleton
 * - Page view tracking
 * - Section visibility tracking
 * - Cleanup on unmount
 *
 * Usage (in layout or page):
 *   <TracerProvider>
 *     {children}
 *   </TracerProvider>
 */
export function TracerProvider({ children }: { children: React.ReactNode }) {
  // Initialize page and section tracking
  usePageTracker();
  useSectionTracker();

  useEffect(() => {
    // Ensure tracer is initialized
    const tracer = getTracer();

    return () => {
      // Cleanup on unmount (shouldn't happen in SPA, but just in case)
      tracer.destroy();
    };
  }, []);

  return <>{children}</>;
}
