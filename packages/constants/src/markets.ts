import type { JurisdictionCode } from '@repo/types';

export const SUPPORTED_MARKETS: JurisdictionCode[] = ['en', 'ca'] as const;

export const DEFAULT_MARKET: JurisdictionCode = 'en';

export const MARKET_LABELS: Record<JurisdictionCode, string> = {
  en: 'International',
  ca: 'Canada',
};

export const MARKET_LOCALES: Record<JurisdictionCode, string> = {
  en: 'en-GB',
  ca: 'en-CA',
};

export const MARKET_CURRENCIES: Record<JurisdictionCode, { code: string; symbol: string }> = {
  en: { code: 'GBP', symbol: '£' },
  ca: { code: 'CAD', symbol: 'C$' },
};

export const LEGAL_AGES: Record<JurisdictionCode, number> = {
  en: 18,
  ca: 19,
};
