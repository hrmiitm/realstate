export interface AuthUser {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  provider: 'anonymous' | 'google';
}

export interface AuthProvider {
  readonly name: string;
  isAuthenticated(): boolean;
  getUser(): AuthUser | null;
  login?(): Promise<void>;      // only GoogleOAuthProvider implements
  logout?(): Promise<void>;     // only GoogleOAuthProvider implements
  onAuthStateChanged?(callback: (user: AuthUser | null) => void): () => void;
}
