import MyAccount from "@/components/MyAccount";
import React from "react";

import { Metadata } from "next";
import { SITE_NAME, buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: `My Account | ${SITE_NAME}`,
  description: "Manage your orders and account details at Techput Solutions LTD.",
  path: "/my-account",
  noIndex: true,
});

const MyAccountPage = () => {
  return (
    <main>
      <MyAccount />
    </main>
  );
};

export default MyAccountPage;
