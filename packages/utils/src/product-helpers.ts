import type { Product } from '@repo/types';

export const calculateDiscountedPrice = (product: Product): number => {
  const discount = product.price * (product.discountPercentage / 100);
  return Math.round((product.price - discount) * 100) / 100;
};

export const formatRating = (rating: number): string => {
  return rating.toFixed(1);
};

export const getStockStatus = (stock: number): 'in-stock' | 'low-stock' | 'out-of-stock' => {
  if (stock === 0) return 'out-of-stock';
  if (stock < 10) return 'low-stock';
  return 'in-stock';
};

export const truncateDescription = (description: string, maxLength: number = 100): string => {
  if (description.length <= maxLength) return description;
  return `${description.slice(0, maxLength).trim()}...`;
};

export const getProductSlug = (product: Product): string => {
  return product.id.toString();
};

export const sortProducts = (
  products: Product[],
  sortBy: 'price' | 'rating' | 'title',
  order: 'asc' | 'desc' = 'asc'
): Product[] => {
  return [...products].sort((a, b) => {
    let comparison = 0;
    switch (sortBy) {
      case 'price':
        comparison = a.price - b.price;
        break;
      case 'rating':
        comparison = a.rating - b.rating;
        break;
      case 'title':
        comparison = a.title.localeCompare(b.title);
        break;
    }
    return order === 'asc' ? comparison : -comparison;
  });
};

export const filterProductsByCategory = (
  products: Product[],
  category: string
): Product[] => {
  return products.filter((p) => p.category === category);
};

export const filterProductsByTags = (
  products: Product[],
  tags: string[]
): Product[] => {
  return products.filter((p) =>
    tags.some((tag) => p.tags.includes(tag))
  );
};
