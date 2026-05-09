/**
 * CloudflareD1Transport — STUB for future implementation
 *
 * ─────────────────────────────────────────────────────────────────────────────
 * WHAT IS CLOUDFLARE D1?
 *
 * Cloudflare D1 is a serverless SQL database built on SQLite, running on
 * Cloudflare's edge network. It's accessed via a Cloudflare Workers API
 * endpoint that you create.
 *
 * ─────────────────────────────────────────────────────────────────────────────
 * HOW TO SET UP:
 *
 * 1. Create a D1 database:
 *    ```bash
 *    npx wrangler d1 create real-estate-tracer
 *    ```
 *    This outputs a database_id you'll need.
 *
 * 2. Create the events table (run via wrangler):
 *    ```bash
 *    npx wrangler d1 execute real-estate-tracer --command "
 *      CREATE TABLE IF NOT EXISTS trace_events (
 *        id TEXT PRIMARY KEY,
 *        timestamp INTEGER NOT NULL,
 *        session_id TEXT NOT NULL,
 *        user_id TEXT,
 *        event TEXT NOT NULL,
 *        category TEXT NOT NULL,
 *        label TEXT NOT NULL,
 *        data TEXT NOT NULL DEFAULT '{}',
 *        metadata TEXT NOT NULL DEFAULT '{}',
 *        created_at INTEGER NOT NULL DEFAULT (unixepoch())
 *      );
 *      CREATE INDEX IF NOT EXISTS idx_events_session ON trace_events(session_id);
 *      CREATE INDEX IF NOT EXISTS idx_events_category ON trace_events(category);
 *      CREATE INDEX IF NOT EXISTS idx_events_timestamp ON trace_events(timestamp);
 *    "
 *    ```
 *
 * 3. Create a Cloudflare Worker (e.g., `workers/tracer-api/index.ts`):
 *    ```typescript
 *    export default {
 *      async fetch(request: Request, env: Env): Promise<Response> {
 *        if (request.method !== 'POST') {
 *          return new Response('Method not allowed', { status: 405 });
 *        }
 *        const events = await request.json();
 *        // Batch insert into D1
 *        const stmt = env.DB.prepare(
 *          'INSERT INTO trace_events (id, timestamp, session_id, user_id, event, category, label, data, metadata, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, unixepoch())'
 *        );
 *        const batch = events.map((e: any) =>
 *          stmt.bind(e.id, e.timestamp, e.sessionId, e.userId, e.event, e.category, e.label, JSON.stringify(e.data), JSON.stringify(e.metadata))
 *        );
 *        await env.DB.batch(batch);
 *        return new Response(JSON.stringify({ ok: true, count: events.length }), {
 *          headers: { 'Content-Type': 'application/json' },
 *        });
 *      },
 *    };
 *    ```
 *
 * 4. Deploy the worker:
 *    ```bash
 *    npx wrangler deploy
 *    ```
 *
 * 5. Set environment variables in your Next.js project:
 *    ```
 *    NEXT_PUBLIC_CF_D1_API_URL=https://your-worker.your-subdomain.workers.dev/api/events
 *    ```
 *
 * ─────────────────────────────────────────────────────────────────────────────
 * TO ACTIVATE:
 *
 * 1. Set `transport: 'cloudflare-d1'` in src/lib/tracer/config.ts
 * 2. Uncomment the implementation below
 * 3. Set the NEXT_PUBLIC_CF_D1_API_URL environment variable
 *
 * ─────────────────────────────────────────────────────────────────────────────
 */

import type { Transport, TraceEvent } from '../types';

// UNCOMMENT THIS CLASS WHEN READY TO USE CLOUDFLARE D1:

/*
const CF_D1_API_URL = typeof window !== 'undefined'
  ? (process.env.NEXT_PUBLIC_CF_D1_API_URL || '')
  : '';

export class CloudflareD1Transport implements Transport {
  readonly name = 'cloudflare-d1';

  async send(events: TraceEvent[]): Promise<void> {
    if (!CF_D1_API_URL) {
      console.warn('[Tracer] Cloudflare D1 API URL not configured. Set NEXT_PUBLIC_CF_D1_API_URL.');
      return;
    }

    try {
      const response = await fetch(CF_D1_API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(events),
        keepalive: true, // Important for beforeunload events
      });

      if (!response.ok) {
        console.error(`[Tracer] D1 API error: ${response.status} ${response.statusText}`);
      }
    } catch (error) {
      console.error('[Tracer] Failed to send events to D1:', error);
    }
  }

  async flush(): Promise<void> {
    // The D1 transport sends immediately on flush,
    // no additional buffering needed beyond the Tracer's buffer
  }
}
*/

// Placeholder export — replace with the real class when activating
export class CloudflareD1Transport implements Transport {
  readonly name = 'cloudflare-d1';

  send(_events: TraceEvent[]): void {
    console.warn(
      '[Tracer] CloudflareD1Transport is a stub. Uncomment the implementation in ' +
      'src/lib/tracer/transports/cloudflare-d1.ts and set NEXT_PUBLIC_CF_D1_API_URL to activate.'
    );
  }

  flush(): void {
    // No-op stub
  }
}
