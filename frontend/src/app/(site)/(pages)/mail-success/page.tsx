import React from "react";
import MailSuccess from "@/components/MailSuccess";

import { Metadata } from "next";
import { SITE_NAME, buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: `Message Sent | ${SITE_NAME}`,
  description: "Your inquiry has been received by Techput Solutions LTD.",
  path: "/mail-success",
  noIndex: true,
});

const MailSuccessPage = () => {
  return (
    <main>
      <MailSuccess />
    </main>
  );
};

export default MailSuccessPage;
