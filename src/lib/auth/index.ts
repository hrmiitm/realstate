/**
 * Auth module — Authentication abstraction with decorator pattern
 *
 * Currently uses AnonymousProvider (no auth).
 * To enable Google OAuth2, swap in GoogleOAuthProvider below.
 */

export type { AuthProvider, AuthUser } from './types';
export { AnonymousProvider } from './providers/anonymous';
export { GoogleOAuthProvider } from './providers/google-oauth';
export { withAuth, requiresAuth } from './decorator';

import { AnonymousProvider } from './providers/anonymous';
import type { AuthProvider } from './types';

// ─── Singleton ──────────────────────────────────────────────────────────────

let providerInstance: AuthProvider | null = null;

/**
 * Get the configured auth provider.
 *
 * Currently returns AnonymousProvider.
 * To switch: import GoogleOAuthProvider and change the instantiation below.
 */
export function getAuthProvider(): AuthProvider {
  if (!providerInstance) {
    // ← CHANGE THIS LINE to `new GoogleOAuthProvider()` when auth is enabled
    providerInstance = new AnonymousProvider();
  }
  return providerInstance;
}

/**
 * Reset the auth provider (useful for testing or hot-reload).
 */
export function resetAuthProvider(): void {
  providerInstance = null;
}
