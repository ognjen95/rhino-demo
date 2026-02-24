import type { BrandConfig } from '@repo/types';
import { getProductsShuffled } from '@repo/services/server';
import { ProductGrid } from '@repo/ui/product-grid';

interface ProductsGridContainerProps {
  market: string;
  brand: BrandConfig;
}

export async function ProductsGridContainer({ market, brand }: ProductsGridContainerProps) {
  const products = await getProductsShuffled();

  return (
    <ProductGrid
      products={products}
      market={market}
      variant={brand.productCard.variant}
      showTags={brand.productCard.showTags}
      thumbnailCount={brand.productCard.thumbnailCount}
      titlePosition={brand.productCard.titlePosition}
      buttonAlert={brand.buttonAlert}
    />
  );
}
