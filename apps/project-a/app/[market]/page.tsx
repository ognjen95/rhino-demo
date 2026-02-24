import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getJurisdictionContent, getBrandConfig, isValidJurisdiction } from '@repo/config';
import type { JurisdictionCode } from '@repo/types';
import { BRAND_CODE } from '@/app/brand.config';
import { PageContainer } from '@repo/ui/layouts';
import { generateWelcomeSEO } from '@repo/utils';
import { HeroSection } from '@/components';

interface WelcomePageProps {
  params: Promise<{ market: string }>;
}

export async function generateMetadata({ params }: WelcomePageProps): Promise<Metadata> {
  const { market } = await params;
  if (!isValidJurisdiction(market)) {
    return {};
  }
  const brand = getBrandConfig(BRAND_CODE);

  const seo = generateWelcomeSEO(market as JurisdictionCode, brand.name);

  return {
    title: seo.title,
    description: seo.description,
    keywords: seo.keywords,
    alternates: {
      canonical: seo.canonical,
    },
  };
}

export default async function WelcomePage({ params }: WelcomePageProps) {
  const { market } = await params;
  if (!isValidJurisdiction(market)) {
    notFound();
  }
  const content = getJurisdictionContent(market as JurisdictionCode);
  const brand = getBrandConfig(BRAND_CODE);

  return (
    <PageContainer>
      <HeroSection
        title={content.welcomeTitle}
        subtitle={content.welcomeSubtitle}
        brandName={brand.name}
        brandTagline={brand.tagline}
        market={market}
        ctaText={content.ctaText}
      />
    </PageContainer>
  );
}
