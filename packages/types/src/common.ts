import type { ComponentType } from 'react';

export interface ModalQueueItem {
  id: string;
  title: string;
  content?: string;
  component?: ComponentType<unknown>;
  props?: Record<string, unknown>;
  priority?: number;
  persistent?: boolean;
  onClose?: () => void;
  onConfirm?: () => void;
}

export interface FeatureFlags {
  showCategoryTags: boolean;
  enableProductComparison: boolean;
  showResponsibleGambling: boolean;
  enableLiveChat: boolean;
  enableAgeGate: boolean;
  enableProductShuffle: boolean;
}

export interface SEOMetadata {
  title: string;
  description: string;
  keywords: string[];
  ogImage?: string;
  noIndex?: boolean;
  canonical?: string;
}

export interface NavigationItem {
  label: string;
  href: string;
  icon?: string;
  requiresAuth?: boolean;
  children?: NavigationItem[];
}

export interface ApiError {
  message: string;
  code: string;
  status: number;
}
