export type JurisdictionCode = 'en' | 'ca';

export interface LegalText {
  ageGate: string;
  termsUrl: string;
  privacyUrl: string;
  responsibleGamblingNotice: string;
}

export interface JurisdictionConfig {
  code: JurisdictionCode;
  name: string;
  legalAge: number;
  locale: string;
  currencyCode: string;
  currencySymbol: string;
  dateFormat: string;
  timeFormat: string;
  licenseBadge?: string;
  responsibleGamblingUrl: string;
  legalText: LegalText;
  restrictedFeatures: string[];
  contentOverrides: Record<string, string>;
}

export interface JurisdictionContent {
  welcomeTitle: string;
  welcomeSubtitle: string;
  loginTitle: string;
  productsTitle: string;
  ctaText: string;
}
