'use client';

import Image from 'next/image';
import { Suspense } from 'react';
import type { Product } from '@repo/types';
import { Badge } from '@repo/ui/badge';
import { AuthenticatedContent } from '@repo/ui/auth';
import { AddToCartButton } from '@repo/ui/add-to-cart-button';

interface ProductInfoProps {
  product: Product;
  discountedPrice: number;
  stockStatus: 'in-stock' | 'low-stock' | 'out-of-stock';
  formattedRating: string;
  buttonAlert: string;
}

export function ProductInfo({
  product,
  discountedPrice,
  stockStatus,
  formattedRating,
  buttonAlert,
}: ProductInfoProps) {
  return (
    <div className="grid gap-8 md:grid-cols-2">
      <div className="relative aspect-square overflow-hidden rounded-lg">
        <Image
          src={product.thumbnail}
          alt={product.title}
          fill
          className="object-cover"
          priority
        />
      </div>

      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">{product.title}</h1>
          <p className="text-muted-foreground">{product.brand}</p>
        </div>

        <div className="flex items-center gap-4">
          <span className="text-3xl font-bold text-primary">
            ${discountedPrice.toFixed(2)}
          </span>
          {product.discountPercentage > 0 && (
            <>
              <span className="text-xl text-muted-foreground line-through">
                ${product.price.toFixed(2)}
              </span>
              <Badge variant="destructive">
                -{product.discountPercentage.toFixed(0)}%
              </Badge>
            </>
          )}
        </div>

        <div className="flex items-center gap-2">
          <span className="text-yellow-500">★</span>
          <span>{formattedRating}</span>
          <span className="text-muted-foreground">
            ({product.reviews?.length || 0} reviews)
          </span>
        </div>

        <p className="text-muted-foreground">{product.description}</p>

        <div className="flex items-center gap-2">
          <Badge
            variant={
              stockStatus === 'in-stock'
                ? 'default'
                : stockStatus === 'low-stock'
                  ? 'secondary'
                  : 'destructive'
            }
          >
            {stockStatus === 'in-stock'
              ? 'In Stock'
              : stockStatus === 'low-stock'
                ? 'Low Stock'
                : 'Out of Stock'}
          </Badge>
          <span className="text-sm text-muted-foreground">
            {product.stock} available
          </span>
        </div>

        <AddToCartButton alertMessage={buttonAlert} />

        <Suspense fallback={<div>Loading additional info...</div>}>
          <AuthenticatedContent>
            <div className="mt-8 rounded-lg border p-4">
              <h3 className="mb-4 font-semibold">Extended Information (Members Only)</h3>
              <dl className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">SKU:</dt>
                  <dd>{product.sku}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Weight:</dt>
                  <dd>{product.weight}g</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Warranty:</dt>
                  <dd>{product.warrantyInformation}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Shipping:</dt>
                  <dd>{product.shippingInformation}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Return Policy:</dt>
                  <dd>{product.returnPolicy}</dd>
                </div>
              </dl>
            </div>
          </AuthenticatedContent>
        </Suspense>
      </div>
    </div>
  );
}
