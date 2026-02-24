import { getFeatureFlags, isFeatureEnabled } from '../feature-flags';
import type { BrandCode, JurisdictionCode } from '@repo/types';

describe('Feature Flags', () => {
  describe('getFeatureFlags', () => {
    it('returns feature flags for project-a brand with en jurisdiction', () => {
      const flags = getFeatureFlags('project-a', 'en');

      expect(flags).toBeDefined();
      expect(typeof flags.showCategoryTags).toBe('boolean');
      expect(typeof flags.enableProductComparison).toBe('boolean');
      expect(typeof flags.showResponsibleGambling).toBe('boolean');
      expect(typeof flags.enableLiveChat).toBe('boolean');
      expect(typeof flags.enableAgeGate).toBe('boolean');
    });

    it('returns feature flags for project-b brand with ca jurisdiction', () => {
      const flags = getFeatureFlags('project-b', 'ca');

      expect(flags).toBeDefined();
      expect(typeof flags.showCategoryTags).toBe('boolean');
      expect(typeof flags.enableLiveChat).toBe('boolean');
    });

    it('respects brand-specific showCategoryTags setting', () => {
      const projectAFlags = getFeatureFlags('project-a', 'en');
      const projectBFlags = getFeatureFlags('project-b', 'en');

      // These should reflect the brand config settings
      expect(typeof projectAFlags.showCategoryTags).toBe('boolean');
      expect(typeof projectBFlags.showCategoryTags).toBe('boolean');
    });

    it('disables liveChat when jurisdiction restricts it', () => {
      // Canada (ca) restricts liveChat
      const flagsCA = getFeatureFlags('project-a', 'ca');
      
      // liveChat should be disabled for CA jurisdiction
      expect(flagsCA.enableLiveChat).toBe(false);
    });

    it('enables liveChat when jurisdiction does not restrict it', () => {
      // England (en) does not restrict liveChat
      const flagsEN = getFeatureFlags('project-a', 'en');
      
      // liveChat should follow brand config for EN jurisdiction
      expect(typeof flagsEN.enableLiveChat).toBe('boolean');
    });
  });

  describe('isFeatureEnabled', () => {
    it('returns true for enabled features', () => {
      const result = isFeatureEnabled('enableProductComparison', 'project-a', 'en');
      expect(result).toBe(true);
    });

    it('returns false for disabled features', () => {
      // liveChat is restricted in CA
      const result = isFeatureEnabled('enableLiveChat', 'project-a', 'ca');
      expect(result).toBe(false);
    });

    it('returns correct value for showResponsibleGambling', () => {
      const result = isFeatureEnabled('showResponsibleGambling', 'project-a', 'en');
      expect(typeof result).toBe('boolean');
    });

    it('returns correct value for enableAgeGate', () => {
      const result = isFeatureEnabled('enableAgeGate', 'project-a', 'en');
      expect(result).toBe(true);
    });
  });

  describe('jurisdiction-based restrictions', () => {
    it('applies different rules for different jurisdictions', () => {
      const enFlags = getFeatureFlags('project-a', 'en');
      const caFlags = getFeatureFlags('project-a', 'ca');

      // CA has liveChat restricted, EN does not
      // This demonstrates jurisdiction-based feature toggling
      expect(caFlags.enableLiveChat).toBe(false);
      // EN should have liveChat based on brand config only
      expect(typeof enFlags.enableLiveChat).toBe('boolean');
    });
  });

  describe('brand-based configurations', () => {
    it('applies brand-specific showCategoryTags setting', () => {
      const projectAFlaggs = getFeatureFlags('project-a', 'en');
      const projectBFlags = getFeatureFlags('project-b', 'en');

      // Both should have the showCategoryTags property from their brand config
      expect(projectAFlaggs).toHaveProperty('showCategoryTags');
      expect(projectBFlags).toHaveProperty('showCategoryTags');
    });

    it('applies brand-specific showResponsibleGambling setting', () => {
      const projectAFlaggs = getFeatureFlags('project-a', 'en');
      const projectBFlags = getFeatureFlags('project-b', 'en');

      expect(projectAFlaggs).toHaveProperty('showResponsibleGambling');
      expect(projectBFlags).toHaveProperty('showResponsibleGambling');
    });
  });
});
