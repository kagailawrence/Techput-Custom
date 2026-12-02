import React from "react";
import Checkout from "@/components/Checkout";

import { Metadata } from "next";
import { SITE_NAME, buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: `Checkout | ${SITE_NAME}`,
  description: "Complete your order via Lipa na M-Pesa, Cash on Delivery, Bank Transfer, or WhatsApp at Techput Solutions LTD.",
  path: "/checkout",
  noIndex: true,
});

const CheckoutPage = () => {
  return (
    <main>
      <Checkout />
    </main>
  );
};

export default CheckoutPage;
