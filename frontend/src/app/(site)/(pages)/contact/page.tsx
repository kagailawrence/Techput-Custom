import Contact from "@/components/Contact";

import { Metadata } from "next";
import { SITE_NAME, buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: `Contact Us | ${SITE_NAME}`,
  description:
    "Contact Techput Solutions LTD in Nairobi CBD, Kenya via phone (+254 715 380 655), WhatsApp, or email (info@techput.co.ke) for tech orders, quotes, and support.",
  path: "/contact",
});

const ContactPage = () => {
  return (
    <main>
      <Contact />
    </main>
  );
};

export default ContactPage;
