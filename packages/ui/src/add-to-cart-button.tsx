'use client';

import * as React from 'react';
import { Button, type ButtonProps } from './button';
import { cn } from './lib/utils';

interface AddToCartButtonProps extends Omit<ButtonProps, 'onClick'> {
  alertMessage?: string;
  onAddToCart?: () => void;
}

export function AddToCartButton({ 
  alertMessage,
  onAddToCart,
  className,
  children,
  ...props 
}: AddToCartButtonProps) {
  const handleClick = () => {
    if (onAddToCart) {
      onAddToCart();
    } else if (alertMessage) {
      alert(alertMessage);
    }
  };

  return (
    <Button
      size="lg"
      className={cn('w-full', className)}
      onClick={handleClick}
      {...props}
    >
      {children || 'Add to Cart'}
    </Button>
  );
}

export type { AddToCartButtonProps };
