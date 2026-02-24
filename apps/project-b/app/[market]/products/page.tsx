import type { Metadata } from 'next';
import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { getJurisdictionContent, getBrandConfig, isValidJurisdiction } from '@repo/config';
import type { JurisdictionCode } from '@repo/types';
import { BRAND_CODE } from '@/app/brand.config';
import { generateProductListSEO } from '@repo/utils';
import { PageContainer, PageHeader } from '@repo/ui/layouts';
import { ProductsGridSkeleton, ProductsGridContainer } from '@/modules/products';

interface ProductsPageProps {
  params: Promise<{ market: string }>;
}

export async function generateMetadata({ params }: ProductsPageProps): Promise<Metadata> {
  const { market } = await params;
  if (!isValidJurisdiction(market)) {
    return {};
  }

  const seo = generateProductListSEO(market as JurisdictionCode, false);

  return {
    title: seo.title,
    description: seo.description,
    keywords: seo.keywords,
    robots: seo.noIndex ? { index: false } : undefined,
    alternates: {
      canonical: seo.canonical,
    },
  };
}

export default async function ProductsPage({ params }: ProductsPageProps) {
  const { market } = await params;
  if (!isValidJurisdiction(market)) {
    notFound();
  }
  const content = getJurisdictionContent(market as JurisdictionCode);
  const brand = getBrandConfig(BRAND_CODE);

  return (
    <PageContainer>
      <PageHeader.Root>
        <PageHeader.Title>{content.productsTitle}</PageHeader.Title>
      </PageHeader.Root>
      <Suspense fallback={<ProductsGridSkeleton />}>
        <ProductsGridContainer market={market} brand={brand} />
      </Suspense>
    </PageContainer>
  );
}
