import type { FeatureFlags, BrandCode, JurisdictionCode } from '@repo/types';
import { getBrandConfig } from './brands';
import { getJurisdictionConfig } from './jurisdictions';

const defaultFeatureFlags: FeatureFlags = {
  showCategoryTags: true,
  enableProductComparison: true,
  showResponsibleGambling: true,
  enableLiveChat: true,
  enableAgeGate: true,
  enableProductShuffle: true,
};

export const getFeatureFlags = (
  brandCode: BrandCode,
  jurisdictionCode: JurisdictionCode
): FeatureFlags => {
  const brandConfig = getBrandConfig(brandCode);
  const jurisdictionConfig = getJurisdictionConfig(jurisdictionCode);

  const flags: FeatureFlags = {
    ...defaultFeatureFlags,
    showCategoryTags: brandConfig.features.showCategoryTags,
    showResponsibleGambling: brandConfig.features.showResponsibleGambling,
    enableLiveChat: brandConfig.features.enableLiveChat &&
      !jurisdictionConfig.restrictedFeatures.includes('liveChat'),
  };

  return flags;
};

export const isFeatureEnabled = (
  featureName: keyof FeatureFlags,
  brandCode: BrandCode,
  jurisdictionCode: JurisdictionCode
): boolean => {
  const flags = getFeatureFlags(brandCode, jurisdictionCode);
  return flags[featureName];
};
