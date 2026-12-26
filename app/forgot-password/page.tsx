'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { CheckCircle2 } from 'lucide-react';
import type { PasswordResetChallenge } from '@tencent-ai/workbuddy-cloud-sdk';
import { AuthPageShell } from '@/components/auth-page-shell';
import { useAuth } from '@/components/auth-provider';
import { cloud } from '@/lib/cloud';
import { formatAuthError } from '@/lib/auth-error';

export default function ForgotPasswordPage() {
  const router = useRouter();
  const { openLogin } = useAuth();
  const [step, setStep] = React.useState<1 | 2 | 3>(1);
  const [email, setEmail] = React.useState('');
  const [code, setCode] = React.useState('');
  const [challenge, setChallenge] = React.useState<PasswordResetChallenge | null>(null);
  const [countdown, setCountdown] = React.useState(0);
  const [sending, setSending] = React.useState(false);
  const [submitting, setSubmitting] = React.useState(false);
  const [newPassword, setNewPassword] = React.useState('');
  const [confirmPassword, setConfirmPassword] = React.useState('');
  const [message, setMessage] = React.useState('');
  const [error, setError] = React.useState('');

  React.useEffect(() => {
    if (countdown <= 0) return;
    const timer = window.setTimeout(() => setCountdown((n) => n - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [countdown]);

  const sendEmailCode = async () => {
    setError('');
    setMessage('');
    const value = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      setError('请输入正确的注册邮箱');
      return;
    }
    setSending(true);
    try {
      const started = await cloud.auth.resetPasswordForEmail(value);
      if (started.error) {
        setError(formatAuthError(started.error, '重置邮件发送失败，请稍后重试'));
        return;
      }
      setChallenge(started.data);
      setCountdown(60);
      setMessage(`重置邮件已发送至 ${value}，请查收邮箱中的验证码`);
    } catch {
      setError('邮件发送异常，请稍后重试');
    } finally {
      setSending(false);
    }
  };

  const verifyCode = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');
    if (!challenge) {
      setError('请先获取邮箱验证码');
      return;
    }
    if (!code.trim()) {
      setError('请输入邮件中的验证码');
      return;
    }
    setStep(2);
  };

  const resetPassword = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');
    if (!challenge) {
      setError('请先获取邮箱验证码');
      setStep(1);
      return;
    }
    if (newPassword.length < 6) {
      setError('新密码长度不能少于 6 位');
      return;
    }
    if (newPassword !== confirmPassword) {
      setError('两次输入的新密码不一致');
      return;
    }

    setSubmitting(true);
    try {
      const completed = await challenge.updateUser({
        nonce: code.trim(),
        password: newPassword,
      });
      if (completed.error) {
        setError(formatAuthError(completed.error, '密码重置失败，请检查验证码'));
        return;
      }
      setStep(3);
    } catch {
      setError('密码重置异常，请稍后重试');
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    'h-10 w-full rounded-[5px] border border-[#e2e4e8] bg-background px-3.5 text-sm outline-none transition-colors focus:border-[#2f70f0] focus:ring-1 focus:ring-[#2f70f0]/30';

  return (
    <AuthPageShell
      badge="RESET PASSWORD"
      title="找回密码"
      description="通过注册邮箱接收验证码，安全重置登录密码"
      image="/images/candidate-sjcode-building.jpg"
    >
      {step < 3 && (
        <div className="mb-6 flex items-center gap-2 text-xs">
          <span
            className={`flex h-6 w-6 items-center justify-center rounded-full ${
              step >= 1 ? 'bg-[#2f70f0] text-white' : 'bg-muted text-muted-foreground'
            }`}
          >
            1
          </span>
          <span className={step === 1 ? 'font-medium text-foreground' : 'text-muted-foreground'}>
            验证邮箱
          </span>
          <span className="mx-2 h-px flex-1 bg-border" />
          <span
            className={`flex h-6 w-6 items-center justify-center rounded-full ${
              step >= 2 ? 'bg-[#2f70f0] text-white' : 'bg-muted text-muted-foreground'
            }`}
          >
            2
          </span>
          <span className={step === 2 ? 'font-medium text-foreground' : 'text-muted-foreground'}>
            重置密码
          </span>
        </div>
      )}

      {step === 1 && (
        <form onSubmit={verifyCode} className="space-y-4">
          <div>
            <label htmlFor="fp-email" className="mb-1.5 block text-xs font-medium text-muted-foreground">
              注册邮箱
            </label>
            <div className="flex gap-2">
              <input
                id="fp-email"
                type="email"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  setChallenge(null);
                  setError('');
                }}
                placeholder="请输入注册时使用的邮箱"
                className={inputClass}
              />
              <button
                type="button"
                onClick={sendEmailCode}
                disabled={sending || countdown > 0}
                className="h-10 shrink-0 rounded-[5px] border border-[#2f70f0] px-3 text-xs font-medium text-[#2f70f0] transition-colors hover:bg-[#2f70f0]/5 disabled:cursor-not-allowed disabled:border-border disabled:text-muted-foreground"
              >
                {sending ? '发送中…' : countdown > 0 ? `${countdown}s 后重发` : '获取验证码'}
              </button>
            </div>
          </div>

          <div>
            <label htmlFor="fp-code" className="mb-1.5 block text-xs font-medium text-muted-foreground">
              邮箱验证码
            </label>
            <input
              id="fp-code"
              type="text"
              inputMode="numeric"
              maxLength={8}
              value={code}
              onChange={(event) => {
                setCode(event.target.value);
                setError('');
              }}
              placeholder="请输入邮件中的验证码"
              className={inputClass}
            />
          </div>

          {message && (
            <p className="rounded-[5px] bg-blue-50 px-3 py-2 text-xs leading-5 text-[#2f70f0]">
              {message}
            </p>
          )}
          {error && <p className="text-center text-xs leading-5 text-red-500">{error}</p>}

          <button
            type="submit"
            className="h-10 w-full rounded-[5px] bg-[#2f70f0] text-sm font-medium text-white transition-colors hover:bg-[#285fd0]"
          >
            下一步
          </button>
        </form>
      )}

      {step === 2 && (
        <form onSubmit={resetPassword} className="space-y-4">
          <p className="rounded-[5px] bg-muted/60 px-3 py-2 text-xs text-muted-foreground">
            邮箱 {email} 已获取重置验证码，请设置新的登录密码
          </p>
          <div>
            <label htmlFor="fp-new" className="mb-1.5 block text-xs font-medium text-muted-foreground">
              新密码
            </label>
            <input
              id="fp-new"
              type="password"
              value={newPassword}
              onChange={(event) => {
                setNewPassword(event.target.value);
                setError('');
              }}
              placeholder="至少 6 位新密码"
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="fp-confirm" className="mb-1.5 block text-xs font-medium text-muted-foreground">
              确认新密码
            </label>
            <input
              id="fp-confirm"
              type="password"
              value={confirmPassword}
              onChange={(event) => {
                setConfirmPassword(event.target.value);
                setError('');
              }}
              placeholder="请再次输入新密码"
              className={inputClass}
            />
          </div>
          {error && <p className="text-center text-xs leading-5 text-red-500">{error}</p>}
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="h-10 w-28 rounded-[5px] border border-border text-sm text-muted-foreground hover:text-foreground"
            >
              上一步
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="h-10 flex-1 rounded-[5px] bg-[#2f70f0] text-sm font-medium text-white transition-colors hover:bg-[#285fd0] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting ? '重置中…' : '重置密码'}
            </button>
          </div>
        </form>
      )}

      {step === 3 && (
        <div className="py-4 text-center">
          <CheckCircle2 className="mx-auto h-11 w-11 text-emerald-500" />
          <h2 className="mt-4 text-lg font-semibold">密码重置成功</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            请使用新密码访问帮助中心，或重新登录确认新密码生效。
          </p>
          <button
            type="button"
            onClick={() => router.push('/help')}
            className="mt-6 h-10 w-full rounded-[5px] bg-[#2f70f0] text-sm font-medium text-white transition-colors hover:bg-[#285fd0]"
          >
            进入帮助中心
          </button>
        </div>
      )}

      <div className="mt-6 flex items-center justify-between text-xs text-muted-foreground">
        <button
          type="button"
          onClick={() => openLogin('/help')}
          className="text-[#2f70f0] hover:underline"
        >
          返回登录
        </button>
        <Link href="/register" className="text-[#2f70f0] hover:underline">
          注册新账号
        </Link>
      </div>
    </AuthPageShell>
  );
}
