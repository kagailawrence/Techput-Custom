import Signup from "@/components/Auth/Signup";
import React from "react";

import { Metadata } from "next";
import { SITE_NAME, buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: `Create Account | ${SITE_NAME}`,
  description: "Create a customer account with Techput Solutions LTD in Kenya.",
  path: "/signup",
  noIndex: true,
});

const SignupPage = () => {
  return (
    <main>
      <Signup />
    </main>
  );
};

export default SignupPage;
