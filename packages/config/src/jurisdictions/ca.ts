import type { JurisdictionConfig, JurisdictionContent } from '@repo/types';

export const caConfig: JurisdictionConfig = {
  code: 'ca',
  name: 'Canada',
  legalAge: 19,
  locale: 'en-CA',
  currencyCode: 'CAD',
  currencySymbol: 'C$',
  dateFormat: 'YYYY-MM-DD',
  timeFormat: 'h:mm A',
  licenseBadge: '/badges/agco.svg',
  responsibleGamblingUrl: 'https://www.responsiblegambling.org',
  legalText: {
    ageGate: 'You must be 19 years or older to access this site in Canada.',
    termsUrl: '/ca/terms',
    privacyUrl: '/ca/privacy',
    responsibleGamblingNotice: 'Gambling can be addictive. Play responsibly.',
  },
  restrictedFeatures: ['liveChat'],
  contentOverrides: {},
};

export const caContent: JurisdictionContent = {
  welcomeTitle: 'Welcome Canadian Players!',
  welcomeSubtitle: 'Explore our curated selection of top-tier products',
  loginTitle: 'Sign In',
  productsTitle: 'Browse Products',
  ctaText: 'Start Exploring',
};
