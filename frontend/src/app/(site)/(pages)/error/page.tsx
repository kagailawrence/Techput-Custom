import React from "react";
import Error from "@/components/Error";

import { Metadata } from "next";
import { SITE_NAME, buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: `Page Not Found | ${SITE_NAME}`,
  description: "The requested page could not be found on Techput Solutions LTD.",
  path: "/error",
  noIndex: true,
});

const ErrorPage = () => {
  return (
    <main>
      <Error />
    </main>
  );
};

export default ErrorPage;
