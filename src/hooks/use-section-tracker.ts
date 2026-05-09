'use client';

import { useEffect, useRef } from 'react';
import { getTracerConfig } from '@/lib/tracer/config';
import { getTracer } from '@/lib/tracer';

/**
 * useSectionTracker() — Auto-tracks section visibility via IntersectionObserver
 *
 * Tracks when sections become visible (section_view) and when they leave
 * the viewport (section_exit with time spent). Only tracks sections that
 * have an `id` attribute.
 *
 * Usage:
 *   useSectionTracker(); // Call once in your root component
 *
 * The hook automatically observes all <section> elements with IDs and
 * emits trace events as they enter/exit the viewport.
 */
export function useSectionTracker() {
  const sectionTimers = useRef<Map<string, number>>(new Map());

  useEffect(() => {
    const config = getTracerConfig();
    if (!config.trackSectionViews) return;

    const tracer = getTracer();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const sectionId = entry.target.id;
          if (!sectionId) continue;

          if (entry.isIntersecting) {
            // Section entered viewport
            sectionTimers.current.set(sectionId, Date.now());
            tracer.trackSectionView(sectionId);
          } else {
            // Section left viewport
            const startTime = sectionTimers.current.get(sectionId);
            if (startTime) {
              const timeSpentMs = Date.now() - startTime;
              tracer.trackSectionExit(sectionId, timeSpentMs);
              sectionTimers.current.delete(sectionId);
            }
          }
        }
      },
      {
        threshold: 0.15, // Track when 15% of section is visible
        rootMargin: '0px 0px -10% 0px',
      }
    );

    // Observe all sections with IDs
    const sections = document.querySelectorAll('section[id]');
    sections.forEach((section) => observer.observe(section));

    // Also observe sections that may load later (lazy-loaded content)
    const mutationObserver = new MutationObserver((mutations) => {
      for (const mutation of mutations) {
        for (const node of mutation.addedNodes) {
          if (node instanceof HTMLElement) {
            if (node.tagName === 'SECTION' && node.id) {
              observer.observe(node);
            }
            // Also check children
            const childSections = node.querySelectorAll?.('section[id]');
            childSections?.forEach((s) => observer.observe(s));
          }
        }
      }
    });

    mutationObserver.observe(document.body, {
      childList: true,
      subtree: true,
    });

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
      sectionTimers.current.clear();
    };
  }, []);
}
