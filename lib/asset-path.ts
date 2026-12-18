/**
 * 为静态资源路径附加 basePath 前缀，同时支持两种部署：
 * - Cloudflare Pages 根路径部署（NEXT_PUBLIC_BASE_PATH 为空）
 * - GitHub Pages 项目站点部署（NEXT_PUBLIC_BASE_PATH = '/shiji'）
 *
 * 说明：next/link 与 next/router 会自动处理 basePath，
 * 只有原生 <img src>、CSS background-image:url() 等需要手动加前缀。
 */
export function assetPath(path: string): string {
  const base = process.env.NEXT_PUBLIC_BASE_PATH || '';
  if (!base) return path;
  if (path === base || path.startsWith(`${base}/`)) return path;
  return `${base}${path}`;
}
