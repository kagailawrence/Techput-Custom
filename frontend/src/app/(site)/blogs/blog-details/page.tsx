import BlogDetails from "@/components/BlogDetails";
import React from "react";

import { Metadata } from "next";
import { SITE_NAME, buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: `Article | ${SITE_NAME}`,
  description:
    "In-depth technology articles, hardware recommendations, and IT solutions from Techput Solutions LTD.",
  path: "/blogs/blog-details",
});

const BlogDetailsPage = () => {
  return (
    <main>
      <BlogDetails />
    </main>
  );
};

export default BlogDetailsPage;
