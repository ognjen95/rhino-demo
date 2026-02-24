import type { JurisdictionConfig, JurisdictionContent } from '@repo/types';

export const enConfig: JurisdictionConfig = {
  code: 'en',
  name: 'International',
  legalAge: 18,
  locale: 'en-GB',
  currencyCode: 'GBP',
  currencySymbol: '£',
  dateFormat: 'DD/MM/YYYY',
  timeFormat: 'HH:mm',
  licenseBadge: '/badges/uk-gc.svg',
  responsibleGamblingUrl: 'https://www.begambleaware.org',
  legalText: {
    ageGate: 'You must be 18 years or older to access this site.',
    termsUrl: '/en/terms',
    privacyUrl: '/en/privacy',
    responsibleGamblingNotice: 'Please gamble responsibly. For help visit BeGambleAware.org',
  },
  restrictedFeatures: [],
  contentOverrides: {},
};

export const enContent: JurisdictionContent = {
  welcomeTitle: 'Welcome to the Ultimate Gaming Experience',
  welcomeSubtitle: 'Discover our exclusive collection of premium products',
  loginTitle: 'Sign In to Your Account',
  productsTitle: 'Our Products',
  ctaText: 'Get Started Now',
};
