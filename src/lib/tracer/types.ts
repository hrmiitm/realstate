/** Unique event categories matching site sections */
export type EventCategory =
  | 'navigation'
  | 'hero'
  | 'properties'
  | 'tools'
  | 'emi-calculator'
  | 'about'
  | 'testimonials'
  | 'buying-process'
  | 'faq'
  | 'contact'
  | 'footer'
  | 'whatsapp'
  | 'general';

/** Standardized event names */
export type EventName =
  | 'page_view'
  | 'section_view'
  | 'section_exit'
  | 'click'
  | 'cta_click'
  | 'tool_use'
  | 'tool_result'
  | 'property_view'
  | 'property_filter'
  | 'property_search'
  | 'form_start'
  | 'form_submit'
  | 'form_field_focus'
  | 'scroll'
  | 'theme_change'
  | 'menu_toggle'
  | 'download'
  | 'external_link'
  | 'whatsapp_open'
  | 'email_open'
  | 'back_to_top'
  | 'tab_change';

/** Full trace event structure */
export interface TraceEvent {
  id: string;
  timestamp: number;
  sessionId: string;
  userId: string | null; // null = anonymous, Google sub when auth enabled
  event: EventName;
  category: EventCategory;
  label: string;
  data: Record<string, unknown>;
  metadata: EventMetadata;
}

export interface EventMetadata {
  userAgent: string;
  viewport: { width: number; height: number };
  url: string;
  referrer: string;
  scrollY: number;
  timeOnPage: number;
  deviceType: 'mobile' | 'tablet' | 'desktop';
}

/** Transport interface - swap ConsoleTransport <-> CloudflareD1Transport */
export interface Transport {
  name: string;
  send(events: TraceEvent[]): void | Promise<void>;
  flush?(): void | Promise<void>;
}
