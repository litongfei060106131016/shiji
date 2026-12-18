'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { ModeToggle } from '@/components/mode-toggle';
import { assetPath } from '@/lib/asset-path';
import { Menu, X, ChevronRight, BookOpen } from 'lucide-react';
import { motion } from 'framer-motion';

const navigation = [
  { name: '首页', href: '/' },
  { name: '产品', href: '/products' },
  { name: '服务', href: '/services' },
  { name: '帮助', href: '/help' },
  { name: '联系', href: '/contact' },
];

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  const pathname = usePathname();

  React.useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 10;
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [scrolled]);

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full border-b transition-all duration-300',
        scrolled
          ? 'bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 shadow-sm'
          : 'bg-background/90 backdrop-blur-sm'
      )}
    >
      <nav className="container flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center space-x-2 group">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={assetPath('/images/logo.png')}
            alt="世纪源创 Logo"
            className="h-9 w-9 rounded-md object-contain"
          />
          <span className="flex flex-col leading-tight">
            <span className="text-base font-bold text-foreground sm:text-lg">世纪源创</span>
            <span className="hidden text-[10px] text-muted-foreground sm:block">职业教育过程管理</span>
          </span>
        </Link>

        {/* Desktop navigation */}
        <div className="hidden md:flex md:gap-x-1">
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                'relative px-3 py-2 text-sm font-medium transition-colors rounded-md hover:bg-accent/50',
                isActive(item.href)
                  ? 'text-primary'
                  : 'text-muted-foreground hover:text-foreground'
              )}
            >
              {isActive(item.href) && (
                <motion.span
                  className="absolute inset-0 rounded-md bg-primary/10 z-[-1]"
                  layoutId="navbar-active"
                  transition={{ type: 'spring', duration: 0.6 }}
                />
              )}
              <span className="flex items-center gap-1">
                {item.name}
                {item.name === '帮助' && <BookOpen className="h-3.5 w-3.5" />}
              </span>
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <ModeToggle />
          <a
            href="https://book.sjcode.cn/lhPFuUfLvM.php/index/login"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden text-sm font-medium text-muted-foreground transition-colors hover:text-foreground md:inline-flex"
          >
            登录
          </a>
          <Button className="hidden md:inline-flex group rounded-md bg-foreground text-background hover:bg-foreground/90" asChild>
            <Link href="/contact">
              联系我们
              <ChevronRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
          <button
            type="button"
            className="md:hidden rounded-md p-1.5 hover:bg-accent/50 transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <span className="sr-only">切换菜单</span>
            {mobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile navigation */}
      {mobileMenuOpen && (
        <motion.div
          className="md:hidden"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="space-y-1 px-4 pb-5 pt-3">
            {navigation.map((item, index) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.2, delay: index * 0.05 }}
              >
                <Link
                  href={item.href}
                  className={cn(
                    'flex items-center py-2.5 text-base font-medium transition-colors rounded-md px-3',
                    isActive(item.href)
                      ? 'text-primary bg-primary/10'
                      : 'text-muted-foreground hover:text-foreground hover:bg-accent/50'
                  )}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
              </motion.div>
            ))}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: navigation.length * 0.05 }}
            >
              <Button className="mt-4 w-full group" asChild>
                <Link href="/contact">
                  联系我们
                  <ChevronRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
            </motion.div>
          </div>
        </motion.div>
      )}
    </header>
  );
}
