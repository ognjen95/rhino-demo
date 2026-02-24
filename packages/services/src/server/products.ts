import type { Product } from '@repo/types';
import { API_ENDPOINTS, API_CONFIG } from '@repo/constants';

export interface GetProductsOptions {
  limit?: number;
  revalidate?: number;
}

export async function getProducts(options: GetProductsOptions = {}): Promise<Product[]> {
  const { limit = 30, revalidate = API_CONFIG.REVALIDATE_SECONDS } = options;

  const res = await fetch(API_ENDPOINTS.PRODUCTS + `?limit=${limit}`, {
    next: { revalidate },
  } as RequestInit);

  if (!res.ok) {
    throw new Error('Failed to fetch products');
  }

  const data = await res.json();
  return data.products as Product[];
}

export async function getProductsShuffled(options: GetProductsOptions = {}): Promise<Product[]> {
  const products = await getProducts(options);

  const first10 = products.slice(0, 10);
  const rest = products.slice(10);

  for (let i = first10.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [first10[i], first10[j]] = [first10[j]!, first10[i]!];
  }

  console.log('[Products ISR] Content shuffled - first 10 products reordered at', new Date().toISOString());

  return [...first10, ...rest];
}

export interface GetProductOptions {
  revalidate?: number;
}

export async function getProduct(slug: string, options: GetProductOptions = {}): Promise<Product | null> {
  const { revalidate = 60 } = options;
  const id = parseInt(slug, 10);

  if (isNaN(id)) return null;

  const res = await fetch(API_ENDPOINTS.PRODUCT_BY_ID(id), {
    next: { revalidate },
  } as RequestInit);

  if (!res.ok) return null;
  return res.json();
}

export async function getProductById(id: number, options: GetProductOptions = {}): Promise<Product | null> {
  const { revalidate = 60 } = options;

  const res = await fetch(API_ENDPOINTS.PRODUCT_BY_ID(id), {
    next: { revalidate },
  } as RequestInit);

  if (!res.ok) return null;
  return res.json();
}
