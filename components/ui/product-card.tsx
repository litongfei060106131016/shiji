'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { assetPath } from '@/lib/asset-path';
import { motion } from 'framer-motion';

interface ProductCardProps {
  title: string;
  description: string;
  image?: string;
  tags: string[];
  href: string;
  className?: string;
  index?: number;
}

export function ProductCard({
  title,
  description,
  image,
  tags,
  href,
  className,
  index = 0,
}: ProductCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.06, 0.3) }}
    >
      <Card className={cn('flex h-full w-full flex-col overflow-hidden transition-all duration-300 hover:shadow-lg', className)}>
        <CardHeader className="p-0">
          {image && (
            <div className="relative h-48 w-full overflow-hidden bg-muted">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={assetPath(image)}
                alt={title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>
          )}
        </CardHeader>
        <CardContent className="flex flex-1 flex-col p-6">
          <div className="mb-2 flex flex-wrap gap-2">
            {tags.map((tag) => (
              <Badge key={tag} variant="secondary" className="text-xs">
                {tag}
              </Badge>
            ))}
          </div>
          <h3 className="mb-2 text-xl font-semibold tracking-tight">{title}</h3>
          <p className="text-sm text-muted-foreground">{description}</p>
        </CardContent>
        <CardFooter className="flex justify-end border-t bg-muted/50 px-6 py-3">
          <Button size="sm" variant="outline" className="gap-2" asChild>
            <Link href={href}>
              查看产品
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
}
