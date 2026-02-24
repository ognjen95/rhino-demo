import Link from 'next/link';
import { Button } from '@repo/ui/button';

interface HeroSectionProps {
  title: string;
  subtitle: string;
  brandName: string;
  brandTagline: string;
  market: string;
  ctaText: string;
}

export function HeroSection({
  title,
  subtitle,
  brandName,
  brandTagline,
  market,
  ctaText,
}: HeroSectionProps) {
  return (
    <div className="mx-auto max-w-3xl text-center py-8">
      <h1 className="mb-6 text-5xl font-bold text-primary">{title}</h1>
      <p className="mb-8 text-xl text-muted-foreground">{subtitle}</p>
      <p className="mb-8 text-lg">
        Welcome to <span className="font-semibold text-primary">{brandName}</span> - {brandTagline}
      </p>
      <div className="flex justify-center gap-4">
        <Link href={`/${market}/products`}>
          <Button size="lg">{ctaText}</Button>
        </Link>
        <Link href={`/${market}/login`}>
          <Button variant="outline" size="lg">
            Sign In
          </Button>
        </Link>
      </div>
    </div>
  );
}
