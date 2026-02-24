import React from 'react';
import { render, screen } from '@testing-library/react';
import { SiteHeader } from '../site-header';
import type { BrandConfig, JurisdictionConfig } from '@repo/types';

// Mock the auth context
jest.mock('@repo/services/context', () => ({
  useAuthContext: () => ({
    user: null,
    isAuthenticated: false,
    logout: jest.fn(),
  }),
}));

const mockBrandProjectA: BrandConfig = {
  code: 'project-a',
  name: 'Project A',
  tagline: 'Play and Win',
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

const mockBrandProjectB: BrandConfig = {
  code: 'project-b',
  name: 'Project B',
  tagline: 'Bet on Sports',
  logoUrl: '/logo-sports.png',
  theme: {
    primary: '142 76% 36%',
    secondary: '142 76% 46%',
    accent: '142 76% 56%',
    background: '0 0% 100%',
    foreground: '240 10% 3.9%',
    muted: '240 4.8% 95.9%',
    mutedForeground: '240 3.8% 46.1%',
    border: '240 5.9% 90%',
    ring: '142 76% 36%',
  },
  menu: {
    position: 'top',
    showIcons: false,
    collapsible: false,
  },
  productCard: {
    variant: 'horizontal',
    showTags: false,
    thumbnailCount: 2,
    titlePosition: 'bottom-center',
  },
  buttonAlert: 'Hello from Project B',
  features: {
    showResponsibleGambling: false,
    enableLiveChat: false,
    showCategoryTags: false,
  },
};

const mockJurisdiction: JurisdictionConfig = {
  code: 'en',
  name: 'International',
  legalAge: 18,
  locale: 'en-GB',
  currencyCode: 'GBP',
  currencySymbol: '£',
  dateFormat: 'DD/MM/YYYY',
  timeFormat: 'HH:mm',
  licenseBadge: '/badges/ukgc.svg',
  responsibleGamblingUrl: 'https://www.begambleaware.org',
  legalText: {
    ageGate: 'You must be 18 years or older.',
    termsUrl: '/en/terms',
    privacyUrl: '/en/privacy',
    responsibleGamblingNotice: 'Please gamble responsibly.',
  },
  restrictedFeatures: [],
  contentOverrides: {},
};

describe('SiteHeader', () => {
  describe('brand-specific rendering', () => {
    it('renders brand name for project-a', () => {
      render(
        <SiteHeader
          market="en"
          brand={mockBrandProjectA}
          jurisdiction={mockJurisdiction}
        />
      );

      expect(screen.getByText('Project A')).toBeInTheDocument();
    });

    it('renders brand name for project-b', () => {
      render(
        <SiteHeader
          market="en"
          brand={mockBrandProjectB}
          jurisdiction={mockJurisdiction}
        />
      );

      expect(screen.getByText('Project B')).toBeInTheDocument();
    });

    it('renders jurisdiction badge', () => {
      render(
        <SiteHeader
          market="en"
          brand={mockBrandProjectA}
          jurisdiction={mockJurisdiction}
        />
      );

      expect(screen.getByText('International')).toBeInTheDocument();
    });
  });

  describe('navigation links', () => {
    it('renders Products link with correct href', () => {
      render(
        <SiteHeader
          market="us"
          brand={mockBrandProjectA}
          jurisdiction={mockJurisdiction}
        />
      );

      const productsLink = screen.getByRole('link', { name: /products/i });
      expect(productsLink).toHaveAttribute('href', '/us/products');
    });

    it('renders Login link when not authenticated', () => {
      render(
        <SiteHeader
          market="en"
          brand={mockBrandProjectA}
          jurisdiction={mockJurisdiction}
        />
      );

      expect(screen.getByRole('link', { name: /login/i })).toBeInTheDocument();
    });

    it('renders Login link with correct href', () => {
      render(
        <SiteHeader
          market="ca"
          brand={mockBrandProjectA}
          jurisdiction={mockJurisdiction}
        />
      );

      const loginLink = screen.getByRole('link', { name: /login/i });
      expect(loginLink).toHaveAttribute('href', '/ca/login');
    });
  });

  describe('menu configuration', () => {
    it('renders with left menu position', () => {
      const { container } = render(
        <SiteHeader
          market="en"
          brand={mockBrandProjectA}
          jurisdiction={mockJurisdiction}
        />
      );

      // Left position uses standard header layout
      expect(container.querySelector('header')).toBeInTheDocument();
    });

    it('renders with top menu position', () => {
      const { container } = render(
        <SiteHeader
          market="en"
          brand={mockBrandProjectB}
          jurisdiction={mockJurisdiction}
        />
      );

      // Top position renders header with different layout
      expect(container.querySelector('header')).toBeInTheDocument();
    });

    it('shows icons when menu.showIcons is true', () => {
      render(
        <SiteHeader
          market="en"
          brand={mockBrandProjectA}
          jurisdiction={mockJurisdiction}
        />
      );

      // ogi-casino has showIcons: true, so icons should be present
      // Icons are rendered as SVG elements
      const svgs = document.querySelectorAll('svg');
      expect(svgs.length).toBeGreaterThan(0);
    });
  });

  describe('logo', () => {
    it('renders logo image', () => {
      render(
        <SiteHeader
          market="en"
          brand={mockBrandProjectA}
          jurisdiction={mockJurisdiction}
        />
      );

      const logo = screen.getByRole('img', { name: /logo/i });
      expect(logo).toHaveAttribute('src', '/logo.png');
    });

    it('renders logo link to home page', () => {
      render(
        <SiteHeader
          market="ca"
          brand={mockBrandProjectA}
          jurisdiction={mockJurisdiction}
        />
      );

      // Find link containing the logo
      const links = screen.getAllByRole('link');
      const homeLink = links.find(link => link.getAttribute('href') === '/ca');
      expect(homeLink).toBeInTheDocument();
    });
  });
});
