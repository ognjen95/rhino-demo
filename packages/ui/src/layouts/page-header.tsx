import * as React from 'react';
import { cn } from '../lib/utils';

interface PageHeaderRootProps {
  children: React.ReactNode;
  className?: string;
}

function PageHeaderRoot({ children, className }: PageHeaderRootProps) {
  return (
    <div className={cn('mb-8 flex flex-col gap-2 md:flex-row md:items-center md:justify-between', className)}>
      {children}
    </div>
  );
}

interface PageHeaderTitleProps {
  children: React.ReactNode;
  className?: string;
}

function PageHeaderTitle({ children, className }: PageHeaderTitleProps) {
  return (
    <h1 className={cn('text-3xl font-bold', className)}>
      {children}
    </h1>
  );
}

interface PageHeaderSubtitleProps {
  children: React.ReactNode;
  className?: string;
}

function PageHeaderSubtitle({ children, className }: PageHeaderSubtitleProps) {
  return (
    <p className={cn('text-muted-foreground', className)}>
      {children}
    </p>
  );
}

interface PageHeaderActionsProps {
  children: React.ReactNode;
  className?: string;
}

function PageHeaderActions({ children, className }: PageHeaderActionsProps) {
  return (
    <div className={cn('flex items-center gap-4', className)}>
      {children}
    </div>
  );
}

export const PageHeader = {
  Root: PageHeaderRoot,
  Title: PageHeaderTitle,
  Subtitle: PageHeaderSubtitle,
  Actions: PageHeaderActions,
};

export type { PageHeaderRootProps, PageHeaderTitleProps, PageHeaderSubtitleProps, PageHeaderActionsProps };
