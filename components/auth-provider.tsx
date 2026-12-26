'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import type { CloudSession, CloudUser } from '@tencent-ai/workbuddy-cloud-sdk';
import { cloud } from '@/lib/cloud';
import { LoginModal } from '@/components/login-modal';

interface AuthContextValue {
  loggedIn: boolean;
  user: CloudUser | null;
  displayName: string;
  loading: boolean;
  openLogin: (redirectTo?: string) => void;
  logout: () => Promise<void>;
}

const AuthContext = React.createContext<AuthContextValue | null>(null);

export function useAuth() {
  const ctx = React.useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}

/**
 * 全局真实登录态：由 WorkBuddy Cloud Auth 会话驱动，不再使用本地模拟凭据
 */
export function AuthProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [session, setSession] = React.useState<CloudSession | null>(null);
  const [loading, setLoading] = React.useState(true);
  const [modalOpen, setModalOpen] = React.useState(false);
  const modalOpenRef = React.useRef(false);
  const redirectRef = React.useRef<string | undefined>(undefined);

  React.useEffect(() => {
    modalOpenRef.current = modalOpen;
  }, [modalOpen]);

  React.useEffect(() => {
    let active = true;
    const unsubscribe = cloud.auth.onAuthStateChange((_event, nextSession) => {
      if (!active) return;
      setSession(nextSession);
      setLoading(false);
      if (nextSession && modalOpenRef.current) {
        modalOpenRef.current = false;
        setModalOpen(false);
        if (redirectRef.current) {
          router.push(redirectRef.current);
          redirectRef.current = undefined;
        }
      }
    });

    cloud.auth.getSession().then(({ data, error }) => {
      if (!active) return;
      if (!error) setSession(data);
      setLoading(false);
    });

    return () => {
      active = false;
      unsubscribe();
    };
  }, [router]);

  const openLogin = React.useCallback((redirectTo?: string) => {
    redirectRef.current = redirectTo;
    setModalOpen(true);
  }, []);

  const logout = React.useCallback(async () => {
    const { error } = await cloud.auth.signOut();
    if (!error) {
      setSession(null);
      setModalOpen(false);
    }
  }, []);

  const user = session?.user ?? null;
  const displayName =
    user?.name ||
    user?.email ||
    user?.phone ||
    '用户';

  const value = React.useMemo(
    () => ({
      loggedIn: Boolean(session?.user),
      user,
      displayName,
      loading,
      openLogin,
      logout,
    }),
    [session, user, displayName, loading, openLogin, logout]
  );

  return (
    <AuthContext.Provider value={value}>
      {children}
      <LoginModal open={modalOpen} onOpenChange={setModalOpen} />
    </AuthContext.Provider>
  );
}
