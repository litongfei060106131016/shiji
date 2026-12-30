'use client';

import * as React from 'react';
import Link from 'next/link';
import { X } from 'lucide-react';
import { SlideUnlock } from '@/components/slide-unlock';
import { cloud } from '@/lib/cloud';
import { formatAuthError } from '@/lib/auth-error';
import { DEMO_PASSWORD, DEMO_USERNAME, isDemoCredentials } from '@/lib/demo-auth';

interface LoginModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onDemoLogin: () => void;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^1\d{10}$/;

/**
 * 帮助中心登录弹窗：半透明遮罩 + 圆角白色卡片 + 滑动解锁
 * 永久默认演示账号 admin / 123456 可直接登录；真实邮箱/手机号账号同样走云端认证。
 */
export function LoginModal({ open, onOpenChange, onDemoLogin }: LoginModalProps) {
  const [account, setAccount] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [remember, setRemember] = React.useState(false);
  const [unlocked, setUnlocked] = React.useState(false);
  const [submitting, setSubmitting] = React.useState(false);
  const [error, setError] = React.useState('');

  React.useEffect(() => {
    if (!open) return;
    const saved = window.localStorage.getItem('sjcode_last_account');
    setAccount(saved || DEMO_USERNAME);
    setPassword(DEMO_PASSWORD);
    setRemember(Boolean(saved));
    setUnlocked(false);
    setError('');
  }, [open]);

  React.useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onOpenChange(false);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onOpenChange]);

  if (!open) return null;

  const fillDemo = () => {
    setAccount(DEMO_USERNAME);
    setPassword(DEMO_PASSWORD);
    setError('');
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!unlocked) {
      setError('请先向右滑动完成解锁验证');
      return;
    }
    const identifier = account.trim().replace(/[\s-]/g, '');
    if (!identifier || !password.trim()) {
      setError('请输入邮箱/手机号和密码');
      return;
    }

    // 永久默认演示账号：本地直接通过，不依赖云端域名校验
    if (isDemoCredentials(identifier, password)) {
      onDemoLogin();
      return;
    }

    setSubmitting(true);
    setError('');
    try {
      const credentials = EMAIL_RE.test(identifier)
        ? { email: identifier, password }
        : PHONE_RE.test(identifier)
          ? { phone: identifier, password }
          : null;
      if (!credentials) {
        setError('请输入有效的邮箱或 11 位手机号，或使用下方演示账号');
        return;
      }

      const { error: authError } = await cloud.auth.signInWithPassword(credentials);
      if (authError) {
        setError(formatAuthError(authError, '登录失败，请检查账号和密码'));
        return;
      }

      if (remember) {
        window.localStorage.setItem('sjcode_last_account', identifier);
      } else {
        window.localStorage.removeItem('sjcode_last_account');
      }
    } catch {
      setError('登录请求异常，请稍后重试');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/55 px-4 py-6 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="login-modal-title"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onOpenChange(false);
      }}
    >
      <div className="relative w-full max-w-[360px] rounded-[28px] bg-white px-8 pb-9 pt-11 text-neutral-900 shadow-2xl">
        <button
          type="button"
          onClick={() => onOpenChange(false)}
          aria-label="关闭登录窗口"
          className="absolute right-5 top-5 rounded-full p-1 text-neutral-300 transition-colors hover:bg-neutral-100 hover:text-neutral-600"
        >
          <X className="h-4 w-4" />
        </button>

        <h2 id="login-modal-title" className="text-center text-[26px] font-normal tracking-wide">
          用户登陆
        </h2>

        <button
          type="button"
          onClick={fillDemo}
          className="mt-4 w-full rounded-md border border-blue-100 bg-blue-50/80 px-3 py-2 text-center text-[11px] leading-5 text-blue-700 transition-colors hover:bg-blue-100/70"
        >
          默认演示账号：{DEMO_USERNAME} / {DEMO_PASSWORD}（永久有效，点击填入）
        </button>

        <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
          <input
            type="text"
            value={account}
            onChange={(event) => {
              setAccount(event.target.value);
              if (error) setError('');
            }}
            placeholder="邮箱 / 手机号 / 演示账号"
            autoComplete="username"
            aria-label="邮箱或手机号"
            className="h-10 w-full rounded-[5px] border border-[#e2e4e8] bg-white px-3.5 text-sm text-neutral-900 placeholder:text-neutral-400 outline-none transition-colors focus:border-[#2f70f0] focus:ring-1 focus:ring-[#2f70f0]/30"
          />
          <input
            type="password"
            value={password}
            onChange={(event) => {
              setPassword(event.target.value);
              if (error) setError('');
            }}
            placeholder="密码"
            autoComplete="current-password"
            aria-label="密码"
            className="h-10 w-full rounded-[5px] border border-[#e2e4e8] bg-white px-3.5 text-sm text-neutral-900 placeholder:text-neutral-400 outline-none transition-colors focus:border-[#2f70f0] focus:ring-1 focus:ring-[#2f70f0]/30"
          />

          <SlideUnlock unlocked={unlocked} onUnlock={() => setUnlocked(true)} />

          <label className="flex cursor-pointer items-center gap-2 pt-0.5 text-xs text-neutral-500">
            <input
              type="checkbox"
              checked={remember}
              onChange={(event) => setRemember(event.target.checked)}
              className="h-3.5 w-3.5 rounded-[3px] border-neutral-300 accent-[#2f70f0]"
            />
            记住账号
          </label>

          {error && <p className="text-center text-xs leading-5 text-red-500">{error}</p>}

          <button
            type="submit"
            disabled={submitting}
            className="h-10 w-full rounded-[5px] bg-[#2f70f0] text-sm font-medium text-white transition-colors hover:bg-[#285fd0] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting ? '登录中…' : '登录'}
          </button>
        </form>

        <div className="mt-6 flex items-center justify-between text-xs text-neutral-600">
          <Link
            href="/register"
            onClick={() => onOpenChange(false)}
            className="transition-colors hover:text-[#2f70f0] hover:underline"
          >
            注册
          </Link>
          <Link
            href="/forgot-password"
            onClick={() => onOpenChange(false)}
            className="transition-colors hover:text-[#2f70f0] hover:underline"
          >
            忘记密码
          </Link>
        </div>
      </div>
    </div>
  );
}
