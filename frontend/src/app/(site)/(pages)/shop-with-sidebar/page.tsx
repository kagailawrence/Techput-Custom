import React, { Suspense } from "react";
import type { Metadata } from "next";
import ShopWithSidebar from "@/components/ShopWithSidebar";
import JsonLd from "@/components/Common/JsonLd";
import {
  SITE_NAME,
  buildBreadcrumbJsonLd,
  buildMetadata,
  getServerCatalog,
} from "@/lib/seo";

type ShopWithSidebarPageProps = {
  searchParams: Promise<{ category?: string; search?: string }>;
};

export async function generateMetadata({
  searchParams,
}: ShopWithSidebarPageProps): Promise<Metadata> {
  const { category, search } = await searchParams;

  if (category) {
    const { categories } = await getServerCatalog();
    const matched = categories.find(
      (c) => c.slug.toLowerCase() === category.toLowerCase()
    );
    const categoryTitle = matched?.title || category.replace(/-/g, " ");

    return buildMetadata({
      title: `${categoryTitle} in Kenya | ${SITE_NAME}`,
      description: `Shop genuine ${categoryTitle} in Nairobi, Kenya at Techput Solutions LTD. Competitive KSh prices, M-Pesa checkout, and fast nationwide delivery.`,
      path: `/shop-with-sidebar?category=${encodeURIComponent(category)}`,
      keywords: [categoryTitle, `${categoryTitle} Kenya`, `${categoryTitle} Nairobi`],
      image: matched?.img || "/images/logo/techput-logo.png",
    });
  }

  if (search) {
    return buildMetadata({
      title: `Search: ${search} | Shop | ${SITE_NAME}`,
      description: `Search results for "${search}" at Techput Solutions LTD — computers, networking, storage, and accessories in Kenya.`,
      path: `/shop-with-sidebar?search=${encodeURIComponent(search)}`,
      noIndex: true,
    });
  }

  return buildMetadata({
    title: `Shop All Technology Products | ${SITE_NAME}`,
    description:
      "Browse laptops, desktops, networking equipment, storage devices, printers, and computer accessories by category at Techput Solutions LTD in Nairobi, Kenya.",
    path: "/shop-with-sidebar",
  });
}

const ShopWithSidebarPage = async ({
  searchParams,
}: ShopWithSidebarPageProps) => {
  const { category } = await searchParams;
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Shop", path: "/shop-with-sidebar" },
    ...(category
      ? [
          {
            name: category.replace(/-/g, " "),
            path: `/shop-with-sidebar?category=${encodeURIComponent(category)}`,
          },
        ]
      : []),
  ];

  return (
    <main>
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <Suspense fallback={null}>
        <ShopWithSidebar />
      </Suspense>
    </main>
  );
};

export default ShopWithSidebarPage;
