import type { CloudError } from '@tencent-ai/workbuddy-cloud-sdk';

/** 将云端认证错误转换成对用户友好的中文提示 */
export function formatAuthError(error: CloudError | null | undefined, fallback = '操作失败，请重试'): string {
  if (!error) return fallback;
  switch (error.kind) {
    case 'unauthenticated':
      return '账号或密码不正确，请检查后重试';
    case 'invalid-request':
      return error.message || '填写的信息不符合要求，请检查后重试';
    case 'rate-limited':
      return '请求过于频繁，请稍后再试';
    case 'credits-exhausted':
      return '服务额度已用完，请联系管理员';
    case 'permission-denied':
      return '当前域名未获得此服务的访问权限，请通过正式站点访问';
    case 'network':
      return '网络异常或服务暂不可用，请检查网络并通过正式站点访问';
    case 'backend-unavailable':
      return '认证服务暂时不可用，请稍后再试';
    default:
      return error.message || fallback;
  }
}
