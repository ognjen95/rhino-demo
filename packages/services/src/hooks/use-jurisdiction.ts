'use client';

import { useMemo } from 'react';
import type { JurisdictionCode, JurisdictionConfig, JurisdictionContent } from '@repo/types';
import { getJurisdictionConfig, getJurisdictionContent, isValidJurisdiction } from '@repo/config';

export const useJurisdiction = (jurisdictionCode: string) => {
  const isValid = isValidJurisdiction(jurisdictionCode);

  const config = useMemo((): JurisdictionConfig | null => {
    if (!isValid) return null;
    return getJurisdictionConfig(jurisdictionCode as JurisdictionCode);
  }, [jurisdictionCode, isValid]);

  const content = useMemo((): JurisdictionContent | null => {
    if (!isValid) return null;
    return getJurisdictionContent(jurisdictionCode as JurisdictionCode);
  }, [jurisdictionCode, isValid]);

  const formatCurrency = useMemo(() => {
    if (!config) return (amount: number) => `$${amount.toFixed(2)}`;

    return (amount: number) => {
      return new Intl.NumberFormat(config.locale, {
        style: 'currency',
        currency: config.currencyCode,
      }).format(amount);
    };
  }, [config]);

  const formatDate = useMemo(() => {
    if (!config) return (date: Date | string) => new Date(date).toLocaleDateString();

    return (date: Date | string) => {
      return new Intl.DateTimeFormat(config.locale, {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
      }).format(new Date(date));
    };
  }, [config]);

  return {
    isValid,
    config,
    content,
    code: isValid ? (jurisdictionCode as JurisdictionCode) : null,
    formatCurrency,
    formatDate,
  };
};
