/**
 * CloudflareD1DBProvider — STUB for future Cloudflare D1 database implementation
 *
 * ─────────────────────────────────────────────────────────────────────────────
 * HOW TO SET UP CLOUDFLARE D1:
 *
 * See detailed instructions in src/lib/tracer/transports/cloudflare-d1.ts
 *
 * The same D1 database can be used for both tracing and general DB operations.
 * Set up a Cloudflare Worker with additional API endpoints for queries:
 *
 *   GET  /api/query?sql=...   → For read queries
 *   POST /api/execute         → For write operations
 *
 * Environment variable:
 *   NEXT_PUBLIC_CF_D1_API_URL=https://your-worker.your-subdomain.workers.dev
 *
 * ─────────────────────────────────────────────────────────────────────────────
 */

import type { DBProvider } from '../types';

// UNCOMMENT THIS CLASS WHEN READY TO USE CLOUDFLARE D1:
//
// const CF_D1_API_URL = typeof window !== 'undefined'
//   ? (process.env.NEXT_PUBLIC_CF_D1_API_URL || '')
//   : '';
//
// export class CloudflareD1DBProvider implements DBProvider {
//   readonly name = 'cloudflare-d1';
//
//   async query(sql: string, params?: unknown[]): Promise<unknown> {
//     if (!CF_D1_API_URL) {
//       console.warn('[DB] Cloudflare D1 API URL not configured.');
//       return [];
//     }
//     const response = await fetch(`${CF_D1_API_URL}/query?sql=${encodeURIComponent(sql)}`, {
//       method: 'POST',
//       headers: { 'Content-Type': 'application/json' },
//       body: JSON.stringify({ params }),
//     });
//     return response.json();
//   }
//
//   async execute(sql: string, params?: unknown[]): Promise<void> {
//     if (!CF_D1_API_URL) {
//       console.warn('[DB] Cloudflare D1 API URL not configured.');
//       return;
//     }
//     await fetch(`${CF_D1_API_URL}/execute`, {
//       method: 'POST',
//       headers: { 'Content-Type': 'application/json' },
//       body: JSON.stringify({ sql, params }),
//     });
//   }
// }

/** Placeholder export — replace with the real class when activating */
export class CloudflareD1DBProvider implements DBProvider {
  readonly name = 'cloudflare-d1';

  async query(_sql: string, _params?: unknown[]): Promise<unknown> {
    console.warn(
      '[DB] CloudflareD1DBProvider is a stub. Uncomment the implementation in ' +
      'src/lib/db/providers/cloudflare-d1.ts to activate.'
    );
    return [];
  }

  async execute(_sql: string, _params?: unknown[]): Promise<void> {
    console.warn(
      '[DB] CloudflareD1DBProvider is a stub. Uncomment the implementation in ' +
      'src/lib/db/providers/cloudflare-d1.ts to activate.'
    );
  }
}
