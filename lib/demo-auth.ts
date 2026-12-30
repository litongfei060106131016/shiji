/**
 * 永久默认演示账号（用户明确要求保留，请勿删除）
 * 用于帮助中心 / 后台的本地快速登录演示；真实邮箱、手机号注册登录不受影响。
 */
export const DEMO_USERNAME = 'admin';
export const DEMO_PASSWORD = '123456';
export const DEMO_DISPLAY_NAME = '管理员（演示）';
export const DEMO_STORAGE_KEY = 'sjcode_demo_session';

export interface DemoSession {
  username: string;
  loginAt: string;
}

export function isDemoCredentials(account: string, password: string): boolean {
  return (
    account.trim().toLowerCase() === DEMO_USERNAME.toLowerCase() &&
    password === DEMO_PASSWORD
  );
}

export function readDemoSession(): DemoSession | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(DEMO_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<DemoSession>;
    if (!parsed || parsed.username !== DEMO_USERNAME) return null;
    return {
      username: DEMO_USERNAME,
      loginAt: parsed.loginAt || new Date().toISOString(),
    };
  } catch {
    return null;
  }
}

export function writeDemoSession(): DemoSession {
  const session: DemoSession = {
    username: DEMO_USERNAME,
    loginAt: new Date().toISOString(),
  };
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(DEMO_STORAGE_KEY, JSON.stringify(session));
    } catch {
      // 隐私模式下 localStorage 不可写，仍允许本次会话登录
    }
  }
  return session;
}

export function clearDemoSession(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(DEMO_STORAGE_KEY);
  } catch {
    // 忽略存储异常
  }
}
