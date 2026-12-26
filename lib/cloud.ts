import { createWorkBuddyCloud } from '@tencent-ai/workbuddy-cloud-sdk';

/**
 * 云端认证客户端：使用 workbuddy_cloud_service 激活后返回的 publicConfig。
 * 仅包含可公开的客户端配置；服务端密钥不下发到前端。
 */
export const cloud = createWorkBuddyCloud({
  endpoint: 'https://sjcode-portal.app.workbuddy.host',
  oauthRelayBaseUrl: 'https://www.workbuddy.cn/v2/as/genie-baas/oauth',
  publishableKey: 'wbpk_lpPYkpSNhXhvwLE6bH4wGk_19OmLMHhM2x9ejhR2h70bGqeLzSOnA5u',
});
