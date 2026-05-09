import type { TraceEvent, EventCategory, EventName, Transport } from './types';
import { getTracerConfig } from './config';
import { ConsoleTransport } from './transports/console';
import { CloudflareD1Transport } from './transports/cloudflare-d1';

// ─── Transport Factory ─────────────────────────────────────────────────────

function createTransport(name: string): Transport {
  switch (name) {
    case 'cloudflare-d1':
      return new CloudflareD1Transport();
    case 'console':
    default:
      return new ConsoleTransport();
  }
}

// ─── Tracer Singleton ──────────────────────────────────────────────────────

class Tracer {
  private buffer: TraceEvent[] = [];
  private transport: Transport;
  private config = getTracerConfig();
  private sessionId: string;
  private sessionStart: number;
  private flushTimer: ReturnType<typeof setInterval> | null = null;
  private userId: string | null = null;
  private destroyed = false;

  constructor() {
    this.sessionId = this.getOrCreateSessionId();
    this.sessionStart = Date.now();
    this.transport = createTransport(this.config.transport);
    this.startFlushTimer();

    // Flush on page hide / beforeunload
    if (typeof window !== 'undefined') {
      window.addEventListener('beforeunload', this.handleUnload);
      document.addEventListener('visibilitychange', this.handleVisibilityChange);
    }
  }

  // ── Core Method ────────────────────────────────────────────────────────

  trace(event: EventName, category: EventCategory, label: string, data: Record<string, unknown> = {}): void {
    try {
      if (!this.config.enabled || this.destroyed) return;

      // Sample rate check
      if (this.config.sampleRate < 1 && Math.random() > this.config.sampleRate) return;

      const traceEvent = this.createEvent(event, category, label, data);
      this.buffer.push(traceEvent);

      if (this.buffer.length >= this.config.batchSize) {
        this.flush();
      }
    } catch {
      // Tracer must never throw — silently swallow errors
    }
  }

  // ── Convenience Methods ────────────────────────────────────────────────

  trackClick(category: EventCategory, label: string, data: Record<string, unknown> = {}): void {
    this.trace('click', category, label, data);
  }

  trackCTA(category: EventCategory, label: string, data: Record<string, unknown> = {}): void {
    this.trace('cta_click', category, label, data);
  }

  trackToolUse(toolName: string, inputs: Record<string, unknown>, results?: Record<string, unknown>): void {
    this.trace('tool_use', 'tools', toolName, { inputs, results });
  }

  trackPropertyView(propertyId: string, propertyTitle: string, data: Record<string, unknown> = {}): void {
    this.trace('property_view', 'properties', propertyTitle, { propertyId, ...data });
  }

  trackPropertyFilter(filterType: string, filterValue: string): void {
    this.trace('property_filter', 'properties', `${filterType}: ${filterValue}`, { filterType, filterValue });
  }

  trackPropertySearch(query: string, resultCount: number): void {
    this.trace('property_search', 'properties', query, { query, resultCount });
  }

  trackFormStart(formName: string): void {
    this.trace('form_start', 'contact', formName);
  }

  trackFormSubmit(formName: string, data: Record<string, unknown> = {}): void {
    this.trace('form_submit', 'contact', formName, data);
  }

  trackFormFocus(formName: string, fieldName: string): void {
    this.trace('form_field_focus', 'contact', `${formName}.${fieldName}`, { formName, fieldName });
  }

  trackSectionView(sectionId: string): void {
    this.trace('section_view', 'general', sectionId, { sectionId });
  }

  trackSectionExit(sectionId: string, timeSpentMs: number): void {
    this.trace('section_exit', 'general', sectionId, { sectionId, timeSpentMs });
  }

  trackNavigation(from: string, to: string, method: 'nav' | 'tab' | 'scroll' = 'nav'): void {
    this.trace('click', 'navigation', `${from} → ${to}`, { from, to, method });
  }

  trackThemeChange(theme: string): void {
    this.trace('theme_change', 'general', theme, { theme });
  }

  trackDownload(fileType: string, fileName: string): void {
    this.trace('download', 'properties', fileName, { fileType, fileName });
  }

  trackExternalLink(url: string, label: string): void {
    this.trace('external_link', 'general', label, { url });
  }

