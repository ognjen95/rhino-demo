'use client';

import * as React from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { cn } from '../lib/utils';
import type { MenuConfig } from '@repo/types';

interface HeaderRootProps {
  children: React.ReactNode;
  className?: string;
  menuConfig?: MenuConfig;
}

function HeaderRoot({ children, className, menuConfig }: HeaderRootProps) {
  const [isOpen, setIsOpen] = React.useState(false);
  const isTopMenu = menuConfig?.position === 'top';
  const isCollapsible = menuConfig?.collapsible ?? true;

  const childrenArray = React.Children.toArray(children);
  const logoChild = childrenArray.find(
    (child) => React.isValidElement(child) && child.type === HeaderLogo
  );
  const otherChildren = childrenArray.filter(
    (child) => !(React.isValidElement(child) && child.type === HeaderLogo)
  );

  if (isTopMenu) {
    return (
      <header className={cn('border-b bg-background', className)}>
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {logoChild}
            {isCollapsible && (
              <button
                className="md:hidden p-2 -mr-2"
                onClick={() => setIsOpen(!isOpen)}
                aria-label="Toggle menu"
              >
                {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            )}
            <div className={cn(
              'flex flex-1 items-center justify-end gap-6',
              isCollapsible && 'hidden md:flex'
            )}>
              {otherChildren}
            </div>
          </div>
          {isCollapsible && isOpen && (
            <div className="md:hidden border-t mt-4 pt-4">
              <div className="flex flex-col gap-4">
                {otherChildren}
              </div>
            </div>
          )}
        </div>
      </header>
    );
  }

  return (
    <header className={cn('border-b bg-background relative', className)}>
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        {logoChild}
        {isCollapsible && (
          <button
            className="md:hidden p-2 -mr-2"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        )}
        <div className={cn(
          'flex flex-1 items-center justify-end gap-6',
          isCollapsible && 'hidden md:flex'
        )}>
          {otherChildren}
        </div>
      </div>
      {isCollapsible && isOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-background border-b shadow-lg z-50">
          <div className="container mx-auto px-4 py-4">
            <div className="flex flex-col gap-4">
              {otherChildren}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

interface HeaderLogoProps {
  children?: React.ReactNode;
  href: string;
  image?: string;
  imageAlt?: string;
  className?: string;
}

function HeaderLogo({ children, href, image, imageAlt = 'Logo', className }: HeaderLogoProps) {
  return (
    <Link href={href} className={cn('text-xl font-bold text-primary flex items-center gap-2', className)}>
      {image && (
        <img src={image} alt={imageAlt} className="h-8 w-auto" />
      )}
      {children}
    </Link>
  );
}

interface HeaderNavProps {
  children: React.ReactNode;
  className?: string;
  position?: 'left' | 'right' | 'top';
}

function HeaderNav({ children, className, position = 'right' }: HeaderNavProps) {
  return (
    <nav className={cn(
      'flex items-center gap-6 max-md:flex-col max-md:items-start max-md:gap-3',
      position === 'left' && 'order-first',
      className
    )}>
      {children}
    </nav>
  );
}

interface HeaderNavLinkProps {
  children: React.ReactNode;
  href: string;
  className?: string;
  icon?: React.ReactNode;
  showIcon?: boolean;
}

function HeaderNavLink({ children, href, className, icon, showIcon = true }: HeaderNavLinkProps) {
  return (
    <Link
      href={href}
      className={cn('text-sm font-medium hover:text-primary flex items-center gap-2', className)}
    >
      {showIcon && icon}
      {children}
    </Link>
  );
}

interface HeaderActionsProps {
  children: React.ReactNode;
  className?: string;
}

function HeaderActions({ children, className }: HeaderActionsProps) {
  return (
    <div className={cn('flex items-center gap-4 text-sm', className)}>
      {children}
    </div>
  );
}

export const Header = {
  Root: HeaderRoot,
  Logo: HeaderLogo,
  Nav: HeaderNav,
  NavLink: HeaderNavLink,
  Actions: HeaderActions,
};

export type { HeaderRootProps, HeaderLogoProps, HeaderNavProps, HeaderNavLinkProps, HeaderActionsProps };
