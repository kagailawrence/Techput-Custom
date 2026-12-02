import Home from "@/components/Home";
import type { Metadata } from "next";
import { SITE_DESCRIPTION, SITE_NAME, buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: `${SITE_NAME} | Your One-Stop Technology Shop in Kenya`,
  description: SITE_DESCRIPTION,
  path: "/",
  keywords: [
    "buy laptops Nairobi",
    "computer store Kenya",
    "networking routers switches Kenya",
    "printers Nairobi CBD",
  ],
});

export default function HomePage() {
  return (
    <>
      <Home />
    </>
  );
}
