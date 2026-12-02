import type { Metadata } from "next";
import { Product } from "@/types/product";
import { Category } from "@/types/category";
import fallbackProducts from "@/data/products.json";
import fallbackCategories from "@/data/categories.json";
import storeMeta from "@/data/store-meta.json";
import { normalizeCategoryImage, normalizeProductImages } from "@/lib/media";
import { getProductHref } from "@/lib/productUrl";

export const SITE_NAME = storeMeta.name || "Techput Solutions LTD";
export const SITE_DESCRIPTION =
  "Shop genuine laptops, desktops, networking, storage, printers & software in Nairobi, Kenya. Fast delivery & M-Pesa accepted.";

export const STORE_INFO = {
  name: SITE_NAME,
  legalName: "Techput Solutions LTD",
  email: "info@techput.co.ke",
  salesEmail: storeMeta.supportEmail || "sales@techput.co.ke",
  phone: storeMeta.supportPhone || "+254 715 380 655",
  whatsappNumber: storeMeta.whatsappNumber || "254715380655",
  addressLocality: "Nairobi",
  addressRegion: "Nairobi County",
  streetAddress: "Nairobi CBD",
  addressCountry: "KE",
  countryName: "Kenya",
  currency: storeMeta.currency || "KES",
  latitude: -1.286389,
  longitude: 36.817223,
  instagram: "https://www.instagram.com/techputsolutionsltd/",
};

export function getSiteUrl(): string {
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.SITE_URL ||
    "https://techput.co.ke";
  return raw.replace(/\/+$/, "");
}

export function absoluteUrl(path: string = "/"): string {
  if (!path) return getSiteUrl();
  if (/^https?:\/\//i.test(path)) return path;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${getSiteUrl()}${normalized}`;
}

export const KENYA_SEO_KEYWORDS: string[] = [
  "Techput Solutions LTD",
  "Techput Kenya",
  "Techput Nairobi",
  "computer shop Nairobi",
  "computer shop Nairobi CBD",
  "IT hardware Nairobi CBD",
  "electronics shop Kenya",
  "online tech store Kenya",
  "laptops Kenya",
  "laptops in Nairobi",
  "business laptops Kenya",
  "HP EliteBook Kenya",
  "Lenovo laptops Kenya",
  "MacBook Pro Kenya",
  "desktop computers Nairobi",
  "networking equipment Kenya",
  "TP-Link routers Kenya",
  "CCTV cameras Kenya",
  "surveillance systems Nairobi",
  "SSD and HDD Kenya",
  "external hard drives Nairobi",
  "printers and scanners Kenya",
  "computer accessories Nairobi CBD",
  "gaming consoles Kenya",
  "licensed software Kenya",
  "Kaspersky antivirus Kenya",
  "Windows Server license Kenya",
  "Lipa na M-Pesa electronics",
  "buy laptops online Kenya",
  "countrywide electronics delivery Kenya",
];

export const GEO_META_TAGS: Record<string, string> = {
  "geo.region": "KE-30",
  "geo.placename": "Nairobi, Kenya",
  "geo.position": `${STORE_INFO.latitude};${STORE_INFO.longitude}`,
  ICBM: `${STORE_INFO.latitude}, ${STORE_INFO.longitude}`,
  "content-language": "en-KE",
};

interface BuildMetadataOptions {
  title: string;
  description: string;
  path?: string;
  keywords?: string[];
  image?: string;
  noIndex?: boolean;
}

export function buildMetadata({
  title,
  description,
  path = "/",
  keywords = [],
  image = "/images/logo/techput-logo.png",
  noIndex = false,
}: BuildMetadataOptions): Metadata {
  const canonical = absoluteUrl(path);
  const ogImage = absoluteUrl(image);

  return {
    title,
    description,
    keywords: Array.from(new Set([...KENYA_SEO_KEYWORDS, ...keywords])),
    alternates: {
      canonical,
    },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: SITE_NAME,
      locale: "en_KE",
      type: "website",
      images: [
        {
          url: ogImage,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
    robots: noIndex
      ? {
          index: false,
          follow: false,
          googleBot: { index: false, follow: false },
        }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        },
    other: GEO_META_TAGS,
  };
}

const SERVER_API_URL =
  process.env.SERVER_API_URL ||
  process.env.NEXT_PUBLIC_SERVER_API_URL ||
  "http://localhost:4000/api";

async function fetchWithTimeout<T>(url: string, timeoutMs = 2500): Promise<T | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      signal: controller.signal,
      next: { revalidate: 300 },
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

export async function getServerCatalog(): Promise<{
  products: Product[];
  categories: Category[];
}> {
  const [apiProducts, apiCategories] = await Promise.all([
    fetchWithTimeout<Product[]>(`${SERVER_API_URL}/products`),
    fetchWithTimeout<Category[]>(`${SERVER_API_URL}/categories`),
  ]);

  const products = (
    Array.isArray(apiProducts) && apiProducts.length > 0
      ? apiProducts
      : (fallbackProducts as Product[])
  ).map(normalizeProductImages);

  const categories = (
    Array.isArray(apiCategories) && apiCategories.length > 0
      ? apiCategories
      : (fallbackCategories as Category[])
  ).map(normalizeCategoryImage);

  return { products, categories };
}

export function buildOrganizationJsonLd() {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "ComputerStore",
    "@id": `${siteUrl}/#organization`,
    name: STORE_INFO.name,
    legalName: STORE_INFO.legalName,
    url: siteUrl,
    logo: absoluteUrl("/images/logo/techput-logo.png"),
    image: absoluteUrl("/images/logo/techput-logo.png"),
    description: SITE_DESCRIPTION,
    telephone: STORE_INFO.phone,
    email: STORE_INFO.email,
    priceRange: "KES",
    currenciesAccepted: "KES",
    paymentAccepted: "M-Pesa, Cash on Delivery, Bank Transfer",
    address: {
      "@type": "PostalAddress",
      streetAddress: STORE_INFO.streetAddress,
      addressLocality: STORE_INFO.addressLocality,
      addressRegion: STORE_INFO.addressRegion,
      addressCountry: STORE_INFO.addressCountry,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: STORE_INFO.latitude,
      longitude: STORE_INFO.longitude,
    },
    areaServed: [
      {
        "@type": "City",
        name: "Nairobi",
      },
      {
        "@type": "Country",
        name: "Kenya",
      },
    ],
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: STORE_INFO.phone,
        contactType: "customer service",
        areaServed: "KE",
        availableLanguage: ["English", "Swahili"],
      },
      {
        "@type": "ContactPoint",
        telephone: STORE_INFO.phone,
        contactType: "sales",
        email: STORE_INFO.salesEmail,
        areaServed: "KE",
        availableLanguage: ["English", "Swahili"],
      },
    ],
    sameAs: [STORE_INFO.instagram],
  };
}

