'use client';

import * as React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { Product, ProductCardVariant, TitlePosition } from '@repo/types';
import { cn } from './lib/utils';
import { Badge } from './badge';
import { Button } from './button';

export interface ProductCardProps {
  product: Product;
  market: string;
  variant?: ProductCardVariant;
  showTags?: boolean;
  thumbnailCount?: 1 | 2;
  titlePosition?: TitlePosition;
  onButtonClick?: () => void;
}

export function ProductCard({
  product,
  market,
  variant = 'vertical',
  showTags = false,
  thumbnailCount = 1,
  titlePosition = 'top-left',
  onButtonClick,
}: ProductCardProps) {
  const discountedPrice = product.price * (1 - product.discountPercentage / 100);

  const titlePositionClasses: Record<TitlePosition, string> = {
    'top-right': 'top-2 right-2 text-right',
    'top-center': 'top-2 left-1/2 -translate-x-1/2 text-center',
    'top-left': 'top-2 left-2 text-left',
    'bottom-right': 'bottom-2 right-2 text-right',
    'bottom-center': 'bottom-2 left-1/2 -translate-x-1/2 text-center',
    'bottom-left': 'bottom-2 left-2 text-left',
  };

  if (variant === 'compact') {
    return (
      <div className="group flex items-center gap-3 rounded-lg border bg-card p-2 shadow-sm transition-shadow hover:shadow-md">
        <div className="relative h-16 w-16 flex-shrink-0 overflow-hidden rounded">
          <Link href={`/${market}/product/${product.id}`}>
            <Image
              src={product.thumbnail}
              alt={product.title}
              fill
              className="object-cover"
            />
          </Link>
        </div>
        <div className="flex flex-1 items-center justify-between gap-2">
          <div className="min-w-0">
            <Link href={`/${market}/product/${product.id}`}>
              <h3 className="truncate text-sm font-semibold hover:text-primary">{product.title}</h3>
            </Link>
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold text-primary">
                ${discountedPrice.toFixed(2)}
              </span>
              {product.discountPercentage > 0 && (
                <span className="text-xs text-muted-foreground line-through">
                  ${product.price.toFixed(2)}
                </span>
              )}
            </div>
          </div>
          <Button size="sm" onClick={onButtonClick}>
            Add
          </Button>
        </div>
      </div>
    );
  }

  if (variant === 'horizontal') {
    return (
      <div className="group flex overflow-hidden rounded-lg border bg-card shadow-sm transition-shadow hover:shadow-md">
        <div className="relative flex w-1/3 flex-shrink-0">
          {thumbnailCount === 2 && product.images[1] ? (
            <div className="flex w-full">
              <div className="relative w-1/2">
                <Image
                  src={product.thumbnail}
                  alt={product.title}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="relative w-1/2">
                <Image
                  src={product.images[1]}
                  alt={`${product.title} - 2`}
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          ) : (
            <Image
              src={product.thumbnail}
              alt={product.title}
              fill
              className="object-cover"
            />
          )}
        </div>

        <div className="flex flex-1 flex-col p-4">
          <div className={cn('mb-2', titlePosition.includes('bottom') && 'order-last mt-auto')}>
            <Link href={`/${market}/product/${product.id}`}>
              <h3 className="truncate font-semibold hover:text-primary">{product.title}</h3>
            </Link>
            <p className="text-sm text-muted-foreground">{product.brand}</p>
          </div>

          {showTags && product.tags.length > 0 && (
            <div className="mb-2 flex flex-wrap gap-1">
              {product.tags.slice(0, 3).map((tag) => (
                <Badge key={tag} variant="secondary" className="text-xs">
                  {tag}
                </Badge>
              ))}
            </div>
          )}

          <div className="mt-auto flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="font-bold text-primary">
                ${discountedPrice.toFixed(2)}
              </span>
              {product.discountPercentage > 0 && (
                <span className="text-sm text-muted-foreground line-through">
                  ${product.price.toFixed(2)}
                </span>
              )}
            </div>
            <Button size="sm" onClick={onButtonClick}>
              Add
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="group relative overflow-hidden rounded-lg border bg-card shadow-sm transition-shadow hover:shadow-md">
      <div className="relative aspect-square">
        <Link href={`/${market}/product/${product.id}`}>
          <Image
            src={product.thumbnail}
            alt={product.title}
            fill
            className="object-cover transition-transform group-hover:scale-105"
          />
        </Link>
        <div className={cn('absolute bg-background/90 px-2 py-1 rounded', titlePositionClasses[titlePosition])}>
          <h3 className="truncate font-semibold text-sm">{product.title}</h3>
        </div>
        {product.discountPercentage > 0 && (
          <Badge variant="destructive" className="absolute top-2 left-2">
            -{product.discountPercentage.toFixed(0)}%
          </Badge>
        )}
      </div>

      <div className="p-4">
        <p className="mb-2 text-sm text-muted-foreground">{product.brand}</p>

        {showTags && product.tags.length > 0 && (
          <div className="mb-2 flex flex-wrap gap-1">
            {product.tags.slice(0, 3).map((tag) => (
              <Badge key={tag} variant="secondary" className="text-xs">
                {tag}
              </Badge>
            ))}
          </div>
        )}

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="font-bold text-primary">
              ${discountedPrice.toFixed(2)}
            </span>
            {product.discountPercentage > 0 && (
              <span className="text-sm text-muted-foreground line-through">
                ${product.price.toFixed(2)}
              </span>
            )}
          </div>
          <Button size="sm" onClick={onButtonClick}>
            Add
          </Button>
        </div>
      </div>
    </div>
  );
}
