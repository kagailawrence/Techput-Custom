import React from "react";
import ShopWithoutSidebar from "@/components/ShopWithoutSidebar";

import { Metadata } from "next";
import { SITE_NAME, buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: `Shop Catalog | ${SITE_NAME}`,
  description:
    "Explore our full catalog of laptops, desktops, networking hardware, storage, printers, and computer accessories in Kenya.",
  path: "/shop-without-sidebar",
});

const ShopWithoutSidebarPage = () => {
  return (
    <main>
      <ShopWithoutSidebar />
    </main>
  );
};

export default ShopWithoutSidebarPage;
