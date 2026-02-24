import type { BrandConfig } from '@repo/types';

export const projectAConfig: BrandConfig = {
  code: 'project-a',
  name: 'Blue Casino',
  tagline: 'Hi From Blue Casino',
  logoUrl: '/logo.png',
  theme: {
    primary: '200 76% 36%',
    secondary: '200 76% 46%',
    accent: '200 76% 56%',
    background: '0 0% 100%',
    foreground: '240 10% 3.9%',
    muted: '240 4.8% 95.9%',
    mutedForeground: '240 3.8% 46.1%',
    border: '240 5.9% 90%',
    ring: '200 76% 36%',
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
  buttonAlert: 'y',
  features: {
    showResponsibleGambling: true,
    enableLiveChat: true,
    showCategoryTags: true,
  },
};
