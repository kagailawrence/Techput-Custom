import React from "react";
import BlogGrid from "@/components/BlogGrid";

import { Metadata } from "next";
import { SITE_NAME, buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: `Tech Blog & Guides | ${SITE_NAME}`,
  description:
    "Read hardware buying guides, networking tips, and IT insights from Techput Solutions LTD in Nairobi, Kenya.",
  path: "/blogs/blog-grid",
});

const BlogGridPage = () => {
  return (
    <main>
      <BlogGrid />
    </main>
  );
};

export default BlogGridPage;
