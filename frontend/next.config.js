/** @type {import('next').NextConfig} */
const serverOrigin = process.env.SERVER_ORIGIN || "http://localhost:4000";

const nextConfig = {
  images: {
    unoptimized: true,
  },
  sassOptions: {
    quietDeps: true,
    silenceDeprecations: [
      "import",
      "global-builtin",
      "color-functions",
      "if-function",
      "legacy-js-api",
    ],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "X-Robots-Tag",
            value: "index, follow",
          },
        ],
      },
      {
        source: "/(admin|api)/:path*",
        headers: [
          {
            key: "X-Robots-Tag",
            value: "noindex, nofollow",
          },
        ],
      },
      {
        source: "/(checkout|cart|my-account|wishlist)",
        headers: [
          {
            key: "X-Robots-Tag",
            value: "noindex, nofollow",
          },
        ],
      },
    ];
  },
  async rewrites() {
    return [
      {
        source: "/uploads/:path*",
        destination: `${serverOrigin}/uploads/:path*`,
      },
    ];
  },
};

module.exports = nextConfig;