export function buildWebSiteJsonLd() {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    name: STORE_INFO.name,
    url: siteUrl,
    inLanguage: "en-KE",
    publisher: {
      "@id": `${siteUrl}/#organization`,
    },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${siteUrl}/shop-with-sidebar?search={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

export function buildProductJsonLd(product: Product) {
  const siteUrl = getSiteUrl();
  const productUrl = `${siteUrl}${getProductHref(product)}`;
  const rawImages =
    product.imgs?.previews?.length
      ? product.imgs.previews
      : product.imgs?.thumbnails || [];
  const images = rawImages
    .filter(Boolean)
    .map((img) => absoluteUrl(img));

  const effectivePrice =
    product.discountedPrice && product.discountedPrice > 0
      ? product.discountedPrice
      : product.price;

  const isInStock =
    (product.stockStatus || "instock").toLowerCase() !== "outofstock";

  const description =
    product.shortDescription?.trim() ||
    product.description?.trim() ||
    `Buy ${product.title} at Techput Solutions LTD in Nairobi, Kenya.`;

  const data: Record<string, any> = {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${productUrl}#product`,
    name: product.title,
    url: productUrl,
    description,
    image: images.length > 0 ? images : [absoluteUrl("/images/logo/techput-logo.png")],
    sku: product.sku || String(product.id),
    category: product.category || "Computer Hardware & Electronics",
    offers: {
      "@type": "Offer",
      url: productUrl,
      priceCurrency: "KES",
      price: effectivePrice,
      availability: isInStock
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
      itemCondition: "https://schema.org/NewCondition",
      seller: {
        "@type": "Organization",
        name: STORE_INFO.name,
        url: siteUrl,
      },
    },
  };

  if (product.brand) {
    data.brand = {
      "@type": "Brand",
      name: product.brand,
    };
  }

  if (product.reviews && product.reviews > 0) {
    data.aggregateRating = {
      "@type": "AggregateRating",
      ratingValue: "4.8",
      reviewCount: product.reviews,
    };
  }

  return data;
}

export function buildBreadcrumbJsonLd(
  items: Array<{ name: string; path: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}
