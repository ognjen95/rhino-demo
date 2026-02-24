import type { SEOMetadata, Product, JurisdictionCode } from '@repo/types';

export const generateProductSEO = (
  product: Product,
  jurisdiction: JurisdictionCode
): SEOMetadata => {
  return {
    title: `${product.title} | Shop Now`,
    description: product.description.slice(0, 160),
    keywords: [product.category, product.brand, ...product.tags],
    ogImage: product.thumbnail,
    canonical: `/${jurisdiction}/product/${product.id}`,
  };
};

export const generateProductListSEO = (
  jurisdiction: JurisdictionCode,
  isAuthenticated: boolean
): SEOMetadata => {
  return {
    title: 'Products | Browse Our Collection',
    description: 'Explore our curated selection of premium products.',
    keywords: ['products', 'shop', 'collection'],
    noIndex: isAuthenticated,
    canonical: `/${jurisdiction}/products`,
  };
};

export const generateWelcomeSEO = (
  jurisdiction: JurisdictionCode,
  brandName: string
): SEOMetadata => {
  return {
    title: `${brandName} | Welcome`,
    description: `Welcome to ${brandName}. Discover our exclusive collection.`,
    keywords: [brandName.toLowerCase(), 'welcome', 'home'],
    canonical: `/${jurisdiction}`,
  };
};
