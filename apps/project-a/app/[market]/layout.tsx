import type { ReactNode } from 'react';
import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { isValidJurisdiction, getBrandConfig, getJurisdictionConfig, getFeatureFlags } from '@repo/config';
import type { JurisdictionCode } from '@repo/types';
import { BRAND_CODE } from '@/app/brand.config';
import { SiteHeader, SiteFooter, LiveChat } from '@/components';

interface MarketLayoutProps {
  children: ReactNode;
  params: Promise<{ market: string }>;
}

async function MarketLayoutContent({ 
  children, 
  params 
}: MarketLayoutProps) {
  const { market } = await params;

  if (!isValidJurisdiction(market)) {
    notFound();
  }

  const brand = getBrandConfig(BRAND_CODE);
  const jurisdiction = getJurisdictionConfig(market as JurisdictionCode);
  const featureFlags = getFeatureFlags(BRAND_CODE, market as JurisdictionCode);

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader market={market} brand={brand} jurisdiction={jurisdiction} />
      <main className="flex-1">{children}</main>
      <SiteFooter brand={brand} jurisdiction={jurisdiction} featureFlags={featureFlags} />
      {featureFlags?.enableLiveChat && <LiveChat brandName={brand.name} />}
    </div>
  );
}

export default function MarketLayout(props: MarketLayoutProps) {
  return (
    <Suspense fallback={<div className="flex min-h-screen items-center justify-center">Loading...</div>}>
      <MarketLayoutContent {...props} />
    </Suspense>
  );
}
