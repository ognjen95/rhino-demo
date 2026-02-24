'use client';

import { ProtectedRoute } from '@repo/ui/auth';

interface ProtectedProductProps {
  children: React.ReactNode;
  market: string;
}

export function ProtectedProduct({ children, market }: ProtectedProductProps) {
  return (
    <ProtectedRoute redirectTo={`/${market}/login`}>
      {children}
    </ProtectedRoute>
  );
}
