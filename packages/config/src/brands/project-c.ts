import type { BrandConfig } from '@repo/types';

export const projectCConfig: BrandConfig = {
  code: 'project-c',
  name: 'Project C',
  tagline: 'New C Casino',
  logoUrl: '/logo.png',
  theme: {
    primary: '350 76% 36%',
    secondary: '350 76% 46%',
    accent: '350 76% 56%',
    background: '0 0% 100%',
    foreground: '240 10% 3.9%',
    muted: '240 4.8% 95.9%',
    mutedForeground: '240 3.8% 46.1%',
    border: '240 5.9% 90%',
    ring: '350 76% 36%',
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
  buttonAlert: 'Hello from Project C',
  features: {
    showResponsibleGambling: true,
    enableLiveChat: true,
    showCategoryTags: true,
  },
};
