import type { Transport, TraceEvent } from '../types';

/** Category → console color mapping for visual grouping */
const CATEGORY_COLORS: Record<string, string> = {
  navigation: '#6366f1',     // indigo
  hero: '#f59e0b',           // amber
  properties: '#10b981',     // emerald
  tools: '#8b5cf6',          // violet
  'emi-calculator': '#f97316', // orange
  about: '#06b6d4',          // cyan
  testimonials: '#ec4899',   // pink
  'buying-process': '#14b8a6', // teal
  faq: '#eab308',            // yellow
  contact: '#22c55e',        // green
  footer: '#64748b',         // slate
  whatsapp: '#25d366',       // whatsapp green
  general: '#94a3b8',        // gray
};

const BASE_STYLE = 'font-weight:bold; border-radius:3px; padding:1px 4px; color:#fff;';
const TIMESTAMP_STYLE = 'color:#64748b; font-size:10px;';
const LABEL_STYLE = 'font-weight:normal; color:#1e293b;';

/**
 * ConsoleTransport — logs trace events to the browser console.
 *
 * This is the DEFAULT transport. Events appear with color-coded categories
 * and grouped formatting for easy scanning in developer tools.
 *
 * TO SWITCH: Change config.transport to 'cloudflare-d1' and the
 * CloudflareD1Transport will be used instead (see cloudflare-d1.ts).
 */
export class ConsoleTransport implements Transport {
  readonly name = 'console';

  send(events: TraceEvent[]): void {
    for (const event of events) {
      this.logEvent(event);
    }
  }

  flush(): void {
    // Console has no buffer to flush — events are logged immediately
  }

  private logEvent(event: TraceEvent): void {
    const color = CATEGORY_COLORS[event.category] || '#94a3b8';
    const categoryStyle = `${BASE_STYLE} background:${color};`;
    const time = new Date(event.timestamp).toLocaleTimeString('en-US', {
      hour12: false,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      fractionalSecondDigits: 3,
    });

    // Group tool_use events for detailed inspection
    if (event.event === 'tool_use' || event.event === 'tool_result') {
      console.groupCollapsed(
        `%c${event.category}%c ${event.event} %c${event.label} %c${time}`,
        categoryStyle,
        'font-weight:bold;',
        LABEL_STYLE,
        TIMESTAMP_STYLE,
      );
      if (event.data.inputs) console.log('📥 Inputs:', event.data.inputs);
      if (event.data.results) console.log('📤 Results:', event.data.results);
      if (Object.keys(event.data).length > 0) console.log('📊 Data:', event.data);
      console.log('🔍 Metadata:', event.metadata);
      console.groupEnd();
      return;
    }

    // CTA clicks get slightly more prominent logging
    if (event.event === 'cta_click') {
      console.log(
        `%c${event.category}%c ⚡ ${event.event} %c${event.label} %c${time}`,
        categoryStyle,
        'font-weight:bold; color:#f59e0b;',
        LABEL_STYLE,
        TIMESTAMP_STYLE,
      );
      if (Object.keys(event.data).length > 0) {
        console.log('  📊', event.data);
      }
      return;
    }

    // Standard event log
    console.log(
      `%c${event.category}%c ${event.event} %c${event.label} %c${time}`,
      categoryStyle,
      'font-weight:bold;',
      LABEL_STYLE,
      TIMESTAMP_STYLE,
    );

    // Log extra data if present
    if (Object.keys(event.data).length > 0) {
      console.log('  📊', event.data);
    }
  }
}
