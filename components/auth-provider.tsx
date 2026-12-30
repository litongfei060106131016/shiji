'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import type { CloudSession, CloudUser } from '@tencent-ai/workbuddy-cloud-sdk';
import { cloud } from '@/lib/cloud';
import { LoginModal } from '@/components/login-modal';
import {
  DEMO_DISPLAY_NAME,
  DEMO_USERNAME,
  clearDemoSession,
  readDemoSession,
  writeDemoSession,
  type DemoSession,
} from '@/lib/demo-auth';

interface AuthContextValue {
  loggedIn: boolean;
  user: CloudUser | null;
  displayName: string;
  loading: boolean;
  openLogin: (redirectTo?: string) => void;
  loginAsDemo: () => void;
  logout: () => Promise<void>;
}

const AuthContext = React.createContext<AuthContextValue | null>(null);

export function useAuth() {
  const ctx = React.useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}

/**
 * 全局登录态：优先云端真实会话，同时永久保留本地演示账号通道（admin / 123456）。
 * 两种方式互不冲突，演示账号登录态持久化在浏览器 localStorage，刷新页面不会掉线。
 */
export function AuthProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [session, setSession] = React.useState<CloudSession | null>(null);
  const [demoSession, setDemoSession] = React.useState<DemoSession | null>(null);
  const [loading, setLoading] = React.useState(true);
  const [modalOpen, setModalOpen] = React.useState(false);
  const modalOpenRef = React.useRef(false);
  const redirectRef = React.useRef<string | undefined>(undefined);

  React.useEffect(() => {
    modalOpenRef.current = modalOpen;
  }, [modalOpen]);

  React.useEffect(() => {
    let active = true;
    setDemoSession(readDemoSession());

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

  const loginAsDemo = React.useCallback(() => {
    setDemoSession(writeDemoSession());
    modalOpenRef.current = false;
    setModalOpen(false);
    if (redirectRef.current) {
      router.push(redirectRef.current);
      redirectRef.current = undefined;
    }
  }, [router]);

  const logout = React.useCallback(async () => {
    clearDemoSession();
    setDemoSession(null);
    try {
      await cloud.auth.signOut();
    } catch {
      // 云端会话可能不存在，仍清除本地演示登录态
    }
    setSession(null);
    modalOpenRef.current = false;
    setModalOpen(false);
  }, []);

  const cloudUser = session?.user ?? null;
  const demoUser: CloudUser | null = demoSession
    ? {
        id: 'demo-admin',
        email: DEMO_USERNAME,
        name: DEMO_DISPLAY_NAME,
        isAnonymous: false,
      }
    : null;
  const user = cloudUser ?? demoUser;
  const displayName = user?.name || user?.email || user?.phone || '用户';

  const value = React.useMemo(
    () => ({
      loggedIn: Boolean(user),
      user,
      displayName,
      loading,
      openLogin,
      loginAsDemo,
      logout,
    }),
    [user, displayName, loading, openLogin, loginAsDemo, logout]
  );

  return (
    <AuthContext.Provider value={value}>
      {children}
      <LoginModal open={modalOpen} onOpenChange={setModalOpen} onDemoLogin={loginAsDemo} />
    </AuthContext.Provider>
  );
}