  trackWhatsAppOpen(context: string): void {
    this.trace('whatsapp_open', 'whatsapp', context, { context });
  }

  trackEmailOpen(context: string): void {
    this.trace('email_open', 'contact', context, { context });
  }

  trackTabChange(tabGroup: string, tabName: string): void {
    this.trace('tab_change', 'tools', `${tabGroup} → ${tabName}`, { tabGroup, tabName });
  }

  trackBackToTop(scrollY: number): void {
    this.trace('back_to_top', 'general', `scrollY: ${scrollY}`, { scrollY });
  }

  // ── User ID ────────────────────────────────────────────────────────────

  setUserId(id: string | null): void {
    this.userId = id;
  }

  // ── Internal ───────────────────────────────────────────────────────────

  private createEvent(event: EventName, category: EventCategory, label: string, data: Record<string, unknown> = {}): TraceEvent {
    return {
      id: this.generateId(),
      timestamp: Date.now(),
      sessionId: this.sessionId,
      userId: this.userId,
      event,
      category,
      label,
      data,
      metadata: this.getMetadata(),
    };
  }

  private getMetadata(): TraceEvent['metadata'] {
    if (typeof window === 'undefined') {
      return {
        userAgent: '',
        viewport: { width: 0, height: 0 },
        url: '',
        referrer: '',
        scrollY: 0,
        timeOnPage: 0,
        deviceType: 'desktop',
      };
    }

    const width = window.innerWidth;
    const height = window.innerHeight;

    return {
      userAgent: navigator.userAgent,
      viewport: { width, height },
      url: window.location.href,
      referrer: document.referrer,
      scrollY: Math.round(window.scrollY),
      timeOnPage: Math.round((Date.now() - this.sessionStart) / 1000),
      deviceType: width < 768 ? 'mobile' : width < 1024 ? 'tablet' : 'desktop',
    };
  }

  private generateId(): string {
    return `${Date.now().toString(36)}-${Math.random().toString(36).substring(2, 9)}`;
  }

  private getOrCreateSessionId(): string {
    if (typeof window === 'undefined') return 'ssr';
    try {
      const KEY = 'tracer_session_id';
      const stored = sessionStorage.getItem(KEY);
      if (stored) return stored;
      const id = this.generateId();
      sessionStorage.setItem(KEY, id);
      return id;
    } catch {
      return this.generateId();
    }
  }

  private flush(): void {
    try {
      if (this.buffer.length === 0) return;
      const events = [...this.buffer];
      this.buffer = [];

      // Fire and forget — transport.send may be async
      Promise.resolve(this.transport.send(events)).catch(() => {
        // Silently fail — tracer must never throw
      });
    } catch {
      // Silently fail
    }
  }

  private startFlushTimer(): void {
    if (this.flushTimer) clearInterval(this.flushTimer);
    this.flushTimer = setInterval(() => this.flush(), this.config.flushInterval);
  }

  private handleUnload = (): void => {
    this.flush();
  };

  private handleVisibilityChange = (): void => {
    if (document.visibilityState === 'hidden') {
      this.flush();
    }
  };

  destroy(): void {
    this.destroyed = true;
    this.flush();
    if (this.flushTimer) {
      clearInterval(this.flushTimer);
      this.flushTimer = null;
    }
    if (typeof window !== 'undefined') {
      window.removeEventListener('beforeunload', this.handleUnload);
      document.removeEventListener('visibilitychange', this.handleVisibilityChange);
    }
  }
}

// ─── Singleton ──────────────────────────────────────────────────────────────

let tracerInstance: Tracer | null = null;

export function getTracer(): Tracer {
  if (!tracerInstance) {
    tracerInstance = new Tracer();
  }
  return tracerInstance;
}

export function destroyTracer(): void {
  if (tracerInstance) {
    tracerInstance.destroy();
    tracerInstance = null;
  }
}

// Re-export types
export type { TraceEvent, EventCategory, EventName, Transport } from './types';
export { ConsoleTransport } from './transports/console';
export { CloudflareD1Transport } from './transports/cloudflare-d1';
export { getTracerConfig, updateTracerConfig } from './config';
