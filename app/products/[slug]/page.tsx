import { Badge } from '@/components/ui/badge';
import { ArrowRight, CheckCircle2, ChevronRight, Users } from 'lucide-react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CTASection } from '@/components/ui/cta-section';
import { HeroBanner } from '@/components/hero-banner';
import { getProduct, productHeroImages, products } from '@/lib/site-data';
import { assetPath } from '@/lib/asset-path';

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const product = getProduct(slug);
  return {
    title: product ? `${product.name} - 世纪源创` : '产品 - 世纪源创',
    description: product?.short,
  };
}

export default async function ProductDetail({ params }: PageProps) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  return (
    <div className="flex flex-col">
      {/* Breadcrumb */}
      <div className="border-b bg-muted/30">
        <div className="container flex items-center gap-2 py-4 text-sm text-muted-foreground">
          <Link href="/" className="hover:text-primary">首页</Link>
          <ChevronRight className="h-3 w-3" />
          <Link href="/products" className="hover:text-primary">产品</Link>
          <ChevronRight className="h-3 w-3" />
          <span className="text-foreground">{product.name}</span>
        </div>
      </div>

      {/* Hero：日式极简大图 Banner，每个产品使用不同背景 */}
      <HeroBanner
        badge={product.category}
        title={product.name}
        description={product.short}
        primaryButton={{ text: '咨询该产品', href: '/contact' }}
        secondaryButton={{ text: '查看帮助', href: `/help#${product.slug}` }}
        image={productHeroImages[product.slug] || '/images/page-products.jpg'}
        scrollTarget="#product-intro"
      />

      {/* Intro */}
      <section id="product-intro" className="scroll-mt-20 bg-muted/50 py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl">
            <h2 className="mb-6 text-3xl font-bold tracking-tight">产品概述</h2>
            <p className="text-lg leading-8 text-muted-foreground">{product.intro}</p>
            <div className="mt-8 flex flex-wrap gap-2">
              {product.tags.map((tag) => (
                <Badge key={tag} variant="secondary" className="text-xs">{tag}</Badge>
              ))}
            </div>
            <div className="mt-8 overflow-hidden rounded-sm border bg-background">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={assetPath(product.image)} alt={`${product.name} 产品界面`} className="h-auto w-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="mb-10 text-center">
            <h2 className="mb-3 text-3xl font-bold tracking-tight">主要功能</h2>
            <p className="mx-auto max-w-2xl text-muted-foreground">
              {product.name}围绕院校实际业务场景设计，覆盖以下核心能力。
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {product.features.map((feature, index) => (
              <div key={feature.title} className="rounded-lg border bg-background p-6 shadow-sm transition-all hover:shadow-md">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <CheckCircle2 className="h-5 w-5" />
                </div>
                <h3 className="mb-2 text-lg font-semibold">
                  <span className="mr-2 text-muted-foreground">{String(index + 1).padStart(2, '0')}</span>
                  {feature.title}
                </h3>
                <p className="text-sm leading-7 text-muted-foreground">{feature.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Clients */}
      <section className="bg-muted/30 py-12">
        <div className="container mx-auto flex max-w-4xl flex-col gap-4 px-4 sm:flex-row sm:items-center">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            <Users className="h-6 w-6" />
          </div>
          <div>
            <h2 className="text-lg font-semibold">适用对象</h2>
            <p className="mt-1 text-muted-foreground">{product.clients}</p>
          </div>
        </div>
      </section>

      <CTASection
        heading="需要了解产品的部署与使用？"
        description="前往帮助中心查看使用说明，或直接联系我们获取针对您院校的方案。"
        primaryButton={{
          text: '查看帮助文档',
          url: '/help',
          icon: <ArrowRight className="h-4 w-4" />,
        }}
        secondaryButton={{ text: '联系我们', url: '/contact' }}
      />
    </div>
  );
}
