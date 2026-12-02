import { Product } from "@/types/product";

export function slugifyProductTitle(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function getProductHref(
  product: Pick<Product, "id" | "slug" | "title">
): string {
  const slug =
    product.slug?.trim() ||
    (product.title ? slugifyProductTitle(product.title) : "");
  return slug
    ? `/shop-details/${encodeURIComponent(slug)}`
    : `/shop-details?id=${product.id}`;
}

export function findProductBySlugOrId(
  products: Product[],
  slugOrId?: string
): Product | undefined {
  if (!slugOrId) return undefined;
  const decoded = decodeURIComponent(slugOrId).trim();
  if (!decoded) return undefined;

  const bySlug = products.find(
    (p) => p.slug?.toLowerCase() === decoded.toLowerCase()
  );
  if (bySlug) return bySlug;

  const byTitleSlug = products.find(
    (p) => p.title && slugifyProductTitle(p.title) === decoded.toLowerCase()
  );
  if (byTitleSlug) return byTitleSlug;

  const numericId = Number(decoded);
  if (Number.isFinite(numericId) && numericId > 0) {
    return products.find((p) => Number(p.id) === numericId);
  }

  return undefined;
}
