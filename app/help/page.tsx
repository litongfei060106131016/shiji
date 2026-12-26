'use client';

import * as React from 'react';
import Link from 'next/link';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { assetPath } from '@/lib/asset-path';
import { cn } from '@/lib/utils';
import {
  Search,
  ChevronRight,
  ChevronDown,
  HelpCircle,
  ArrowRight,
  FileText,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { getHelpDoc, products } from '@/lib/site-data';

// 产品选择条的展示顺序与简称（与原型草图一致：教务系统在前）
const productOrder = [
  'teaching-affairs',
  'course-archive',
  'document-review',
  'lab-booking',
  'easy-intern',
  'assistant-dean',
  'moral-education',
  'teacher-ethics',
  'repair-reporting',
  'hr-management',
];

const productShortNames: Record<string, string> = {
  'teaching-affairs': '教务系统',
  'course-archive': '课程档案系统',
  'document-review': '文件评审系统',
  'lab-booking': '实验室预约系统',
  'easy-intern': '实习管理系统',
  'assistant-dean': '院长助手',
  'moral-education': '学生德育系统',
  'teacher-ethics': '师德师风系统',
  'repair-reporting': '校园报修系统',
  'hr-management': '人力资源系统',
};

const helpProducts = productOrder
  .map((slug) => products.find((p) => p.slug === slug))
  .filter((p): p is (typeof products)[number] => Boolean(p));

/** 关键词高亮：用于右侧帮助内容搜索 */
function Highlight({ text, keyword }: { text: string; keyword: string }) {
  const q = keyword.trim();
  if (!q) return <>{text}</>;
  const parts = text.split(new RegExp(`(${q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi'));
  return (
    <>
      {parts.map((part, index) =>
        part.toLowerCase() === q.toLowerCase() ? (
          <mark key={index} className="bg-amber-200/80 px-0.5 text-foreground">
            {part}
          </mark>
        ) : (
          <React.Fragment key={index}>{part}</React.Fragment>
        )
      )}
    </>
  );
}

export default function Help() {
  const [selectedSlug, setSelectedSlug] = React.useState(helpProducts[0].slug);
  const [activeSectionIndex, setActiveSectionIndex] = React.useState(0);
  const [featureQuery, setFeatureQuery] = React.useState('');
  const [contentQuery, setContentQuery] = React.useState('');

  // 兼容旧链接 /help?doc=slug 与 /help#slug 直达指定产品
  React.useEffect(() => {
    const pick = () => {
      const params = new URLSearchParams(window.location.search);
      const target =
        params.get('product') || params.get('doc') || window.location.hash.replace('#', '');
      if (target && helpProducts.some((p) => p.slug === target)) {
        setSelectedSlug(target);
        setActiveSectionIndex(0);
      }
    };
    pick();
    window.addEventListener('hashchange', pick);
    return () => window.removeEventListener('hashchange', pick);
  }, []);

  const currentProduct = helpProducts.find((p) => p.slug === selectedSlug) || helpProducts[0];
  const doc = getHelpDoc(selectedSlug) || getHelpDoc(helpProducts[0].slug)!;
  const shortName = productShortNames[selectedSlug] || currentProduct.name;

  // 左侧功能目录：按当前产品的帮助章节生成，可按「搜索功能」过滤
  const visibleSections = React.useMemo(() => {
    const q = featureQuery.trim().toLowerCase();
    return doc.sections
      .map((section, index) => ({ ...section, index }))
      .filter((section) => {
        if (!q) return true;
        return `${section.heading} ${section.body || ''} ${(section.steps || []).join(' ')}`
          .toLowerCase()
          .includes(q);
      });
  }, [doc, featureQuery]);

  // 右侧详情：按「搜索内容」过滤章节并高亮关键词
  const detailSections = React.useMemo(() => {
    const q = contentQuery.trim().toLowerCase();
    if (!q) return doc.sections;
    return doc.sections.filter((section) =>
      `${section.heading} ${section.body || ''} ${(section.steps || []).join(' ')}`
        .toLowerCase()
        .includes(q)
    );
  }, [doc, contentQuery]);

  const activeSection = doc.sections[activeSectionIndex];

  const selectProduct = (slug: string) => {
    setSelectedSlug(slug);
    setActiveSectionIndex(0);
    setFeatureQuery('');
    setContentQuery('');
  };

  const scrollToSection = (index: number) => {
    setActiveSectionIndex(index);
    const el = document.getElementById(`help-section-${doc.slug}-${index}`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="flex flex-col">
      {/* 大标题区：沿用全站日式极简大图风格 */}
      <section className="relative isolate w-full overflow-hidden bg-slate-900 text-white">
        <div
          className="absolute inset-0 -z-20 bg-cover bg-center"
          style={{ backgroundImage: `url(${assetPath('/images/page-help.jpg')})` }}
          aria-hidden="true"
        />
        <div className="absolute inset-0 -z-10 bg-slate-950/70" aria-hidden="true" />
        <div className="container mx-auto flex min-h-[300px] flex-col items-center justify-center px-4 py-16 text-center sm:min-h-[340px]">
          <span className="text-[11px] font-medium tracking-[0.24em] text-white/70">
            HELP CENTER
          </span>
          <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">帮助中心</h1>
          <p className="mt-4 text-sm text-white/80 sm:text-base">
            按产品查找使用说明、常见问题与最佳实践
          </p>
        </div>
      </section>

      {/* 产品选择：选中后下方切换为对应产品的功能目录与帮助详情 */}
      <section className="border-b bg-muted/40" aria-label="选择产品">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-2 overflow-x-auto py-4">
            {helpProducts.map((product) => {
              const name = productShortNames[product.slug] || product.name;
              const isSelected = product.slug === selectedSlug;
              return (
                <button
                  key={product.slug}
                  type="button"
                  onClick={() => selectProduct(product.slug)}
                  className={cn(
                    'shrink-0 rounded-sm border px-4 py-2 text-sm font-medium transition-colors',
                    isSelected
                      ? 'border-foreground bg-foreground text-background'
                      : 'border-border bg-background text-muted-foreground hover:border-foreground/40 hover:text-foreground'
                  )}
                >
                  {name}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 左右结构：左侧功能目录 + 右侧产品帮助详情 */}
      <section id="help-content" className="bg-muted/20 py-8 sm:py-10">
        <div className="container mx-auto px-4">
          <div className="grid overflow-hidden rounded-sm border bg-background lg:grid-cols-[300px_minmax(0,1fr)]">
            {/* 左侧：功能目录 */}
            <aside className="flex flex-col border-b lg:border-b-0 lg:border-r">
              <div className="border-b p-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    value={featureQuery}
                    onChange={(event) => setFeatureQuery(event.target.value)}
                    placeholder="搜索功能"
                    className="h-10 rounded-sm bg-muted/40 pl-9 text-sm"
                    aria-label="搜索功能目录"
                  />
                </div>
              </div>
              <nav className="max-h-[680px] flex-1 overflow-y-auto p-3" aria-label="功能目录">
                {visibleSections.length > 0 ? (
                  <ul className="space-y-1">
                    {visibleSections.map((section) => {
                      const isActive = section.index === activeSectionIndex;
                      return (
                        <li key={section.heading}>
                          <button
                            type="button"
                            onClick={() => scrollToSection(section.index)}
                            className={cn(
                              'flex w-full items-center gap-2 rounded-sm px-3 py-2.5 text-left text-sm transition-colors',
                              isActive
                                ? 'bg-primary/10 font-medium text-primary'
                                : 'text-muted-foreground hover:bg-muted/60 hover:text-foreground'
                            )}
                          >
                            <FileText className="h-4 w-4 shrink-0" />
                            <span className="truncate">
                              <Highlight text={section.heading} keyword={featureQuery} />
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                ) : (
                  <p className="px-3 py-8 text-center text-sm text-muted-foreground">
                    没有匹配的功能
                  </p>
                )}
              </nav>
            </aside>

            {/* 右侧：帮助详情 */}
            <div className="flex min-w-0 flex-col">
              {/* 顶部栏：面包屑 + 搜索内容 */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b bg-muted/20 px-5 py-3 sm:px-8">
                <nav className="flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground" aria-label="面包屑">
                  <Link href="/" className="hover:text-foreground">
                    首页
                  </Link>
                  <ChevronRight className="h-3.5 w-3.5" />
                  <Link href="/help" className="hover:text-foreground">
                    帮助中心
                  </Link>
                  <ChevronRight className="h-3.5 w-3.5" />
                  <span className="text-foreground">{shortName}</span>
                  {activeSection && (
                    <>
                      <ChevronRight className="h-3.5 w-3.5" />
                      <span className="max-w-[220px] truncate text-foreground">
                        {activeSection.heading}
                      </span>
                    </>
                  )}
                </nav>
                <div className="relative w-full sm:w-56">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    value={contentQuery}
                    onChange={(event) => setContentQuery(event.target.value)}
                    placeholder="搜索内容"
                    className="h-9 rounded-sm bg-background pl-9 text-sm"
                    aria-label="搜索帮助内容"
                  />
                </div>
              </div>

              {/* 详情正文 */}
              <div className="max-h-[680px] overflow-y-auto p-6 sm:p-8">
                <motion.div
                  key={selectedSlug}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <p className="text-xs font-medium tracking-[0.18em] text-primary">
                    {currentProduct.category}
                  </p>
                  <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
                    <Highlight text={doc.title} keyword={contentQuery} />
                  </h2>
                  <p className="mt-4 leading-7 text-muted-foreground">
                    <Highlight text={doc.summary} keyword={contentQuery} />
                  </p>

                  <div className="mt-8 space-y-9">
                    {detailSections.length > 0 ? (
                      detailSections.map((section) => {
                        const index = doc.sections.findIndex((s) => s.heading === section.heading);
                        return (
                          <section
                            key={section.heading}
                            id={`help-section-${doc.slug}-${index}`}
                            className="scroll-mt-6"
                          >
                            <h3 className="mb-3 flex items-center gap-2 text-lg font-semibold tracking-tight">
                              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-sm bg-primary/10 text-xs font-semibold text-primary">
                                {index + 1}
                              </span>
                              <Highlight text={section.heading} keyword={contentQuery} />
                            </h3>
                            {section.body && (
                              <p className="leading-8 text-muted-foreground">
                                <Highlight text={section.body} keyword={contentQuery} />
                              </p>
                            )}
                            {section.steps && (
                              <ul className="mt-3 space-y-2">
                                {section.steps.map((step) => (
                                  <li
                                    key={step}
                                    className="rounded-sm border bg-muted/20 px-4 py-2.5 text-sm leading-7 text-foreground/80"
                                  >
                                    <Highlight text={step} keyword={contentQuery} />
                                  </li>
                                ))}
                              </ul>
                            )}
                          </section>
                        );
                      })
                    ) : (
                      <p className="py-8 text-center text-sm text-muted-foreground">
                        没有找到包含「{contentQuery}」的帮助内容
                      </p>
                    )}
                  </div>

                  {/* 常见问题 */}
                  {doc.faq && doc.faq.length > 0 && !contentQuery && (
                    <div className="mt-10 border-t pt-8">
                      <div className="mb-4 flex items-center gap-2">
                        <HelpCircle className="h-5 w-5 text-primary" />
                        <h3 className="text-lg font-semibold">常见问题</h3>
                      </div>
                      <div className="space-y-3">
                        {doc.faq.map((item) => (
                          <div key={item.q} className="rounded-sm bg-muted/40 p-4">
                            <p className="font-medium">{item.q}</p>
                            <p className="mt-2 text-sm leading-7 text-muted-foreground">{item.a}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t pt-6">
                    <Link
                      href={`/products/${currentProduct.slug}`}
                      className="text-sm text-primary hover:underline"
                    >
                      查看「{currentProduct.name}」产品详情 →
                    </Link>
                    <Button size="sm" variant="outline" asChild>
                      <Link href="/contact">
                        仍有问题？联系我们
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>

          {/* 折叠目录提示（仅移动端无需，保留统一结构） */}
          <p className="mt-4 flex items-center gap-1.5 text-xs text-muted-foreground">
            <ChevronDown className="h-3.5 w-3.5" />
            点击上方产品标签切换帮助文档，点击左侧功能目录可快速定位章节。
          </p>
        </div>
      </section>
    </div>
  );
}
