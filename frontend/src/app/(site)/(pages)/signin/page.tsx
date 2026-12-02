import Signin from "@/components/Auth/Signin";
import React from "react";
import { Metadata } from "next";
import { SITE_NAME, buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: `Sign In | ${SITE_NAME}`,
  description: "Sign in to your Techput Solutions LTD customer account.",
  path: "/signin",
  noIndex: true,
});

const SigninPage = () => {
  return (
    <main>
      <Signin />
    </main>
  );
};

export default SigninPage;
