'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import { AuthPageShell } from '@/components/auth-page-shell';
import { useAuth } from '@/components/auth-provider';

type RegisterMode = 'phone' | 'email';

const DEMO_CODE = '123456';

export default function RegisterPage() {
  const router = useRouter();
  const { login, openLogin } = useAuth();
  const [mode, setMode] = React.useState<RegisterMode>('phone');
  const [account, setAccount] = React.useState('');
  const [code, setCode] = React.useState('');
  const [username, setUsername] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [confirmPassword, setConfirmPassword] = React.useState('');
  const [agreed, setAgreed] = React.useState(false);
  const [codeSent, setCodeSent] = React.useState(false);
  const [countdown, setCountdown] = React.useState(0);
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
    setCodeSent(false);
    setCountdown(0);
    setMessage('');
    setError('');
  };

  const sendCode = () => {
    setError('');
    setMessage('');
    if (mode === 'phone') {
      if (!/^1[3-9]\d{9}$/.test(account.trim())) {
        setError('请输入正确的 11 位手机号');
        return;
      }
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(account.trim())) {
      setError('请输入正确的邮箱地址');
      return;
    }
    setCodeSent(true);
    setCountdown(60);
    setMessage(
      mode === 'phone'
        ? `短信验证码已发送至 ${account.trim()}（演示环境验证码：${DEMO_CODE}）`
        : `邮件验证码已发送至 ${account.trim()}（演示环境验证码：${DEMO_CODE}）`
    );
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');
    if (!codeSent) {
      setError('请先获取验证码');
      return;
    }
    if (code.trim() !== DEMO_CODE) {
      setError('验证码不正确，请输入演示验证码 123456');
      return;
    }
    if (!username.trim() || username.trim().length < 2) {
      setError('用户名至少 2 个字符');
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

    try {
      const saved = JSON.parse(window.localStorage.getItem('sjcode_accounts') || '[]');
      const next = Array.isArray(saved) ? saved : [];
      next.push({ mode, account: account.trim(), username: username.trim() });
      window.localStorage.setItem('sjcode_accounts', JSON.stringify(next));
    } catch {
      // 忽略本地存储异常
    }

    login(username.trim(), true);
    router.push('/help');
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
                setError('');
              }}
              placeholder={mode === 'phone' ? '请输入 11 位手机号' : '请输入常用邮箱'}
              className={inputClass}
            />
            <button
              type="button"
              onClick={sendCode}
              disabled={countdown > 0}
              className="h-10 shrink-0 rounded-[5px] border border-[#2f70f0] px-3 text-xs font-medium text-[#2f70f0] transition-colors hover:bg-[#2f70f0]/5 disabled:cursor-not-allowed disabled:border-border disabled:text-muted-foreground"
            >
              {countdown > 0 ? `${countdown}s 后重发` : '获取验证码'}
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
            placeholder="请输入 6 位验证码"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="reg-username" className="mb-1.5 block text-xs font-medium text-muted-foreground">
            用户名
          </label>
          <input
            id="reg-username"
            type="text"
            value={username}
            onChange={(event) => {
              setUsername(event.target.value);
              setError('');
            }}
            placeholder="请设置用户名"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="reg-password" className="mb-1.5 block text-xs font-medium text-muted-foreground">
            密码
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
        {error && <p className="text-center text-xs text-red-500">{error}</p>}

        <button
          type="submit"
          className="h-10 w-full rounded-[5px] bg-[#2f70f0] text-sm font-medium text-white transition-colors hover:bg-[#285fd0]"
        >
          立即注册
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
