'use client';

import * as React from 'react';
import { useForm } from 'react-hook-form';
import { useRouter } from 'next/navigation';
import { useAuthContext } from '@repo/services/context';
import type { LoginCredentials } from '@repo/types';
import { Button } from '../button';
import { Input } from '../input';
import { Label } from '../label';
import { cn } from '../lib/utils';

interface LoginFormProps {
  redirectPath?: string;
  className?: string;
  showDemoCredentials?: boolean;
}

export function LoginForm({ 
  redirectPath = '/', 
  className,
  showDemoCredentials = true,
}: LoginFormProps) {
  const router = useRouter();
  const { login, isLoading, error } = useAuthContext();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginCredentials>();

  const onSubmit = async (data: LoginCredentials) => {
    const result = await login(data);
    if (result.success) {
      router.push(redirectPath);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={cn('space-y-6', className)}>
      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          type="email"
          placeholder="user@example.com"
          {...register('email', {
            required: 'Email is required',
            pattern: {
              value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
              message: 'Invalid email address',
            },
          })}
        />
        {errors.email && (
          <p className="text-sm text-destructive">{errors.email.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="password">Password</Label>
        <Input
          id="password"
          type="password"
          placeholder="••••••••"
          {...register('password', {
            required: 'Password is required',
            minLength: {
              value: 6,
              message: 'Password must be at least 6 characters',
            },
          })}
        />
        {errors.password && (
          <p className="text-sm text-destructive">{errors.password.message}</p>
        )}
      </div>

      {error && (
        <div className="rounded-md bg-destructive/10 p-3 text-sm text-destructive">
          {error}
        </div>
      )}

      <Button type="submit" className="w-full" disabled={isLoading}>
        {isLoading ? 'Signing in...' : 'Sign In'}
      </Button>

      {showDemoCredentials && (
        <p className="text-center text-sm text-muted-foreground">
          Demo credentials: user@example.com / password123
        </p>
      )}
    </form>
  );
}

export type { LoginFormProps };
