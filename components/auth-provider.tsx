'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import { LoginModal } from '@/components/login-modal';

interface AuthContextValue {
  loggedIn: boolean;
  username: string;
  openLogin: (redirectTo?: string) => void;
  login: (name: string, remember?: boolean) => void;
  logout: () => void;
}

const AuthContext = React.createContext<AuthContextValue | null>(null);

export function useAuth() {
  const ctx = React.useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}

/**
 * 全局登录状态与登录弹窗控制（静态站点演示：状态保存在浏览器本地）
 */
export function AuthProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [loggedIn, setLoggedIn] = React.useState(false);
  const [username, setUsername] = React.useState('');
  const [modalOpen, setModalOpen] = React.useState(false);
  const redirectRef = React.useRef<string | undefined>(undefined);

  React.useEffect(() => {
    try {
      setLoggedIn(window.localStorage.getItem('sjcode_logged_in') === '1');
      setUsername(window.localStorage.getItem('sjcode_username') || '');
    } catch {
      // 忽略隐私模式下的本地存储异常
    }
  }, []);

  const login = React.useCallback((name: string, remember = false) => {
    setLoggedIn(true);
    setUsername(name);
    try {
      window.localStorage.setItem('sjcode_logged_in', '1');
      window.localStorage.setItem('sjcode_username', name);
      if (remember) {
        window.localStorage.setItem('sjcode_remembered_user', name);
      } else {
        window.localStorage.removeItem('sjcode_remembered_user');
      }
    } catch {
      // 忽略本地存储异常
    }
  }, []);

  const logout = React.useCallback(() => {
    setLoggedIn(false);
    setUsername('');
    try {
      window.localStorage.removeItem('sjcode_logged_in');
      window.localStorage.removeItem('sjcode_username');
      window.localStorage.removeItem('sjcode_remembered_user');
    } catch {
      // 忽略本地存储异常
    }
  }, []);

  const openLogin = React.useCallback((redirectTo?: string) => {
    redirectRef.current = redirectTo;
    setModalOpen(true);
  }, []);

  const handleSuccess = React.useCallback(
    (name: string, remember: boolean) => {
      login(name, remember);
      setModalOpen(false);
      if (redirectRef.current) {
        router.push(redirectRef.current);
        redirectRef.current = undefined;
      }
    },
    [login, router]
  );

  const value = React.useMemo(
    () => ({ loggedIn, username, openLogin, login, logout }),
    [loggedIn, username, openLogin, login, logout]
  );

  return (
    <AuthContext.Provider value={value}>
      {children}
      <LoginModal
        open={modalOpen}
        onOpenChange={setModalOpen}
        onSuccess={handleSuccess}
      />
    </AuthContext.Provider>
  );
}
