'use client';

import Link from 'next/link';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { assetPath } from '@/lib/asset-path';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

interface HeroBannerProps {
  badge?: string;
  title: string;
  description: string;
  primaryButton: { text: string; href: string };
  secondaryButton: { text: string; href: string };
  image: string;
  scrollTarget?: string;
  /** 是否铺满第一屏（扣除顶部 4rem 导航栏高度） */
  fullScreen?: boolean;
  /** 自定义遮罩深浅，便于浅色插画保留细节 */
  overlayClassName?: string;
}

/**
 * 日式极简风格大幅 Banner：建筑/空间摄影 + 深色遮罩 + 克制排版
 * 每个页面传入不同 image，保证视觉不重复
 */
export function HeroBanner({
  badge = '职业教育过程管理',
  title,
  description,
  primaryButton,
  secondaryButton,
  image,
  scrollTarget = '#content',
  fullScreen = false,
  overlayClassName = 'bg-slate-950/70',
}: HeroBannerProps) {
  return (
    <section className="relative isolate w-full overflow-hidden bg-slate-900 text-white">
      <div
        className="absolute inset-0 -z-20 bg-cover bg-center"
        style={{ backgroundImage: `url(${assetPath(image)})` }}
        aria-hidden="true"
      />
      <div className={cn('absolute inset-0 -z-10', overlayClassName)} aria-hidden="true" />
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-b from-slate-950/30 via-transparent to-slate-950/60"
        aria-hidden="true"
      />

      <div
        className={cn(
          'container mx-auto flex flex-col items-center justify-center px-4 text-center',
          fullScreen
            ? 'min-h-[calc(100vh-4rem)] py-14 supports-[min-height:100svh]:min-h-[calc(100svh-4rem)]'
            : 'min-h-[540px] py-24 sm:min-h-[600px]'
        )}
      >
        {badge && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Badge
              variant="outline"
              className="rounded-full border-white/30 bg-white/5 px-4 py-1.5 text-[11px] font-medium tracking-[0.2em] text-white/90 backdrop-blur-sm"
            >
              {badge}
            </Badge>
          </motion.div>
        )}

        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-7 max-w-5xl text-4xl font-bold leading-tight tracking-tight text-white drop-shadow-lg sm:text-5xl md:text-6xl"
        >
          {title}
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-6 max-w-3xl"
        >
          <p className="inline-block bg-blue-700/85 px-5 py-2 text-sm leading-8 text-white backdrop-blur-sm sm:text-base">
            {description}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-9 flex flex-wrap items-center justify-center gap-4"
        >
          <Button
            size="lg"
            className="rounded-sm bg-black px-7 font-medium text-white hover:bg-black/85"
            asChild
          >
            <Link href={primaryButton.href}>
              {primaryButton.text}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="rounded-sm border-white/60 bg-transparent px-7 font-medium text-white hover:bg-white/10 hover:text-white"
            asChild
          >
            <Link href={secondaryButton.href}>{secondaryButton.text}</Link>
          </Button>
        </motion.div>
      </div>

      <a
        href={scrollTarget}
        className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 rounded-full p-1 text-white/70 transition-colors hover:text-white"
        aria-label="向下滚动"
      >
        <ChevronDown className="h-6 w-6 animate-bounce" />
      </a>
    </section>
  );
}
