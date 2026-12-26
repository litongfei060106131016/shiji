'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import { AuthPageShell } from '@/components/auth-page-shell';
import { useAuth } from '@/components/auth-provider';
import { cloud } from '@/lib/cloud';
import { formatAuthError } from '@/lib/auth-error';

type RegisterMode = 'phone' | 'email';

interface PendingOtp {
  mode: RegisterMode;
  account: string;
  verificationId: string;
  isExistingUser: boolean;
}

export default function RegisterPage() {
  const router = useRouter();
  const { openLogin } = useAuth();
  const [mode, setMode] = React.useState<RegisterMode>('phone');
  const [account, setAccount] = React.useState('');
  const [code, setCode] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [confirmPassword, setConfirmPassword] = React.useState('');
  const [agreed, setAgreed] = React.useState(false);
  const [pendingOtp, setPendingOtp] = React.useState<PendingOtp | null>(null);
  const [countdown, setCountdown] = React.useState(0);
  const [sending, setSending] = React.useState(false);
  const [submitting, setSubmitting] = React.useState(false);
  const [message, setMessage] = React.useState('');
  const [error, setError] = React.useState('');

  React.useEffect(() => {
    if (countdown <= 0) return;
    const timer = window.setTimeout(() => setCountdown((n) => n - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [countdown]);

  const switchMode = (next: RegisterMode) => {
    setMode(next);
    setAccount('');
    setCode('');
    setPendingOtp(null);
    setCountdown(0);
    setMessage('');
    setError('');
  };

  const sendCode = async () => {
    setError('');
    setMessage('');
    const value = account.trim();
    if (mode === 'phone') {
      if (!/^1\d{10}$/.test(value)) {
        setError('请输入正确的 11 位手机号');
        return;
      }
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      setError('请输入正确的邮箱地址');
      return;
    }

    setSending(true);
    try {
      const sent = await cloud.auth.sendOtp(
        mode === 'phone' ? { phone: value } : { email: value }
      );
      if (sent.error) {
        setError(formatAuthError(sent.error, '验证码发送失败，请稍后重试'));
        return;
      }
      setPendingOtp({ mode, account: value, ...sent.data });
      setCountdown(60);
      setMessage(
        mode === 'phone'
          ? `短信验证码已发送至 ${value}，请查收短信`
          : `邮件验证码已发送至 ${value}，请查收邮箱`
      );
    } catch {
      setError('验证码发送异常，请稍后重试');
    } finally {
      setSending(false);
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');
    const value = account.trim();
    const pending = pendingOtp;
    if (!pending || pending.account !== value || pending.mode !== mode) {
      setError('请先获取当前账号的验证码');
      return;
    }
    if (!code.trim()) {
      setError('请输入收到的验证码');
      return;
    }
    if (password.length < 6) {
      setError('密码长度不能少于 6 位');
      return;
    }
    if (password !== confirmPassword) {
      setError('两次输入的密码不一致');
      return;
    }
    if (!agreed) {
      setError('请阅读并同意用户协议与隐私政策');
      return;
    }

    // 已存在账号直接引导登录，不在注册流程中暴露账号状态
    if (pending.isExistingUser) {
      openLogin('/help');
      return;
    }

    setSubmitting(true);
    try {
      const identifier = pending.mode === 'phone' ? { phone: pending.account } : { email: pending.account };
      const { error: verifyError } = await cloud.auth.verifyOtp({
        ...identifier,
        verificationId: pending.verificationId,
        isExistingUser: pending.isExistingUser,
        token: code.trim(),
        password: pending.isExistingUser ? undefined : password,
      });
      if (verifyError) {
        setError(formatAuthError(verifyError, '验证失败，请检查验证码'));
        return;
      }
      setPendingOtp(null);
      router.push('/help');
    } catch {
      setError('注册请求异常，请稍后重试');
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    'h-10 w-full rounded-[5px] border border-[#e2e4e8] bg-background px-3.5 text-sm outline-none transition-colors focus:border-[#2f70f0] focus:ring-1 focus:ring-[#2f70f0]/30';

  return (
    <AuthPageShell
      badge="CREATE ACCOUNT"
      title="注册账号"
      description="支持手机号或邮箱注册，开启职业教育过程管理之旅"
      image="/images/hero-building-2.jpg"
    >
      <div className="grid grid-cols-2 rounded-[6px] bg-muted p-1">
        <button
          type="button"
          onClick={() => switchMode('phone')}
          className={`rounded-[4px] py-2 text-sm font-medium transition-colors ${
            mode === 'phone'
              ? 'bg-background text-foreground shadow-sm'
              : 'text-muted-foreground hover:text-foreground'
          }`}
        >
          手机号注册
        </button>
        <button
          type="button"
          onClick={() => switchMode('email')}
          className={`rounded-[4px] py-2 text-sm font-medium transition-colors ${
            mode === 'email'
              ? 'bg-background text-foreground shadow-sm'
              : 'text-muted-foreground hover:text-foreground'
          }`}
        >
          邮箱注册
        </button>
      </div>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div>
          <label htmlFor="reg-account" className="mb-1.5 block text-xs font-medium text-muted-foreground">
            {mode === 'phone' ? '手机号' : '邮箱地址'}
          </label>
          <div className="flex gap-2">
            <input
              id="reg-account"
              type={mode === 'phone' ? 'tel' : 'email'}
              value={account}
              onChange={(event) => {
                setAccount(event.target.value);
                setPendingOtp(null);
                setError('');
              }}
              placeholder={mode === 'phone' ? '请输入 11 位手机号' : '请输入常用邮箱'}
              className={inputClass}
            />
            <button
              type="button"
              onClick={sendCode}
              disabled={sending || countdown > 0}
              className="h-10 shrink-0 rounded-[5px] border border-[#2f70f0] px-3 text-xs font-medium text-[#2f70f0] transition-colors hover:bg-[#2f70f0]/5 disabled:cursor-not-allowed disabled:border-border disabled:text-muted-foreground"
            >
              {sending ? '发送中…' : countdown > 0 ? `${countdown}s 后重发` : '获取验证码'}
            </button>
          </div>
        </div>

        <div>
          <label htmlFor="reg-code" className="mb-1.5 block text-xs font-medium text-muted-foreground">
            验证码
          </label>
          <input
            id="reg-code"
            type="text"
            inputMode="numeric"
            maxLength={6}
            value={code}
            onChange={(event) => {
              setCode(event.target.value);
              setError('');
            }}
            placeholder="请输入短信 / 邮件中的验证码"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="reg-password" className="mb-1.5 block text-xs font-medium text-muted-foreground">
            设置密码
          </label>
          <input
            id="reg-password"
            type="password"
            value={password}
            onChange={(event) => {
              setPassword(event.target.value);
              setError('');
            }}
            placeholder="至少 6 位密码"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="reg-confirm" className="mb-1.5 block text-xs font-medium text-muted-foreground">
            确认密码
          </label>
          <input
            id="reg-confirm"
            type="password"
            value={confirmPassword}
            onChange={(event) => {
              setConfirmPassword(event.target.value);
              setError('');
            }}
            placeholder="请再次输入密码"
            className={inputClass}
          />
        </div>

        <label className="flex cursor-pointer items-start gap-2 text-xs text-muted-foreground">
          <input
            type="checkbox"
            checked={agreed}
            onChange={(event) => setAgreed(event.target.checked)}
            className="mt-0.5 h-3.5 w-3.5 accent-[#2f70f0]"
          />
          <span>
            我已阅读并同意 <span className="text-[#2f70f0]">《用户协议》</span> 与{' '}
            <span className="text-[#2f70f0]">《隐私政策》</span>
          </span>
        </label>

        {message && (
          <p className="rounded-[5px] bg-blue-50 px-3 py-2 text-xs leading-5 text-[#2f70f0]">
            {message}
          </p>
        )}
        {error && <p className="text-center text-xs leading-5 text-red-500">{error}</p>}

        <button
          type="submit"
          disabled={submitting}
          className="h-10 w-full rounded-[5px] bg-[#2f70f0] text-sm font-medium text-white transition-colors hover:bg-[#285fd0] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting ? '注册中…' : '立即注册'}
        </button>
      </form>

      <div className="mt-6 flex items-center justify-center gap-1 text-xs text-muted-foreground">
        <span>已有账号？</span>
        <button
          type="button"
          onClick={() => openLogin('/help')}
          className="font-medium text-[#2f70f0] hover:underline"
        >
          立即登录
        </button>
      </div>
    </AuthPageShell>
  );
}
