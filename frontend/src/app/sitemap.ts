import type { MetadataRoute } from "next";
import { absoluteUrl, getServerCatalog, getSiteUrl } from "@/lib/seo";
import { getProductHref } from "@/lib/productUrl";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = getSiteUrl();
  const now = new Date();
  const { products, categories } = await getServerCatalog();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${siteUrl}/`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${siteUrl}/shop-with-sidebar`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/shop-without-sidebar`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.8,
    },
    {
      url: `${siteUrl}/about`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${siteUrl}/contact`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${siteUrl}/blogs/blog-grid`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.7,
    },
    {
      url: `${siteUrl}/blogs/blog-grid-with-sidebar`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.6,
    },
    {
      url: `${siteUrl}/blogs/blog-details`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.6,
    },
    {
      url: `${siteUrl}/blogs/blog-details-with-sidebar`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.6,
    },
  ];

  const categoryRoutes: MetadataRoute.Sitemap = categories
    .filter((cat) => Boolean(cat.slug))
    .map((cat) => ({
      url: `${siteUrl}/shop-with-sidebar?category=${encodeURIComponent(cat.slug)}`,
      lastModified: now,
      changeFrequency: "daily" as const,
      priority: 0.8,
      images: cat.img ? [absoluteUrl(cat.img)] : undefined,
    }));

  const productRoutes: MetadataRoute.Sitemap = products
    .filter((product) => Boolean(product.id))
    .map((product) => {
      const rawImgs =
        product.imgs?.previews?.length
          ? product.imgs.previews
          : product.imgs?.thumbnails || [];
      const images = Array.from(
        new Set(rawImgs.filter(Boolean).map((img) => absoluteUrl(img)))
      );

      return {
        url: `${siteUrl}${getProductHref(product)}`,
        lastModified: now,
        changeFrequency: "weekly" as const,
        priority: 0.8,
        images: images.length > 0 ? images : undefined,
      };
    });

  return [...staticRoutes, ...categoryRoutes, ...productRoutes];
}
