'use client';

import * as React from 'react';
import Link from 'next/link';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { HeroBanner } from '@/components/hero-banner';
import {
  Search,
  ChevronDown,
  ChevronRight,
  BookOpen,
  FileText,
  HelpCircle,
  ArrowRight,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';
import { helpDocs, productGroups } from '@/lib/site-data';

export default function Help() {
  const [activeSlug, setActiveSlug] = React.useState(helpDocs[0].slug);
  const [query, setQuery] = React.useState('');
  const [openGroups, setOpenGroups] = React.useState<string[]>(
    productGroups.map((group) => group.name)
  );

  // 支持 /help?doc=slug 与 /help#slug 直达指定文档
  React.useEffect(() => {
    const pick = () => {
      const params = new URLSearchParams(window.location.search);
      const target = params.get('doc') || window.location.hash.replace('#', '');
      if (target && helpDocs.some((doc) => doc.slug === target)) {
        setActiveSlug(target);
      }
    };
    pick();
    window.addEventListener('hashchange', pick);
    return () => window.removeEventListener('hashchange', pick);
  }, []);

  const visibleDocs = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return helpDocs;
    return helpDocs.filter((doc) => {
      const haystack = [
        doc.title,
        doc.product,
        doc.summary,
        ...doc.sections.map((section) => `${section.heading} ${section.body || ''} ${(section.steps || []).join(' ')}`),
        ...(doc.faq || []).map((item) => `${item.q} ${item.a}`),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [query]);

  const currentDoc =
    visibleDocs.find((doc) => doc.slug === activeSlug) || visibleDocs[0];

  const toggleGroup = (name: string) => {
    setOpenGroups((prev) =>
      prev.includes(name) ? prev.filter((item) => item !== name) : [...prev, name]
    );
  };

  return (
    <div className="flex flex-col">
      {/* Hero：日式极简大图 Banner */}
      <HeroBanner
        badge="HELP CENTER"
        title="帮助中心"
        description="按产品查找使用说明，或输入关键词快速定位问题。"
        primaryButton={{ text: "联系我们", href: "/contact" }}
        secondaryButton={{ text: "查看产品", href: "/products" }}
        image="/images/page-help.jpg"
        scrollTarget="#help-search"
      />

      {/* Search */}
      <section id="help-search" className="scroll-mt-20 border-b bg-muted/30 py-10 sm:py-12">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <div className="relative mx-auto max-w-2xl">
              <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="搜索产品、功能或问题，例如：排课、签到、VPN"
                className="h-14 rounded-full bg-background pl-12 pr-4 text-base shadow-sm"
                aria-label="搜索帮助文档"
              />
            </div>
            {query && (
              <p className="mt-3 text-sm text-muted-foreground">
                找到 {visibleDocs.length} 篇相关文档
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Docs layout: left product tree + right article */}
      <section className="py-10">
        <div className="container mx-auto grid gap-8 px-4 lg:grid-cols-[280px_minmax(0,1fr)]">
          {/* Left: product directory tree */}
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <Card className="overflow-hidden p-4">
              <div className="mb-4 flex items-center gap-2 px-1">
                <BookOpen className="h-5 w-5 text-primary" />
                <h2 className="text-base font-semibold">产品目录</h2>
              </div>
              <nav className="space-y-1">
                {productGroups.map((group) => {
                  const groupDocs = visibleDocs.filter((doc) => group.slugs.includes(doc.slug));
                  if (groupDocs.length === 0) return null;
                  const isOpen = openGroups.includes(group.name);
                  return (
                    <div key={group.name}>
                      <button
                        type="button"
                        onClick={() => toggleGroup(group.name)}
                        className="flex w-full items-center justify-between rounded-md px-2 py-2 text-left text-sm font-medium text-foreground hover:bg-accent/50"
                      >
                        <span className="flex items-center gap-2">
                          {isOpen ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                          {group.name}
                        </span>
                        <span className="text-xs text-muted-foreground">{groupDocs.length}</span>
                      </button>
                      {isOpen && (
                        <div className="ml-4 border-l pl-2">
                          {groupDocs.map((doc) => (
                            <button
                              key={doc.slug}
                              type="button"
                              onClick={() => setActiveSlug(doc.slug)}
                              className={cn(
                                'flex w-full items-start gap-2 rounded-md px-2 py-2 text-left text-sm transition-colors',
                                currentDoc?.slug === doc.slug
                                  ? 'bg-primary/10 font-medium text-primary'
                                  : 'text-muted-foreground hover:bg-accent/50 hover:text-foreground'
                              )}
                            >
                              <FileText className="mt-0.5 h-4 w-4 shrink-0" />
                              <span>{doc.product}</span>
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
                {visibleDocs.length === 0 && (
                  <p className="px-2 py-6 text-center text-sm text-muted-foreground">
                    没有匹配的文档
                  </p>
                )}
              </nav>
            </Card>
          </aside>

          {/* Right: help detail */}
          <div>
            {currentDoc ? (
              <motion.div
                key={currentDoc.slug}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
              >
                <Card className="p-6 sm:p-8">
                  <div className="flex flex-wrap items-center gap-3">
                    <Badge variant="secondary">{currentDoc.product}</Badge>
                    <span className="text-sm text-muted-foreground">使用说明</span>
                  </div>
                  <h2 className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl">
                    {currentDoc.title}
                  </h2>
                  <p className="mt-4 leading-7 text-muted-foreground">{currentDoc.summary}</p>

                  {/* In-article table of contents */}
                  <div className="mt-8 rounded-lg border bg-muted/40 p-5">
                    <div className="mb-3 flex items-center gap-2 text-sm font-semibold">
                      <BookOpen className="h-4 w-4 text-primary" />
                      本文目录
                    </div>
                    <div className="flex flex-wrap gap-x-5 gap-y-2">
                      {currentDoc.sections.map((section) => (
                        <a
                          key={section.heading}
                          href={`#section-${currentDoc.slug}-${currentDoc.sections.indexOf(section)}`}
                          className="text-sm text-muted-foreground hover:text-primary hover:underline"
                        >
                          {section.heading}
                        </a>
                      ))}
                    </div>
                  </div>

                  {/* Sections */}
                  <div className="mt-8 space-y-10">
                    {currentDoc.sections.map((section, index) => (
                      <section
                        key={section.heading}
                        id={`section-${currentDoc.slug}-${index}`}
                        className="scroll-mt-24"
                      >
                        <h3 className="mb-3 text-xl font-semibold tracking-tight">
                          {section.heading}
                        </h3>
                        {section.body && (
                          <p className="leading-8 text-muted-foreground">{section.body}</p>
                        )}
                        {section.steps && (
                          <ul className="mt-3 space-y-2.5">
                            {section.steps.map((step, stepIndex) => (
                              <li
                                key={step}
                                className="flex gap-3 rounded-md border bg-background/60 p-3 text-sm leading-7"
                              >
                                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                                  {stepIndex + 1}
                                </span>
                                <span className="text-foreground/80">{step}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </section>
                    ))}
                  </div>

                  {/* FAQ */}
                  {currentDoc.faq && currentDoc.faq.length > 0 && (
                    <div className="mt-12 border-t pt-8">
                      <div className="mb-5 flex items-center gap-2">
                        <HelpCircle className="h-5 w-5 text-primary" />
                        <h3 className="text-xl font-semibold">常见问题</h3>
                      </div>
                      <div className="space-y-4">
                        {currentDoc.faq.map((item) => (
                          <div key={item.q} className="rounded-lg bg-muted/40 p-4">
                            <p className="font-medium">{item.q}</p>
                            <p className="mt-2 text-sm leading-7 text-muted-foreground">{item.a}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t pt-6">
                    <Link href={`/products/${currentDoc.slug}`} className="text-sm text-primary hover:underline">
                      查看对应产品详情 →
                    </Link>
                    <Button size="sm" asChild>
                      <Link href="/contact">
                        仍有问题？联系我们
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                </Card>
              </motion.div>
            ) : (
              <Card className="flex min-h-[400px] flex-col items-center justify-center p-10 text-center">
                <Search className="mb-4 h-10 w-10 text-muted-foreground" />
                <h2 className="text-xl font-semibold">没有找到相关文档</h2>
                <p className="mt-2 text-muted-foreground">试试更短的关键词，或直接联系我们获取帮助。</p>
                <Button className="mt-6" asChild>
                  <Link href="/contact">联系我们</Link>
                </Button>
              </Card>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
