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
import { getProductHref } from "@/lib/productUrl";

type ShopDetailsPageProps = {
  searchParams: Promise<{ id?: string }>;
};

export async function generateMetadata({
  searchParams,
}: ShopDetailsPageProps): Promise<Metadata> {
  const { id } = await searchParams;
  const productId = Number(id || 0);
  const { products } = await getServerCatalog();
  const product = products.find((p) => Number(p.id) === productId);

  if (!product) {
    return buildMetadata({
      title: "Product Details",
      description:
        "View specifications, KSh pricing, and availability for genuine tech products at Techput Solutions LTD in Nairobi, Kenya.",
      path: "/shop-details",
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

const ShopDetailsPage = async ({ searchParams }: ShopDetailsPageProps) => {
  const { id } = await searchParams;
  const productId = Number(id || 0);
  const { products } = await getServerCatalog();
  const product = products.find((p) => Number(p.id) === productId);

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
        <ShopDetails />
      </Suspense>
    </main>
  );
};

export default ShopDetailsPage;
