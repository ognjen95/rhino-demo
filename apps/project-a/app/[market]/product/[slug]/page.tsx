import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getBrandConfig, isValidJurisdiction } from '@repo/config';
import { BRAND_CODE } from '@/app/brand.config';
import { getProduct } from '@repo/services/server';
import { calculateDiscountedPrice, formatRating, getStockStatus, generateProductSEO } from '@repo/utils';
import { PageContainer } from '@repo/ui/layouts';
import { ProductInfo, ProtectedProduct } from '@/modules';
import { JurisdictionCode } from '@repo/types';

interface ProductPageProps {
  params: Promise<{ market: string; slug: string }>;
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { market, slug } = await params;
  const product = await getProduct(slug);

  if (!product) {
    return { title: 'Product Not Found' };
  }

  const seo = generateProductSEO(product, market as JurisdictionCode);

  return {
    title: seo.title,
    description: seo.description,
    keywords: seo.keywords,
    openGraph: {
      images: seo.ogImage ? [seo.ogImage] : [],
    },
    alternates: {
      canonical: seo.canonical,
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { market, slug } = await params;
  if (!isValidJurisdiction(market)) {
    notFound();
  }
  const product = await getProduct(slug);
  const brand = getBrandConfig(BRAND_CODE);

  if (!product) {
    notFound();
  }

  const discountedPrice = calculateDiscountedPrice(product);
  const stockStatus = getStockStatus(product.stock);

  return (
    <ProtectedProduct market={market}>
      <PageContainer>
        <ProductInfo
          product={product}
          discountedPrice={discountedPrice}
          stockStatus={stockStatus}
          formattedRating={formatRating(product.rating)}
          buttonAlert={brand.buttonAlert}
        />
      </PageContainer>
    </ProtectedProduct>
  );
}
