import React from "react";
import BlogGridWithSidebar from "@/components/BlogGridWithSidebar";

import { Metadata } from "next";
import { SITE_NAME, buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: `Tech Blog & News | ${SITE_NAME}`,
  description:
    "Explore technology news, product reviews, and IT guides from Techput Solutions LTD in Kenya.",
  path: "/blogs/blog-grid-with-sidebar",
});

const BlogGridWithSidebarPage = () => {
  return (
    <>
      <BlogGridWithSidebar />
    </>
  );
};

export default BlogGridWithSidebarPage;
