export const API_ENDPOINTS = {
  PRODUCTS: 'https://dummyjson.com/products',
  PRODUCT_BY_ID: (id: number) => `https://dummyjson.com/products/${id}`,
  PRODUCTS_SEARCH: (query: string) => `https://dummyjson.com/products/search?q=${query}`,
  PRODUCTS_BY_CATEGORY: (category: string) => `https://dummyjson.com/products/category/${category}`,
  CATEGORIES: 'https://dummyjson.com/products/categories',
} as const;

export const API_CONFIG = {
  DEFAULT_LIMIT: 30,
  MAX_LIMIT: 100,
  REVALIDATE_SECONDS: 300,
} as const;

export const CACHE_TAGS = {
  PRODUCTS: 'products',
  PRODUCT: (id: number) => `product-${id}`,
  CATEGORIES: 'categories',
} as const;
