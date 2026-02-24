import { getProducts, getProductsShuffled, getProduct, getProductById } from '../server/products';
import type { Product } from '@repo/types';

const createMockProduct = (id: number): Product => ({
  id,
  title: `Product ${id}`,
  description: `Description ${id}`,
  price: id * 10,
  discountPercentage: 5,
  rating: 4.5,
  stock: 100,
  brand: 'TestBrand',
  category: 'test-category',
  tags: ['tag1', 'tag2'],
  thumbnail: `/img${id}.jpg`,
  images: [`/img${id}.jpg`],
  sku: `SKU-${id}`,
  weight: 1,
  dimensions: { width: 10, height: 10, depth: 10 },
  warrantyInformation: '1 year',
  shippingInformation: 'Ships in 2 days',
  availabilityStatus: 'In Stock',
  reviews: [],
  returnPolicy: '30 days',
  minimumOrderQuantity: 1,
  meta: {
    createdAt: '2024-01-01',
    updatedAt: '2024-01-01',
    barcode: '123456',
    qrCode: 'qr-code',
  },
});

const mockProducts: Product[] = Array.from({ length: 12 }, (_, i) => createMockProduct(i + 1));

const mockFetch = jest.fn();
(globalThis as unknown as { fetch: typeof fetch }).fetch = mockFetch;

describe('Server Products Service', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('getProducts', () => {
    it('fetches products with default options', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => ({ products: mockProducts }),
      });

      const products = await getProducts();

      expect(mockFetch).toHaveBeenCalledTimes(1);
      expect(mockFetch).toHaveBeenCalledWith(
        expect.stringContaining('limit=30'),
        expect.objectContaining({ next: { revalidate: expect.any(Number) } })
      );
      expect(products).toEqual(mockProducts);
    });

    it('fetches products with custom limit', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => ({ products: mockProducts.slice(0, 5) }),
      });

      const products = await getProducts({ limit: 5 });

      expect(mockFetch).toHaveBeenCalledWith(
        expect.stringContaining('limit=5'),
        expect.any(Object)
      );
      expect(products).toHaveLength(5);
    });

    it('fetches products with custom revalidate time', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => ({ products: mockProducts }),
      });

      await getProducts({ revalidate: 120 });

      expect(mockFetch).toHaveBeenCalledWith(
        expect.any(String),
        expect.objectContaining({ next: { revalidate: 120 } })
      );
    });

    it('throws error when fetch fails', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: false,
        status: 500,
      });

      await expect(getProducts()).rejects.toThrow('Failed to fetch products');
    });
  });

  describe('getProductsShuffled', () => {
    it('shuffles first 10 products', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => ({ products: mockProducts }),
      });

      const consoleSpy = jest.spyOn(console, 'log').mockImplementation();
      const products = await getProductsShuffled();

      expect(products).toHaveLength(mockProducts.length);
      expect(consoleSpy).toHaveBeenCalledWith(
        expect.stringContaining('[Products ISR] Content shuffled'),
        expect.any(String)
      );
      consoleSpy.mockRestore();
    });

    it('keeps products after index 10 in original order', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => ({ products: mockProducts }),
      });

      jest.spyOn(console, 'log').mockImplementation();
      const products = await getProductsShuffled();

      // Products after index 10 should be in original order
      expect(products.slice(10)).toEqual(mockProducts.slice(10));
    });
  });

  describe('getProduct', () => {
    it('fetches product by slug (numeric string)', async () => {
      const mockProduct = mockProducts[0];
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockProduct,
      });

      const product = await getProduct('1');

      expect(mockFetch).toHaveBeenCalledTimes(1);
      expect(product).toEqual(mockProduct);
    });

    it('returns null for invalid slug (non-numeric)', async () => {
      const product = await getProduct('invalid-slug');

      expect(mockFetch).not.toHaveBeenCalled();
      expect(product).toBeNull();
    });

    it('returns null when fetch fails', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: false,
        status: 404,
      });

      const product = await getProduct('999');

      expect(product).toBeNull();
    });

    it('uses custom revalidate time', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockProducts[0],
      });

      await getProduct('1', { revalidate: 300 });

      expect(mockFetch).toHaveBeenCalledWith(
        expect.any(String),
        expect.objectContaining({ next: { revalidate: 300 } })
      );
    });
  });

  describe('getProductById', () => {
    it('fetches product by numeric ID', async () => {
      const mockProduct = mockProducts[0];
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockProduct,
      });

      const product = await getProductById(1);

      expect(mockFetch).toHaveBeenCalledTimes(1);
      expect(product).toEqual(mockProduct);
    });

    it('returns null when fetch fails', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: false,
        status: 404,
      });

      const product = await getProductById(999);

      expect(product).toBeNull();
    });

    it('uses default revalidate of 60 seconds', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockProducts[0],
      });

      await getProductById(1);

      expect(mockFetch).toHaveBeenCalledWith(
        expect.any(String),
        expect.objectContaining({ next: { revalidate: 60 } })
      );
    });

    it('uses custom revalidate time', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockProducts[0],
      });

      await getProductById(1, { revalidate: 180 });

      expect(mockFetch).toHaveBeenCalledWith(
        expect.any(String),
        expect.objectContaining({ next: { revalidate: 180 } })
      );
    });
  });
});
