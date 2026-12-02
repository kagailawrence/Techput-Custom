export type Product = {
  title: string;
  reviews: number;
  price: number;
  discountedPrice: number;
  id: number;
  slug?: string;
  sku?: string;
  stockStatus?: string;
  category?: string;
  categories?: string[];
  categoryIds?: number[];
  brand?: string;
  shortDescription?: string;
  description?: string;
  imgs?: {
    thumbnails: string[];
    previews: string[];
  };
};
