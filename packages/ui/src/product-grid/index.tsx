'use client';

import * as React from 'react';
import type { Product, ProductCardVariant, TitlePosition } from '@repo/types';
import { ProductCard } from '../product-card';
import { cn } from '../lib/utils';

interface ProductGridProps {
  products: Product[];
  market: string;
  variant?: ProductCardVariant;
  showTags?: boolean;
  thumbnailCount?: 1 | 2;
  titlePosition?: TitlePosition;
  buttonAlert?: string;
  columns?: 2 | 3 | 4;
  className?: string;
}

export function ProductGrid({
  products,
  market,
  variant = 'vertical',
  showTags = false,
  thumbnailCount = 1,
  titlePosition = 'top-left',
  buttonAlert,
  columns = 4,
  className,
}: ProductGridProps) {
  const columnClasses = {
    2: 'sm:grid-cols-2',
    3: 'sm:grid-cols-2 lg:grid-cols-3',
    4: 'sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4',
  };

  return (
    <div className={cn('grid gap-6', columnClasses[columns], className)}>
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          market={market}
          variant={variant}
          showTags={showTags}
          thumbnailCount={thumbnailCount}
          titlePosition={titlePosition}
          onButtonClick={buttonAlert ? () => alert(buttonAlert) : undefined}
        />
      ))}
    </div>
  );
}

export type { ProductGridProps };
