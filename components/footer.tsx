'use client';

import Link from 'next/link';
import { Mail, MapPin, Phone, ArrowRight, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { contactInfo, products } from '@/lib/site-data';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <footer className="border-t bg-background">
      <div className="container py-16">
        <motion.div
          className="mb-16 rounded-xl bg-muted/30 p-8 md:p-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="grid gap-8 md:grid-cols-2 md:gap-12 items-center">
            <div>
              <h3 className="text-2xl font-bold tracking-tight mb-2">职业教育数字化系列产品</h3>
              <p className="text-muted-foreground">
                从教学管理到实习德育，从校园服务到数据决策，助力院校过程管理数字化。
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 sm:justify-end">
              <Button asChild className="group">
                <Link href="/products">
                  查看所有产品
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href="/help">帮助中心</Link>
              </Button>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 gap-10 md:grid-cols-4"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.div variants={itemVariants}>
            <h3 className="text-xl font-bold bg-gradient-to-r from-foreground to-muted-foreground bg-clip-text text-transparent">
              世纪源创
            </h3>
            <p className="mt-4 text-muted-foreground">
              数字化 — 助力职业教育过程管理
            </p>
            <div className="mt-6 space-y-3">
              <div className="flex items-start gap-3 text-sm text-muted-foreground">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span>{contactInfo.address}</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <Mail className="h-4 w-4 text-primary" />
                <span>{contactInfo.email}</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <Phone className="h-4 w-4 text-primary" />
                <span>{contactInfo.phone}</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <Clock className="h-4 w-4 text-primary" />
                <span>{contactInfo.hours}</span>
              </div>
            </div>
          </motion.div>

          <motion.div variants={itemVariants}>
            <h3 className="text-lg font-semibold">产品</h3>
            <ul className="mt-4 space-y-3">
              {products.slice(0, 5).map((product) => (
                <li key={product.slug}>
                  <Link
                    href={`/products/${product.slug}`}
                    className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-1 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-primary/70 opacity-0 group-hover:opacity-100 transition-opacity" />
                    <span>{product.name}</span>
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/products" className="text-primary text-sm hover:underline">
                  查看全部 10 款产品 →
                </Link>
              </li>
            </ul>
          </motion.div>

          <motion.div variants={itemVariants}>
            <h3 className="text-lg font-semibold">服务与支持</h3>
            <ul className="mt-4 space-y-3">
              <li>
                <Link href="/services" className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-1 group">
                  <span className="w-1 h-1 rounded-full bg-primary/70 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <span>我们的服务</span>
                </Link>
              </li>
              <li>
                <Link href="/help" className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-1 group">
                  <span className="w-1 h-1 rounded-full bg-primary/70 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <span>帮助中心</span>
                </Link>
              </li>
              <li>
                <Link href="/help?doc=course-archive" className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-1 group">
                  <span className="w-1 h-1 rounded-full bg-primary/70 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <span>作业系统使用说明</span>
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-1 group">
                  <span className="w-1 h-1 rounded-full bg-primary/70 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <span>联系我们</span>
                </Link>
              </li>
              <li>
                <Link href="/register" className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-1 group">
                  <span className="w-1 h-1 rounded-full bg-primary/70 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <span>注册账号</span>
                </Link>
              </li>
              <li>
                <Link href="/forgot-password" className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-1 group">
                  <span className="w-1 h-1 rounded-full bg-primary/70 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <span>找回密码</span>
                </Link>
              </li>
            </ul>
          </motion.div>

          <motion.div variants={itemVariants}>
            <h3 className="text-lg font-semibold">咨询方式</h3>
            <div className="mt-4 space-y-4 text-sm text-muted-foreground">
              <p>每个客户对我们都至关重要，您的需求是我们努力的动力！！</p>
              <p>咨询时间：{contactInfo.hours}</p>
              <p>{contactInfo.note}</p>
              <Button size="sm" variant="outline" asChild>
                <Link href="/contact">留言给我们</Link>
              </Button>
            </div>
          </motion.div>
        </motion.div>

        <div className="mt-16 border-t pt-8 text-center">
          <p className="text-sm text-muted-foreground">
            © {currentYear} 世纪源创. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
