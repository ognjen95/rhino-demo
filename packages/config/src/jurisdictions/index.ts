import type { JurisdictionConfig, JurisdictionCode, JurisdictionContent } from '@repo/types';
import { enConfig, enContent } from './en';
import { caConfig, caContent } from './ca';

export const jurisdictionConfigs: Record<JurisdictionCode, JurisdictionConfig> = {
  en: enConfig,
  ca: caConfig,
};

export const jurisdictionContents: Record<JurisdictionCode, JurisdictionContent> = {
  en: enContent,
  ca: caContent,
};

export const getJurisdictionConfig = (code: JurisdictionCode): JurisdictionConfig => {
  const config = jurisdictionConfigs[code];
  if (!config) {
    throw new Error(`Unknown jurisdiction: ${code}`);
  }
  return config;
};

export const getJurisdictionContent = (code: JurisdictionCode): JurisdictionContent => {
  const content = jurisdictionContents[code];
  if (!content) {
    throw new Error(`Unknown jurisdiction content: ${code}`);
  }
  return content;
};

export const isValidJurisdiction = (code: string): code is JurisdictionCode => {
  return code === 'en' || code === 'ca';
};

export const getAllJurisdictions = (): JurisdictionConfig[] => {
  return Object.values(jurisdictionConfigs);
};

export { enConfig, enContent, caConfig, caContent };
