import React from "react";
import Cart from "@/components/Cart";

import { Metadata } from "next";
import { SITE_NAME, buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: `Shopping Cart | ${SITE_NAME}`,
  description: "Review your selected tech products and proceed to checkout at Techput Solutions LTD.",
  path: "/cart",
  noIndex: true,
});

const CartPage = () => {
  return (
    <>
      <Cart />
    </>
  );
};

export default CartPage;
