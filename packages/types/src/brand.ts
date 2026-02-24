export type BrandCode = 'project-b' | 'project-a' | 'project-c';

export type ProductCardVariant = 'vertical' | 'horizontal' | 'compact';
export type TitlePosition = 'top-right' | 'bottom-left' | 'top-left' | 'bottom-right' | 'top-center' | 'bottom-center';

export interface ProductCardConfig {
  variant: ProductCardVariant;
  showTags: boolean;
  thumbnailCount: 1 | 2;
  titlePosition: TitlePosition;
}

export interface ThemeConfig {
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  foreground: string;
  muted: string;
  mutedForeground: string;
  border: string;
  ring: string;
}

export interface MenuConfig {
  position: 'left' | 'right' | 'top';
  showIcons: boolean;
  collapsible: boolean;
}

export interface BrandConfig {
  code: BrandCode;
  name: string;
  tagline: string;
  logoUrl: string;
  theme: ThemeConfig;
  menu: MenuConfig;
  productCard: ProductCardConfig;
  buttonAlert: string;
  features: {
    showResponsibleGambling: boolean;
    enableLiveChat: boolean;
    showCategoryTags: boolean;
  };
}
