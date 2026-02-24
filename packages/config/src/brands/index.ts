import type { BrandConfig, BrandCode } from '@repo/types';
import { projectAConfig } from './project-a';
import { projectBConfig } from './project-b';
import { projectCConfig } from './project-c';

export const brandConfigs: Record<BrandCode, BrandConfig> = {
  'project-c': projectCConfig,
  'project-b': projectBConfig,
  'project-a': projectAConfig,
};

export const getBrandConfig = (brandCode: BrandCode): BrandConfig => {
  const config = brandConfigs[brandCode];
  if (!config) {
    throw new Error(`Unknown brand: ${brandCode}`);
  }
  return config;
};

export const getAllBrands = (): BrandConfig[] => {
  return Object.values(brandConfigs);
};
