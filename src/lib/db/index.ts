/**
 * DB module — Database abstraction for future Cloudflare D1 integration
 *
 * Currently uses ConsoleDBProvider (logs to console).
 * To enable Cloudflare D1, swap in CloudflareD1DBProvider below.
 */

export type { DBProvider } from './types';
export { ConsoleDBProvider } from './providers/console';
export { CloudflareD1DBProvider } from './providers/cloudflare-d1';

import { ConsoleDBProvider } from './providers/console';
import type { DBProvider } from './types';

// ─── Singleton ──────────────────────────────────────────────────────────────

let dbInstance: DBProvider | null = null;

/**
 * Get the configured DB provider.
 *
 * Currently returns ConsoleDBProvider.
 * To switch: import CloudflareD1DBProvider and change the instantiation below.
 */
export function getDBProvider(): DBProvider {
  if (!dbInstance) {
    // ← CHANGE THIS LINE to `new CloudflareD1DBProvider()` when D1 is enabled
    dbInstance = new ConsoleDBProvider();
  }
  return dbInstance;
}

/**
 * Reset the DB provider (useful for testing or hot-reload).
 */
export function resetDBProvider(): void {
  dbInstance = null;
}
