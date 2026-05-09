import type { DBProvider } from '../types';

/**
 * ConsoleDBProvider — Default DB provider that logs operations to the browser console.
 *
 * Useful for development and debugging. No actual database operations are performed.
 */
export class ConsoleDBProvider implements DBProvider {
  readonly name = 'console';

  async query(sql: string, params?: unknown[]): Promise<unknown> {
    console.log(`%c[DB:query]%c ${sql}`, 'background:#6366f1;color:#fff;padding:1px 4px;border-radius:3px;font-weight:bold;', '', params || '');
    return [];
  }

  async execute(sql: string, params?: unknown[]): Promise<void> {
    console.log(`%c[DB:execute]%c ${sql}`, 'background:#f59e0b;color:#fff;padding:1px 4px;border-radius:3px;font-weight:bold;', '', params || '');
  }
}
