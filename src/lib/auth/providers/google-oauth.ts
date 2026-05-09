/**
 * GoogleOAuthProvider — STUB for future Google OAuth2 implementation
 *
 * ─────────────────────────────────────────────────────────────────────────────
 * HOW TO SET UP GOOGLE OAUTH2:
 *
 * 1. Install next-auth (the recommended auth library for Next.js):
 *    ```bash
 *    npm install next-auth@4
 *    ```
 *
 * 2. Create Google OAuth2 credentials:
 *    - Go to https://console.cloud.google.com/apis/credentials
 *    - Create a new OAuth 2.0 Client ID
 *    - Add authorized redirect URI: http://localhost:3000/api/auth/callback/google
 *    - For production: https://your-domain.com/api/auth/callback/google
 *
 * 3. Set environment variables in .env.local:
 *    ```
 *    GOOGLE_CLIENT_ID=your-client-id.apps.googleusercontent.com
 *    GOOGLE_CLIENT_SECRET=your-client-secret
 *    NEXTAUTH_SECRET=a-random-secret-at-least-32-chars
 *    NEXTAUTH_URL=http://localhost:3000
 *    ```
 *
 * 4. Create API route at src/app/api/auth/[...nextauth]/route.ts:
 *    ```typescript
 *    import NextAuth from 'next-auth';
 *    import GoogleProvider from 'next-auth/providers/google';
 *
 *    const handler = NextAuth({
 *      providers: [
 *        GoogleProvider({
 *          clientId: process.env.GOOGLE_CLIENT_ID!,
 *          clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
 *        }),
 *      ],
 *      callbacks: {
 *        async jwt({ token, account }) {
 *          if (account) {
 *            token.accessToken = account.access_token;
 *            token.sub = account.providerAccountId;
 *          }
 *          return token;
 *        },
 *        async session({ session, token }) {
 *          session.user.id = token.sub as string;
 *          return session;
 *        },
 *      },
 *    });
 *
 *    export { handler as GET, handler as POST };
 *    ```
 *
 * 5. Uncomment the implementation below and swap in ../index.ts:
 *    Change `new AnonymousProvider()` → `new GoogleOAuthProvider()`
 *
 * ─────────────────────────────────────────────────────────────────────────────
 * NOTE: Since this is a static site (output: 'export'), the NextAuth API route
 * won't work directly. You'll need to:
 *
 * Option A: Deploy the auth API as a separate Cloudflare Worker
 * Option B: Use a client-side-only Google Sign-In (gapi.auth2)
 * Option C: Use Auth0's universal login (works with static sites)
 *
 * The client-side approach (Option B) is simplest for static sites:
 * - Add `<script src="https://accounts.google.com/gsi/client" async defer></script>`
 * - Use google.accounts.id.initialize() and google.accounts.id.prompt()
 * - Decode the JWT token client-side to get user info
 *
 * ─────────────────────────────────────────────────────────────────────────────
 */

import type { AuthProvider, AuthUser } from '../types';

// UNCOMMENT THIS CLASS WHEN READY TO USE GOOGLE OAUTH:
//
// export class GoogleOAuthProvider implements AuthProvider {
//   readonly name = 'google';
//   private user: AuthUser | null = null;
//   private listeners: Array<(user: AuthUser | null) => void> = [];
//
//   constructor() {
//     this.initializeGoogleSignIn();
//   }
//
//   private initializeGoogleSignIn(): void {
//     if (typeof window === 'undefined') return;
//     const checkScript = setInterval(() => {
//       if ((window as any).google?.accounts?.id) {
//         clearInterval(checkScript);
//         (window as any).google.accounts.id.initialize({
//           client_id: process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID!,
//           callback: this.handleCredentialResponse.bind(this),
//           auto_select: false,
//         });
//         const stored = localStorage.getItem('auth_user');
//         if (stored) {
//           try { this.user = JSON.parse(stored); this.notifyListeners(); } catch {}
//         }
//       }
//     }, 100);
//   }
//
//   private handleCredentialResponse(response: any): void {
//     try {
//       const payload = JSON.parse(atob(response.credential.split('.')[1]));
//       this.user = {
//         id: payload.sub, email: payload.email,
//         name: payload.name, avatar: payload.picture, provider: 'google',
//       };
//       localStorage.setItem('auth_user', JSON.stringify(this.user));
//       this.notifyListeners();
//     } catch (error) { console.error('[Auth] Failed to parse credential:', error); }
//   }
//
//   isAuthenticated(): boolean { return this.user !== null; }
//   getUser(): AuthUser | null { return this.user; }
//
//   async login(): Promise<void> {
//     if (typeof window === 'undefined') return;
//     (window as any).google?.accounts?.id?.prompt();
//   }
//
//   async logout(): Promise<void> {
//     this.user = null;
//     localStorage.removeItem('auth_user');
//     (window as any).google?.accounts?.id?.disableAutoSelect();
//     this.notifyListeners();
//   }
//
//   onAuthStateChanged(callback: (user: AuthUser | null) => void): () => void {
//     this.listeners.push(callback);
//     callback(this.user);
//     return () => { this.listeners = this.listeners.filter(l => l !== callback); };
//   }
//
//   private notifyListeners(): void {
//     this.listeners.forEach(l => l(this.user));
//   }
// }

/** Placeholder export — replace with the real class when activating */
export class GoogleOAuthProvider implements AuthProvider {
  readonly name = 'google';

  isAuthenticated(): boolean {
    console.warn(
      '[Auth] GoogleOAuthProvider is a stub. Uncomment the implementation in ' +
      'src/lib/auth/providers/google-oauth.ts to activate.'
    );
    return false;
  }

  getUser(): AuthUser | null {
    return null;
  }
}
