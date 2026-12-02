import React from "react";
import BlogDetailsWithSidebar from "@/components/BlogDetailsWithSidebar";

import { Metadata } from "next";
import { SITE_NAME, buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: `Article Details | ${SITE_NAME}`,
  description:
    "Read detailed tech guides and product insights from Techput Solutions LTD in Nairobi, Kenya.",
  path: "/blogs/blog-details-with-sidebar",
});

const BlogDetailsWithSidebarPage = () => {
  return (
    <main>
      <BlogDetailsWithSidebar />
    </main>
  );
};

export default BlogDetailsWithSidebarPage;
