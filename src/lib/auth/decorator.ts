/**
 * withAuth() — Gate decorator for restricting tools/features with a small code change.
 *
 * Currently: all functions pass through without restriction.
 * When auth is enabled: checks authentication before allowing access.
 *
 * Usage:
 *   const gatedFn = withAuth(myToolFunction, { requireAuth: true, redirectTo: '#contact' });
 *   gatedFn(...args); // Will check auth first when enabled
 */

export function withAuth<T extends (...args: unknown[]) => unknown>(
  fn: T,
  options?: { requireAuth?: boolean; redirectTo?: string }
): T {
  // For now: just call the function
  // When Google OAuth is enabled: check if user is authenticated first
  // If not authenticated and requireAuth is true, redirect or show login prompt
  return ((...args: unknown[]) => {
    // FUTURE: const auth = getAuthProvider();
    // FUTURE: if (options?.requireAuth && !auth.isAuthenticated()) {
    // FUTURE:   if (options.redirectTo) window.location.href = options.redirectTo;
    // FUTURE:   return;
    // FUTURE: }
    return fn(...args);
  }) as T;
}

/**
 * requiresAuth() — Metadata marker for features that will require auth in the future.
 *
 * Has NO runtime effect now. When auth is enabled, this decorator will enforce
 * authentication on the marked class/property.
 *
 * Usage:
 *   @requiresAuth('Premium tools require login')
 *   class PremiumCalculator { ... }
 */
export function requiresAuth(description?: string): ClassDecorator & PropertyDecorator {
  // Metadata marker - no runtime effect now
  // When auth is enabled, this decorator will enforce authentication
  return (target: unknown, propertyKey?: string | symbol) => {
    // Store metadata for future use
    const key = propertyKey
      ? `${(target as Record<string, unknown>).constructor.name}.${String(propertyKey)}`
      : (target as { name?: string }).name || 'unknown';

    if (typeof window !== 'undefined') {
      const w = window as unknown as Record<string, unknown>;
      const features = (w.__authRequiredFeatures || {}) as Record<string, { description?: string; requireAuth: boolean }>;
      features[key] = { description, requireAuth: true };
      w.__authRequiredFeatures = features;
    }
  };
}
