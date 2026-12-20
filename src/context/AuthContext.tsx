import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  type ReactNode,
} from 'react';
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db, googleProvider } from '../lib/firebase.ts';
import { BUSINESS_INFO } from '../lib/constants.ts';

interface AuthContextValue {
  user: User | null;
  authReady: boolean;
  isAdmin: boolean;
  adminRole: string | null;
  checkingRole: boolean;
  signInAdmin: () => Promise<void>;
  signOutAdmin: () => Promise<void>;
  authError: string | null;
  clearAuthError: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminRole, setAdminRole] = useState<string | null>(null);
  const [checkingRole, setCheckingRole] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const verifyAdminRole = useCallback(async (currentUser: User | null) => {
    if (!currentUser || !currentUser.emailVerified) {
      setIsAdmin(false);
      setAdminRole(null);
      return;
    }

    setCheckingRole(true);
    try {
      const isOwnerEmail =
        currentUser.email?.toLowerCase() ===
        BUSINESS_INFO.adminOwnerEmail.toLowerCase();

      const adminDocRef = doc(db, 'admin_users', currentUser.uid);
      const snap = await getDoc(adminDocRef);

      if (snap.exists()) {
        const data = snap.data() as { role?: string };
        setIsAdmin(true);
        setAdminRole(data.role || 'admin');
      } else if (isOwnerEmail) {
        // Bootstrap owner record once on first verified owner sign-in
        try {
          await setDoc(adminDocRef, {
            email: currentUser.email,
            role: 'owner',
            display_name: currentUser.displayName || 'Store Owner',
            created_at: serverTimestamp(),
          });
        } catch {
          // Owner access still works via verified email rule
        }
        setIsAdmin(true);
        setAdminRole('owner');
      } else {
        setIsAdmin(false);
        setAdminRole(null);
      }
    } catch {
      const isOwnerEmail =
        currentUser.email?.toLowerCase() ===
        BUSINESS_INFO.adminOwnerEmail.toLowerCase();
      setIsAdmin(isOwnerEmail);
      setAdminRole(isOwnerEmail ? 'owner' : null);
    } finally {
      setCheckingRole(false);
    }
  }, []);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      await verifyAdminRole(nextUser);
      setAuthReady(true);
    });
    return unsub;
  }, [verifyAdminRole]);

  const signInAdmin = useCallback(async () => {
    setAuthError(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : 'Unable to sign in right now.';
      if (msg.includes('popup-closed-by-user')) {
        setAuthError('Sign-in popup was closed before completing login.');
      } else {
        setAuthError('Sign-in failed. Please allow popups and try again.');
      }
    }
  }, []);

  const signOutAdmin = useCallback(async () => {
    setAuthError(null);
    await signOut(auth);
  }, []);

  const clearAuthError = useCallback(() => setAuthError(null), []);

  return (
    <AuthContext.Provider
      value={{
        user,
        authReady,
        isAdmin,
        adminRole,
        checkingRole,
        signInAdmin,
        signOutAdmin,
        authError,
        clearAuthError,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
