/**
 * Base Transport
 *
 * The Transport interface is defined in ../types.ts.
 * This file exists for documentation purposes only.
 *
 * To create a new transport, implement the Transport interface:
 *
 * ```typescript
 * import { Transport, TraceEvent } from '../types';
 *
 * export class MyCustomTransport implements Transport {
 *   readonly name = 'my-custom';
 *
 *   async send(events: TraceEvent[]): Promise<void> {
 *     // Send events to your backend
 *   }
 *
 *   async flush(): Promise<void> {
 *     // Flush any buffered events
 *   }
 * }
 * ```
 */

export {}; // This file has no runtime exports
