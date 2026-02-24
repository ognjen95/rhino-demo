'use client';

import { useQuery } from '@tanstack/react-query';
import type { Product, ProductsResponse, ProductListParams } from '@repo/types';
import { API_ENDPOINTS, API_CONFIG } from '@repo/constants';

const fetchProducts = async (params: ProductListParams = {}): Promise<ProductsResponse> => {
  const { limit = API_CONFIG.DEFAULT_LIMIT, skip = 0 } = params;
  const url = new URL(API_ENDPOINTS.PRODUCTS);
  url.searchParams.set('limit', limit.toString());
  url.searchParams.set('skip', skip.toString());

  const response = await fetch(url.toString());
  if (!response.ok) {
    throw new Error('Failed to fetch products');
  }
  return response.json();
};

const fetchProductById = async (id: number): Promise<Product> => {
  const response = await fetch(API_ENDPOINTS.PRODUCT_BY_ID(id));
  if (!response.ok) {
    throw new Error('Failed to fetch product');
  }
  return response.json();
};

const fetchProductBySlug = async (slug: string): Promise<Product> => {
  const id = parseInt(slug, 10);
  if (isNaN(id)) {
    throw new Error('Invalid product slug');
  }
  return fetchProductById(id);
};

export const shuffleProducts = (products: Product[], count: number = 10): Product[] => {
  const toShuffle = products.slice(0, count);
  const rest = products.slice(count);

  for (let i = toShuffle.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [toShuffle[i], toShuffle[j]] = [toShuffle[j]!, toShuffle[i]!];
  }

  console.log('[Products] Content shuffled - first 10 products reordered');
  return [...toShuffle, ...rest];
};

export const useProducts = (params: ProductListParams = {}) => {
  return useQuery({
    queryKey: ['products', params],
    queryFn: () => fetchProducts(params),
    staleTime: API_CONFIG.REVALIDATE_SECONDS * 1000,
  });
};

export const useProduct = (slug: string) => {
  return useQuery({
    queryKey: ['product', slug],
    queryFn: () => fetchProductBySlug(slug),
    enabled: !!slug,
  });
};

export const useProductById = (id: number) => {
  return useQuery({
    queryKey: ['product', id],
    queryFn: () => fetchProductById(id),
    enabled: id > 0,
  });
};
