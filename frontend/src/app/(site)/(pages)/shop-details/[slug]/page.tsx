import React, { Suspense } from "react";
import type { Metadata } from "next";
import ShopDetails from "@/components/ShopDetails";
import JsonLd from "@/components/Common/JsonLd";
import {
  buildBreadcrumbJsonLd,
  buildMetadata,
  buildProductJsonLd,
  getServerCatalog,
} from "@/lib/seo";
import { findProductBySlugOrId, getProductHref } from "@/lib/productUrl";

type ShopDetailsSlugPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({
  params,
}: ShopDetailsSlugPageProps): Promise<Metadata> {
  const { slug } = await params;
  const { products } = await getServerCatalog();
  const product = findProductBySlugOrId(products, slug);

  if (!product) {
    return buildMetadata({
      title: "Product Details",
      description:
        "View specifications, KSh pricing, and availability for genuine tech products at Techput Solutions LTD in Nairobi, Kenya.",
      path: `/shop-details/${encodeURIComponent(slug)}`,
    });
  }

  const effectivePrice =
    product.discountedPrice && product.discountedPrice > 0
      ? product.discountedPrice
      : product.price;
  const rawDescription =
    product.shortDescription ||
    product.description ||
    `Buy ${product.title} for KSh ${effectivePrice.toLocaleString("en-KE")} at Techput Solutions LTD in Nairobi, Kenya. Fast delivery & M-Pesa accepted.`;
  const cleanDescription = rawDescription
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  const description =
    cleanDescription.length > 155
      ? `${cleanDescription.slice(0, 152).replace(/\s+\S*$/, "")}...`
      : cleanDescription;

  const image =
    product.imgs?.previews?.[0] ||
    product.imgs?.thumbnails?.[0] ||
    "/images/logo/techput-logo.png";

  return buildMetadata({
    title: product.title,
    description,
    path: getProductHref(product),
    keywords: [
      product.title,
      `${product.title} price in Kenya`,
      `buy ${product.title} Nairobi`,
      product.category || "Electronics",
      `${product.category || "Electronics"} Kenya`,
      product.brand || "Techput",
      `${product.brand || "Techput"} Kenya`,
      "Nairobi CBD",
      "M-Pesa",
    ],
    image,
  });
}

const ShopDetailsSlugPage = async ({ params }: ShopDetailsSlugPageProps) => {
  const { slug } = await params;
  const { products } = await getServerCatalog();
  const product = findProductBySlugOrId(products, slug);

  const jsonLdItems: Array<Record<string, any>> = [];
  if (product) {
    jsonLdItems.push(buildProductJsonLd(product));
    jsonLdItems.push(
      buildBreadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Shop", path: "/shop-with-sidebar" },
        { name: product.title, path: getProductHref(product) },
      ])
    );
  }

  return (
    <main>
      {jsonLdItems.length > 0 && <JsonLd data={jsonLdItems} />}
      <Suspense fallback={null}>
        <ShopDetails productSlug={slug} />
      </Suspense>
    </main>
  );
};

export default ShopDetailsSlugPage;
