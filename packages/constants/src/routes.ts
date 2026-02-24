export const ROUTES = {
  HOME: '',
  LOGIN: '/login',
  PRODUCTS: '/products',
  PRODUCT_DETAIL: '/product',
} as const;

export const buildRoute = (market: string, path: string, slug?: string): string => {
  const basePath = `/${market}${path}`;
  return slug ? `${basePath}/${slug}` : basePath;
};

export const getMarketFromPath = (pathname: string): string | null => {
  const segments = pathname.split('/').filter(Boolean);
  return segments[0] || null;
};

export const isValidMarket = (market: string): boolean => {
  return ['en', 'ca'].includes(market);
};
