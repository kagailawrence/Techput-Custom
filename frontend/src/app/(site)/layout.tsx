import type { Metadata } from "next";
import "../css/euclid-circular-a-font.css";
import "../css/style.css";
import SiteShell from "@/components/Common/SiteShell";
import JsonLd from "@/components/Common/JsonLd";
import {
  GEO_META_TAGS,
  KENYA_SEO_KEYWORDS,
  SITE_DESCRIPTION,
  SITE_NAME,
  absoluteUrl,
  buildOrganizationJsonLd,
  buildWebSiteJsonLd,
  getSiteUrl,
} from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: `${SITE_NAME} | Your One-Stop Technology Shop in Kenya`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: KENYA_SEO_KEYWORDS,
  authors: [{ name: SITE_NAME, url: getSiteUrl() }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: absoluteUrl("/"),
  },
  openGraph: {
    type: "website",
    locale: "en_KE",
    url: absoluteUrl("/"),
    siteName: SITE_NAME,
    title: `${SITE_NAME} | Your One-Stop Technology Shop in Kenya`,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: absoluteUrl("/images/logo/techput-logo.png"),
        alt: SITE_NAME,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} | Your One-Stop Technology Shop in Kenya`,
    description: SITE_DESCRIPTION,
    images: [absoluteUrl("/images/logo/techput-logo.png")],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  other: GEO_META_TAGS,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-KE" suppressHydrationWarning={true}>
      <body>
        <JsonLd data={[buildOrganizationJsonLd(), buildWebSiteJsonLd()]} />
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
