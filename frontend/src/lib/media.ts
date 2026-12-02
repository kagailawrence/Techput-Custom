import { Category } from "@/types/category";
import { Product } from "@/types/product";

const SERVER_ORIGIN = (
  process.env.NEXT_PUBLIC_SERVER_ORIGIN || "http://localhost:4000"
).replace(/\/+$/, "");

/**
 * Resolve an uploaded media path (e.g. "/uploads/...") to the backend server URL.
 * Non-upload paths (such as "/images/..." or full URLs) are returned unchanged.
 */
export function resolveServerImageUrl(src?: string): string {
  if (!src) {
    return `${SERVER_ORIGIN}/uploads/woocommerce-placeholder.webp`;
  }
  if (/^https?:\/\//i.test(src)) {
    return src;
  }
  if (src.startsWith("/uploads/")) {
    return `${SERVER_ORIGIN}${src}`;
  }
  return src;
}

export function normalizeProductImages(product: Product): Product {
  return {
    ...product,
    imgs: {
      thumbnails: (product.imgs?.thumbnails || []).map(resolveServerImageUrl),
      previews: (product.imgs?.previews || []).map(resolveServerImageUrl),
    },
  };
}

export function normalizeCategoryImage(category: Category): Category {
  return {
    ...category,
    img: resolveServerImageUrl(category.img),
  };
}
