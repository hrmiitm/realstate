'use client';

import { getTracer } from '@/lib/tracer';

/**
 * useTracer() — Main tracing API hook
 *
 * Provides typed convenience methods for tracking user interactions.
 * All methods are bound to the Tracer singleton and safe to call from any component.
 *
 * Usage:
 *   const { trackClick, trackCTA, trackToolUse } = useTracer();
 *   trackClick('hero', 'Learn More button');
 */
export function useTracer() {
  const tracer = getTracer();
  return {
    trace: tracer.trace.bind(tracer),
    trackClick: tracer.trackClick.bind(tracer),
    trackCTA: tracer.trackCTA.bind(tracer),
    trackToolUse: tracer.trackToolUse.bind(tracer),
    trackPropertyView: tracer.trackPropertyView.bind(tracer),
    trackPropertyFilter: tracer.trackPropertyFilter.bind(tracer),
    trackPropertySearch: tracer.trackPropertySearch.bind(tracer),
    trackFormStart: tracer.trackFormStart.bind(tracer),
    trackFormSubmit: tracer.trackFormSubmit.bind(tracer),
    trackFormFocus: tracer.trackFormFocus.bind(tracer),
    trackSectionView: tracer.trackSectionView.bind(tracer),
    trackSectionExit: tracer.trackSectionExit.bind(tracer),
    trackNavigation: tracer.trackNavigation.bind(tracer),
    trackThemeChange: tracer.trackThemeChange.bind(tracer),
    trackDownload: tracer.trackDownload.bind(tracer),
    trackExternalLink: tracer.trackExternalLink.bind(tracer),
    trackWhatsAppOpen: tracer.trackWhatsAppOpen.bind(tracer),
    trackEmailOpen: tracer.trackEmailOpen.bind(tracer),
    trackTabChange: tracer.trackTabChange.bind(tracer),
    trackBackToTop: tracer.trackBackToTop.bind(tracer),
  };
}
