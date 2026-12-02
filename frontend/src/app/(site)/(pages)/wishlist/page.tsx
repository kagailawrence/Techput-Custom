import React from "react";
import { Wishlist } from "@/components/Wishlist";
import { Metadata } from "next";
import { SITE_NAME, buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: `Wishlist | ${SITE_NAME}`,
  description: "View your saved hardware and electronics wishlist at Techput Solutions LTD.",
  path: "/wishlist",
  noIndex: true,
});

const WishlistPage = () => {
  return (
    <main>
      <Wishlist />
    </main>
  );
};

export default WishlistPage;
