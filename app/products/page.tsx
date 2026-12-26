'use client';

import { Button } from '@/components/ui/button';
import { ArrowRight, Sparkles } from 'lucide-react';
import { ProductCard } from '@/components/ui/product-card';
import { HeroBanner } from '@/components/hero-banner';
import { CTASection } from '@/components/ui/cta-section';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { products } from '@/lib/site-data';

const categories = ['全部产品', '教学管理', '学生管理', '校园服务', '院校管理'];

export default function Products() {
  const [activeCategory, setActiveCategory] = useState('全部产品');

  const filtered =
    activeCategory === '全部产品'
      ? products
      : products.filter((product) => product.category === activeCategory);

  return (
    <div className="flex flex-col">
      {/* Hero：对齐图二的深色建筑大图 Banner */}
      <HeroBanner
        badge="职业教育过程管理"
        title="高等教育过程管理专家"
        description="北京世纪源创数字科技有限公司，专注于职业教育过程管理产品研发与服务，覆盖教学教务、学生管理、校务办公等核心场景。"
        primaryButton={{ text: '查看产品', href: '#product-list' }}
        secondaryButton={{ text: '预约演示', href: '/contact' }}
        image="/images/page-products-focus.png"
        scrollTarget="#product-list"
        overlayClassName="bg-slate-950/40"
      />

      {/* Category filter */}
      <section id="product-list" className="scroll-mt-20 py-8 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <Button
                key={category}
                variant={category === activeCategory ? 'default' : 'outline'}
                className="rounded-full"
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Products grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((product, index) => (
              <motion.div
                key={product.slug}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
              >
                <ProductCard
                  title={product.name}
                  description={product.short}
                  image={product.image}
                  tags={[product.category, ...product.tags.slice(0, 2)]}
                  href={`/products/${product.slug}`}
                />
              </motion.div>
            ))}
          </div>
          {filtered.length === 0 && (
            <div className="text-center py-20 text-muted-foreground">该分类暂无产品。</div>
          )}
        </div>
      </section>

      <CTASection
        icon={<Sparkles className="h-12 w-12 text-primary" />}
        heading="没有找到您需要的产品？"
        description="我们可以根据院校的实际需求定制设计与开发，欢迎随时与产品经理沟通。"
        badgeText="定制开发"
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
