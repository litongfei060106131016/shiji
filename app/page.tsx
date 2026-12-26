import { Button } from '@/components/ui/button';
import {
  Palette,
  Code2,
  Settings2,
  GraduationCap,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import Link from 'next/link';
import { HeroBanner } from '@/components/hero-banner';
import { ServiceCard, ServicesGrid } from '@/components/ui/service-card';
import { ProductCard } from '@/components/ui/product-card';
import { StatsSection } from '@/components/ui/stats-section';
import { CTASection } from '@/components/ui/cta-section';
import { featuredProducts, products, services } from '@/lib/site-data';

const serviceIcons: Record<string, React.ReactNode> = {
  palette: <Palette className="h-6 w-6" />,
  code: <Code2 className="h-6 w-6" />,
  settings: <Settings2 className="h-6 w-6" />,
  graduation: <GraduationCap className="h-6 w-6" />,
};

const stats = [
  { value: '10', label: '款数字化产品' },
  { value: '4', label: '项专业服务' },
  { value: 'WEB+手机', label: '多端协同' },
  { value: '免费', label: '部署 · 调试 · 备份' },
];

export default function Home() {
  const featured = featuredProducts
    .map((slug) => products.find((item) => item.slug === slug))
    .filter((item): item is (typeof products)[number] => Boolean(item));

  return (
    <div className="flex flex-col">
      {/* Hero Section：日式极简大图 Banner */}
      <HeroBanner
        badge="职业教育数字化系列产品"
        title="数字化 — 助力职业教育过程管理"
        description="师德师风系统、实习易系统、学生德育系统、院长助手过程管理系统、校园报修管理系统、教务管理系统、考务管理系统、作业系统、校友系统…"
        primaryButton={{ text: '所有产品', href: '/products' }}
        secondaryButton={{ text: '联系我们', href: '/contact' }}
        image="/images/page-home-focus.png"
        scrollTarget="#home-products"
        fullScreen
        overlayClassName="bg-slate-950/45"
      />

      {/* Our Products */}
      <section id="home-products" className="scroll-mt-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <ServicesGrid title="我们的产品" description="Our Products">
            {featured.map((product, index) => (
              <ProductCard
                key={product.slug}
                index={index}
                title={product.name}
                description={product.short}
                image={product.image}
                tags={product.tags.slice(0, 3)}
                href={`/products/${product.slug}`}
              />
            ))}
          </ServicesGrid>
          <div className="-mt-4 pb-14 text-center">
            <Button variant="outline" size="lg" asChild>
              <Link href="/products">所有产品</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Our Services */}
      <section className="py-4">
        <div className="container mx-auto px-4">
          <ServicesGrid title="我们的服务" description="Our Servers">
            {services.map((service, index) => (
              <ServiceCard
                key={service.title}
                title={service.title}
                description={service.description}
                icon={serviceIcons[service.icon]}
                href="/services"
                actionText="了解更多"
              />
            ))}
          </ServicesGrid>
        </div>
      </section>

      {/* Facts */}
      <StatsSection stats={stats} />

      {/* CTA */}
      <CTASection
        icon={<Sparkles className="h-12 w-12 text-primary" />}
        heading="需要为您的院校定制数字化方案？"
        description="我们的产品经理可以为您详细介绍产品，也可以根据院校的实际需求进行定制设计与开发。"
        primaryButton={{
          text: '联系我们',
          url: '/contact',
          icon: <ArrowRight className="h-4 w-4" />,
        }}
        secondaryButton={{ text: '查看服务', url: '/services' }}
      />
    </div>
  );
}
