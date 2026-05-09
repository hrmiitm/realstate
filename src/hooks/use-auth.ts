'use client';

import { getAuthProvider } from '@/lib/auth';

/**
 * useAuth() — Auth hook for accessing authentication state
 *
 * Provides the current authentication state and login/logout methods.
 * Currently returns anonymous state (no auth).
 *
 * Usage:
 *   const { isAuthenticated, user, login, logout } = useAuth();
 *
 * When Google OAuth is enabled, this hook will return the actual auth state.
 */
export function useAuth() {
  const provider = getAuthProvider();
  return {
    isAuthenticated: provider.isAuthenticated(),
    user: provider.getUser(),
    login: provider.login?.bind(provider),
    logout: provider.logout?.bind(provider),
  };
}
