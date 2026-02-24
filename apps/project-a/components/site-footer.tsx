import { Footer } from '@repo/ui/footer';
import type { BrandConfig, JurisdictionConfig, FeatureFlags } from '@repo/types';

interface SiteFooterProps {
  brand: BrandConfig;
  jurisdiction: JurisdictionConfig;
  featureFlags: FeatureFlags;
}

export function SiteFooter({ brand, jurisdiction, featureFlags }: SiteFooterProps) {
  const showResponsibleGambling = featureFlags?.showResponsibleGambling ?? true;
  const columnCount = showResponsibleGambling ? 3 : 2;

  return (
    <Footer.Root>
      <Footer.Grid columns={columnCount as 2 | 3}>
        <Footer.Brand name={brand.name} tagline={brand.tagline} />
        <Footer.Links
          title="Links"
          links={[
            { label: 'Terms & Conditions', href: jurisdiction.legalText.termsUrl },
            { label: 'Privacy Policy', href: jurisdiction.legalText.privacyUrl },
          ]}
        />
        {showResponsibleGambling && (
          <Footer.Section title="Responsible Gambling">
            <p className="mb-2 text-sm text-muted-foreground">
              {jurisdiction.legalText.responsibleGamblingNotice}
            </p>
            <a
              href={jurisdiction.responsibleGamblingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-primary hover:underline"
            >
              Learn More
            </a>
          </Footer.Section>
        )}
      </Footer.Grid>
      <Footer.Copyright brandName={brand.name} legalText={jurisdiction.legalText.ageGate} />
    </Footer.Root>
  );
}
