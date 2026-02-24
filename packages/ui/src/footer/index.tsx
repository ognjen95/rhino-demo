import * as React from 'react';
import Link from 'next/link';
import { cn } from '../lib/utils';

interface FooterRootProps {
  children: React.ReactNode;
  className?: string;
}

function FooterRoot({ children, className }: FooterRootProps) {
  return (
    <footer className={cn('border-t bg-muted/50', className)}>
      <div className="container mx-auto px-4 py-8">
        {children}
      </div>
    </footer>
  );
}

interface FooterGridProps {
  children: React.ReactNode;
  className?: string;
  columns?: 2 | 3 | 4;
}

function FooterGrid({ children, className, columns = 3 }: FooterGridProps) {
  const colsClass = {
    2: 'md:grid-cols-2',
    3: 'md:grid-cols-3',
    4: 'md:grid-cols-4',
  };

  return (
    <div className={cn('grid gap-8', colsClass[columns], className)}>
      {children}
    </div>
  );
}

interface FooterBrandProps {
  name: string;
  tagline?: string;
  className?: string;
}

function FooterBrand({ name, tagline, className }: FooterBrandProps) {
  return (
    <div className={className}>
      <h3 className="mb-4 text-lg font-semibold text-primary">{name}</h3>
      {tagline && <p className="text-sm text-muted-foreground">{tagline}</p>}
    </div>
  );
}

interface FooterLinkItem {
  label: string;
  href: string;
  external?: boolean;
}

interface FooterLinksProps {
  title: string;
  links: FooterLinkItem[];
  className?: string;
}

function FooterLinks({ title, links, className }: FooterLinksProps) {
  return (
    <div className={className}>
      <h4 className="mb-4 font-semibold">{title}</h4>
      <ul className="space-y-2 text-sm">
        {links.map((link) => (
          <li key={link.href}>
            {link.external ? (
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary"
              >
                {link.label}
              </a>
            ) : (
              <Link href={link.href} className="hover:text-primary">
                {link.label}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

interface FooterSectionProps {
  title: string;
  children: React.ReactNode;
  className?: string;
}

function FooterSection({ title, children, className }: FooterSectionProps) {
  return (
    <div className={className}>
      <h4 className="mb-4 font-semibold">{title}</h4>
      {children}
    </div>
  );
}

interface FooterCopyrightProps {
  brandName: string;
  legalText?: string;
  className?: string;
}

function FooterCopyright({ brandName, legalText, className }: FooterCopyrightProps) {
  return (
    <div className={cn('mt-8 border-t pt-8 text-center text-sm text-muted-foreground', className)}>
      <p>&copy; {new Date().getFullYear()} {brandName}. All rights reserved.</p>
      {legalText && <p className="mt-2">{legalText}</p>}
    </div>
  );
}

export const Footer = {
  Root: FooterRoot,
  Grid: FooterGrid,
  Brand: FooterBrand,
  Links: FooterLinks,
  Section: FooterSection,
  Copyright: FooterCopyright,
};

export type { FooterRootProps, FooterGridProps, FooterBrandProps, FooterLinksProps, FooterSectionProps, FooterCopyrightProps, FooterLinkItem };
