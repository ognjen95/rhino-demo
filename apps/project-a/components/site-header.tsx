'use client';

import { Header } from '@repo/ui/header';
import { Badge } from '@repo/ui/badge';
import { Button } from '@repo/ui/button';
import { ShoppingBag, LogIn, LogOut, User } from 'lucide-react';
import { useAuthContext } from '@repo/services/context';
import type { BrandConfig, JurisdictionConfig } from '@repo/types';

interface SiteHeaderProps {
  market: string;
  brand: BrandConfig;
  jurisdiction: JurisdictionConfig;
}

export function SiteHeader({ market, brand, jurisdiction }: SiteHeaderProps) {
  const { menu } = brand;
  const { user, isAuthenticated, logout } = useAuthContext();

  return (
    <Header.Root menuConfig={menu}>
      <Header.Logo href={`/${market}`} image={brand.logoUrl} imageAlt={`${brand.name} Logo`}>
        {brand.name}
      </Header.Logo>
      <Header.Nav position={menu.position}>
        <Header.NavLink
          href={`/${market}/products`}
          icon={<ShoppingBag className="h-4 w-4" />}
          showIcon={menu.showIcons}
        >
          Products
        </Header.NavLink>
        {isAuthenticated ? (
          <button
            onClick={logout}
            className="flex items-center gap-2 text-sm font-medium hover:text-primary"
          >
            {menu.showIcons && <LogOut className="h-4 w-4" />}
            Logout
          </button>
        ) : (
          <Header.NavLink
            href={`/${market}/login`}
            icon={<LogIn className="h-4 w-4" />}
            showIcon={menu.showIcons}
          >
            Login
          </Header.NavLink>
        )}
      </Header.Nav>
      <Header.Actions>
        {isAuthenticated && user && (
          <div className="flex items-center gap-2 text-sm">
            <User className="h-4 w-4" />
            <span className="hidden sm:inline">{user.email}</span>
          </div>
        )}
        <Badge variant="secondary">{jurisdiction.name}</Badge>
      </Header.Actions>
    </Header.Root>
  );
}
