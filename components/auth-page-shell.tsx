'use client';

import { assetPath } from '@/lib/asset-path';

interface AuthPageShellProps {
  badge: string;
  title: string;
  description: string;
  image: string;
  children: React.ReactNode;
}

/** 注册 / 找回密码页面共用的日式极简大图 Banner + 居中表单容器 */
export function AuthPageShell({
  badge,
  title,
  description,
  image,
  children,
}: AuthPageShellProps) {
  return (
    <div className="flex flex-col">
      <section className="relative isolate w-full overflow-hidden bg-slate-900 text-white">
        <div
          className="absolute inset-0 -z-20 bg-cover bg-center"
          style={{ backgroundImage: `url(${assetPath(image)})` }}
          aria-hidden="true"
        />
        <div className="absolute inset-0 -z-10 bg-slate-950/70" aria-hidden="true" />
        <div className="container mx-auto flex min-h-[260px] flex-col items-center justify-center px-4 py-14 text-center sm:min-h-[300px]">
          <span className="text-[11px] font-medium tracking-[0.24em] text-white/70">
            {badge}
          </span>
          <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">{title}</h1>
          <p className="mt-3 text-sm text-white/80">{description}</p>
        </div>
      </section>

      <section className="bg-muted/20 py-10 sm:py-14">
        <div className="container mx-auto flex justify-center px-4">
          <div className="w-full max-w-[440px] rounded-[12px] border bg-background p-7 shadow-sm sm:p-9">
            {children}
          </div>
        </div>
      </section>
    </div>
  );
}
