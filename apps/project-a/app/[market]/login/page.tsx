import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getBrandConfig, isValidJurisdiction } from '@repo/config';
import { BRAND_CODE } from '@/app/brand.config';
import { PageContainer } from '@repo/ui/layouts';
import { LoginCard } from '@/components';

interface LoginPageProps {
  params: Promise<{ market: string }>;
}

export async function generateMetadata(): Promise<Metadata> {
  const brand = getBrandConfig(BRAND_CODE);

  return {
    title: `Sign In | ${brand.name}`,
    description: `Sign in to your ${brand.name} account`,
  };
}

export default async function LoginPage({ params }: LoginPageProps) {
  const { market } = await params;
  if (!isValidJurisdiction(market)) {
    notFound();
  }
  const brand = getBrandConfig(BRAND_CODE);

  return (
    <PageContainer size="sm">
      <LoginCard brandName={brand.name} redirectPath={`/${market}/products`} />
    </PageContainer>
  );
}
