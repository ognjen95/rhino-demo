'use client';

import * as React from 'react';
import { useAuth } from '@repo/services/hooks';
import { cn } from '../lib/utils';

interface AuthenticatedContentProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
  loadingFallback?: React.ReactNode;
  className?: string;
}

export function AuthenticatedContent({
  children,
  fallback,
  loadingFallback,
  className,
}: AuthenticatedContentProps) {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className={cn('animate-pulse', className)}>
        {loadingFallback || 'Loading...'}
      </div>
    );
  }

  if (!isAuthenticated) {
    return fallback ? (
      <div className={className}>{fallback}</div>
    ) : (
      <div className={cn('rounded-lg border border-dashed p-4 text-center text-muted-foreground', className)}>
        <p>Sign in to view additional information</p>
      </div>
    );
  }

  return <div className={className}>{children}</div>;
}

export type { AuthenticatedContentProps };
