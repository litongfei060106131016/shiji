'use client';

import * as React from 'react';
import Link from 'next/link';
import { X } from 'lucide-react';
import { SlideUnlock } from '@/components/slide-unlock';
import { DEMO_PASSWORD, DEMO_USERNAME } from '@/lib/demo-auth';

interface LoginModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess: (username: string, remember: boolean) => void;
}

/**
 * 帮助中心登录请求弹窗：半透明遮罩 + 圆角白色卡片 + 滑动解锁
 */
export function LoginModal({ open, onOpenChange, onSuccess }: LoginModalProps) {
  const [username, setUsername] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [remember, setRemember] = React.useState(false);
  const [unlocked, setUnlocked] = React.useState(false);
  const [error, setError] = React.useState('');

  React.useEffect(() => {
    if (open) {
      const savedName =
        typeof window !== 'undefined' ? window.localStorage.getItem('sjcode_remembered_user') || '' : '';
      if (savedName) {
        setUsername(savedName);
        setPassword('');
        setRemember(true);
      } else {
        // 默认填入演示账号密码，方便直接登录体验帮助中心
        setUsername(DEMO_USERNAME);
        setPassword(DEMO_PASSWORD);
        setRemember(true);
      }
      setUnlocked(false);
      setError('');
    }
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

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!unlocked) {
      setError('请先向右滑动完成解锁验证');
      return;
    }
    if (!username.trim() || !password.trim()) {
      setError('请输入用户名和密码');
      return;
    }
    setError('');
    onSuccess(username.trim(), remember);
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

        <form onSubmit={handleSubmit} className="mt-9 space-y-3.5">
          <input
            type="text"
            value={username}
            onChange={(event) => {
              setUsername(event.target.value);
              if (error) setError('');
            }}
            placeholder="用户名"
            autoComplete="username"
            aria-label="用户名"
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
            记住密码
          </label>

          {error && <p className="text-center text-xs text-red-500">{error}</p>}

          <button
            type="submit"
            className="h-10 w-full rounded-[5px] bg-[#2f70f0] text-sm font-medium text-white transition-colors hover:bg-[#285fd0]"
          >
            登录
          </button>
        </form>

        <button
          type="button"
          onClick={() => {
            setUsername(DEMO_USERNAME);
            setPassword(DEMO_PASSWORD);
            setError('');
          }}
          className="mt-4 w-full text-center text-[11px] text-neutral-400 transition-colors hover:text-[#2f70f0]"
        >
          演示账号：{DEMO_USERNAME} / {DEMO_PASSWORD}（点击填入）
        </button>

        <div className="mt-4 flex items-center justify-between text-xs text-neutral-600">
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
