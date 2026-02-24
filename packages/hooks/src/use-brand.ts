'use client';

import { useMemo, useCallback } from 'react';
import type { BrandCode, BrandConfig, JurisdictionCode, FeatureFlags } from '@repo/types';
import { getBrandConfig, getFeatureFlags } from '@repo/config';

export const useBrand = (brandCode: BrandCode) => {
  const config = useMemo((): BrandConfig => {
    return getBrandConfig(brandCode);
  }, [brandCode]);

  const getFlags = useCallback(
    (jurisdictionCode: JurisdictionCode): FeatureFlags => {
      return getFeatureFlags(brandCode, jurisdictionCode);
    },
    [brandCode]
  );

  const showAlert = useCallback(() => {
    alert(config.buttonAlert);
  }, [config.buttonAlert]);

  return {
    config,
    getFlags,
    showAlert,
    brandCode,
  };
};
