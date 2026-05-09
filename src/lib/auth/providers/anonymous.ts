import type { AuthProvider, AuthUser } from '../types';

/**
 * AnonymousProvider — Default auth provider with no authentication.
 *
 * All users are treated as anonymous. This is the current active provider.
 * When Google OAuth is enabled, swap to GoogleOAuthProvider in ../index.ts.
 */
export class AnonymousProvider implements AuthProvider {
  readonly name = 'anonymous';

  isAuthenticated(): boolean {
    return false;
  }

  getUser(): AuthUser | null {
    return null;
  }
}
