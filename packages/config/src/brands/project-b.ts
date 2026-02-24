import type { BrandConfig } from '@repo/types';

export const projectBConfig: BrandConfig = {
  code: 'project-b',
  name: 'Project B',
  tagline: 'Come to Project B',
  logoUrl: '/logo.png',
  theme: {
    primary: '100 76% 36%',
    secondary: '100 76% 46%',
    accent: '100 76% 56%',
    background: '0 0% 100%',
    foreground: '240 10% 3.9%',
    muted: '240 4.8% 95.9%',
    mutedForeground: '240 3.8% 46.1%',
    border: '240 5.9% 90%',
    ring: '100 76% 36%',
  },
  menu: {
    position: 'right',
    showIcons: false,
    collapsible: false,
  },
  productCard: {
    variant: 'compact',
    showTags: false,
    thumbnailCount: 1,
    titlePosition: 'top-center',
  },
  buttonAlert: 'n',
  features: {
    showResponsibleGambling: false,
    enableLiveChat: false,
    showCategoryTags: false,
  },
};
