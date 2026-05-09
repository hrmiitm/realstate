/**
 * DBProvider interface — abstraction for database operations.
 *
 * Currently only the ConsoleDBProvider is active (logs to console).
 * CloudflareD1Provider is a stub for future use.
 */

export interface DBProvider {
  readonly name: string;
  query(sql: string, params?: unknown[]): Promise<unknown>;
  execute(sql: string, params?: unknown[]): Promise<void>;
}
