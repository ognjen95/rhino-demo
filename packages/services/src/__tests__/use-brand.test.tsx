import React from 'react';
import { renderHook, act } from '@testing-library/react';
import { useBrand } from '../hooks/use-brand';
import type { BrandConfig, FeatureFlags } from '@repo/types';

const mockBrandConfig: BrandConfig = {
  code: 'project-a',
  name: 'Project A',
  tagline: 'Test Tagline',
  logoUrl: '/logo.png',
  theme: {
    primary: '220 76% 36%',
    secondary: '220 76% 46%',
    accent: '220 76% 56%',
    background: '0 0% 100%',
    foreground: '240 10% 3.9%',
    muted: '240 4.8% 95.9%',
    mutedForeground: '240 3.8% 46.1%',
    border: '240 5.9% 90%',
    ring: '220 76% 36%',
  },
  menu: {
    position: 'left',
    showIcons: true,
    collapsible: true,
  },
  productCard: {
    variant: 'vertical',
    showTags: true,
    thumbnailCount: 1,
    titlePosition: 'top-left',
  },
  buttonAlert: 'Hello from Project A',
  features: {
    showResponsibleGambling: true,
    enableLiveChat: true,
    showCategoryTags: true,
  },
};

const mockFeatureFlags: FeatureFlags = {
  showCategoryTags: true,
  enableProductComparison: true,
  showResponsibleGambling: true,
  enableLiveChat: true,
  enableAgeGate: true,
  enableProductShuffle: true,
};

jest.mock('@repo/config', () => ({
  getBrandConfig: jest.fn(() => mockBrandConfig),
  getFeatureFlags: jest.fn(() => mockFeatureFlags),
}));

const mockAlert = jest.fn();
globalThis.alert = mockAlert;

describe('useBrand Hook', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('config', () => {
    it('returns brand config for given brand code', () => {
      const { result } = renderHook(() => useBrand('project-a'));

      expect(result.current.config).toEqual(mockBrandConfig);
      expect(result.current.brandCode).toBe('project-a');
    });

    it('memoizes config based on brandCode', () => {
      const { result, rerender } = renderHook(
        ({ brandCode }) => useBrand(brandCode),
        { initialProps: { brandCode: 'project-a' as const } }
      );

      const firstConfig = result.current.config;

      rerender({ brandCode: 'project-a' as const });

      expect(result.current.config).toBe(firstConfig);
    });
  });

  describe('getFlags', () => {
    it('returns feature flags for given jurisdiction', () => {
      const { result } = renderHook(() => useBrand('project-a'));

      const flags = result.current.getFlags('en');

      expect(flags).toEqual(mockFeatureFlags);
    });

    it('can get flags for different jurisdictions', () => {
      const { result } = renderHook(() => useBrand('project-a'));

      const enFlags = result.current.getFlags('en');
      const caFlags = result.current.getFlags('ca');

      expect(enFlags).toBeDefined();
      expect(caFlags).toBeDefined();
    });
  });

  describe('showAlert', () => {
    it('shows alert with brand buttonAlert message', () => {
      const { result } = renderHook(() => useBrand('project-a'));

      act(() => {
        result.current.showAlert();
      });

      expect(mockAlert).toHaveBeenCalledWith('Hello from Project A');
    });

    it('memoizes showAlert callback', () => {
      const { result, rerender } = renderHook(() => useBrand('project-a'));

      const firstShowAlert = result.current.showAlert;

      rerender();

      expect(result.current.showAlert).toBe(firstShowAlert);
    });
  });
});
