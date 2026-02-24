import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { ProductCard } from '../product-card';
import type { Product } from '@repo/types';

const mockProduct: Product = {
  id: 1,
  title: 'Test Product',
  description: 'A test product description',
  category: 'electronics',
  price: 99.99,
  discountPercentage: 10,
  rating: 4.5,
  stock: 50,
  tags: ['tag1', 'tag2', 'tag3'],
  brand: 'Test Brand',
  sku: 'TEST-001',
  weight: 1,
  dimensions: { width: 10, height: 10, depth: 10 },
  warrantyInformation: '1 year',
  shippingInformation: 'Ships in 1 day',
  availabilityStatus: 'In Stock',
  reviews: [],
  returnPolicy: '30 days',
  minimumOrderQuantity: 1,
  meta: {
    createdAt: '2024-01-01',
    updatedAt: '2024-01-01',
    barcode: '123456789',
    qrCode: 'https://example.com/qr',
  },
  images: ['https://example.com/image1.jpg', 'https://example.com/image2.jpg'],
  thumbnail: 'https://example.com/thumbnail.jpg',
};

describe('ProductCard', () => {
  const defaultProps = {
    product: mockProduct,
    market: 'us',
  };

  describe('vertical variant (default)', () => {
    it('renders product title', () => {
      render(<ProductCard {...defaultProps} />);
      expect(screen.getByText('Test Product')).toBeInTheDocument();
    });

    it('renders product brand', () => {
      render(<ProductCard {...defaultProps} />);
      expect(screen.getByText('Test Brand')).toBeInTheDocument();
    });

    it('renders discounted price correctly', () => {
      render(<ProductCard {...defaultProps} />);
      // 99.99 * (1 - 0.10) = 89.99
      expect(screen.getByText('$89.99')).toBeInTheDocument();
    });

    it('renders original price with strikethrough when discounted', () => {
      render(<ProductCard {...defaultProps} />);
      expect(screen.getByText('$99.99')).toBeInTheDocument();
    });

    it('renders discount badge', () => {
      render(<ProductCard {...defaultProps} />);
      expect(screen.getByText('-10%')).toBeInTheDocument();
    });

    it('renders tags when showTags is true', () => {
      render(<ProductCard {...defaultProps} showTags />);
      expect(screen.getByText('tag1')).toBeInTheDocument();
      expect(screen.getByText('tag2')).toBeInTheDocument();
      expect(screen.getByText('tag3')).toBeInTheDocument();
    });

    it('does not render tags when showTags is false', () => {
      render(<ProductCard {...defaultProps} showTags={false} />);
      expect(screen.queryByText('tag1')).not.toBeInTheDocument();
    });

    it('renders Add button', () => {
      render(<ProductCard {...defaultProps} />);
      expect(screen.getByRole('button', { name: 'Add' })).toBeInTheDocument();
    });

    it('calls onButtonClick when Add button is clicked', () => {
      const handleClick = jest.fn();
      render(<ProductCard {...defaultProps} onButtonClick={handleClick} />);
      fireEvent.click(screen.getByRole('button', { name: 'Add' }));
      expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it('links to product page', () => {
      render(<ProductCard {...defaultProps} />);
      const links = screen.getAllByRole('link');
      expect(links.some(link => link.getAttribute('href') === '/us/product/1')).toBe(true);
    });
  });

  describe('horizontal variant', () => {
    it('renders with horizontal layout', () => {
      const { container } = render(<ProductCard {...defaultProps} variant="horizontal" />);
      // Horizontal variant has flex layout with w-1/3 image container
      expect(container.querySelector('.w-1\\/3')).toBeInTheDocument();
    });

    it('renders product title and brand', () => {
      render(<ProductCard {...defaultProps} variant="horizontal" />);
      expect(screen.getByText('Test Product')).toBeInTheDocument();
      expect(screen.getByText('Test Brand')).toBeInTheDocument();
    });

    it('renders tags when showTags is true', () => {
      render(<ProductCard {...defaultProps} variant="horizontal" showTags />);
      expect(screen.getByText('tag1')).toBeInTheDocument();
    });
  });

  describe('compact variant', () => {
    it('renders with compact layout', () => {
      const { container } = render(<ProductCard {...defaultProps} variant="compact" />);
      // Compact variant has smaller h-16 w-16 image
      expect(container.querySelector('.h-16')).toBeInTheDocument();
      expect(container.querySelector('.w-16')).toBeInTheDocument();
    });

    it('renders truncated title', () => {
      const { container } = render(<ProductCard {...defaultProps} variant="compact" />);
      expect(container.querySelector('.truncate')).toBeInTheDocument();
    });

    it('renders price', () => {
      render(<ProductCard {...defaultProps} variant="compact" />);
      expect(screen.getByText('$89.99')).toBeInTheDocument();
    });
  });

  describe('title positions', () => {
    it('applies top-left position classes', () => {
      const { container } = render(<ProductCard {...defaultProps} titlePosition="top-left" />);
      expect(container.querySelector('.top-2.left-2')).toBeInTheDocument();
    });

    it('applies bottom-center position classes', () => {
      const { container } = render(<ProductCard {...defaultProps} titlePosition="bottom-center" />);
      expect(container.querySelector('.bottom-2')).toBeInTheDocument();
    });
  });

  describe('no discount', () => {
    it('does not show discount badge when discountPercentage is 0', () => {
      const productNoDiscount = { ...mockProduct, discountPercentage: 0 };
      render(<ProductCard product={productNoDiscount} market="us" />);
      expect(screen.queryByText(/-\d+%/)).not.toBeInTheDocument();
    });

    it('does not show original price when no discount', () => {
      const productNoDiscount = { ...mockProduct, discountPercentage: 0 };
      render(<ProductCard product={productNoDiscount} market="us" />);
      // Original price should not have strikethrough version
      const prices = screen.getAllByText(/\$\d+\.\d+/);
      expect(prices).toHaveLength(1);
    });
  });
});
