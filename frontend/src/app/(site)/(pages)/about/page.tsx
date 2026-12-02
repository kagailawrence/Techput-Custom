import React from "react";
import Link from "next/link";
import Breadcrumb from "@/components/Common/Breadcrumb";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import { Metadata } from "next";
import { SITE_NAME, buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: `About Us | ${SITE_NAME}`,
  description:
    "Learn about Techput Solutions LTD in Nairobi CBD, Kenya — supplying genuine laptops, desktops, networking gear, storage, printers, and licensed software with fast Kenya-wide delivery.",
  path: "/about",
});

const AboutPage = () => {
  return (
    <main>
      <Breadcrumb title={"About Us"} pages={["About Us"]} />
      <section className="overflow-hidden py-20 bg-gray-2">
        <div className="max-w-[1170px] w-full mx-auto px-4 sm:px-8 xl:px-0">
          <div className="bg-white rounded-xl shadow-1 p-6 sm:p-10">
            <h2 className="font-semibold text-2xl sm:text-3xl text-dark mb-4">
              Techput Solutions LTD
            </h2>
            <p className="text-dark-3 mb-6 leading-relaxed">
              Your One-Stop Technology Shop in Kenya. We supply genuine
              computers, laptops, networking equipment, storage devices,
              printers, licensed software, phones, tablets, and computer
              accessories at competitive prices in KSh.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="rounded-lg bg-gray-1 p-5 border border-gray-3">
                <h3 className="font-medium text-lg text-dark mb-2">
                  Quality Hardware & Software
                </h3>
                <p className="text-sm text-dark-4">
                  Curated laptops, desktops, networking gear, storage, and
                  genuine software licenses for individuals and businesses.
                </p>
              </div>

              <div className="rounded-lg bg-gray-1 p-5 border border-gray-3">
                <h3 className="font-medium text-lg text-dark mb-2">
                  Fast Delivery Across Kenya
                </h3>
                <p className="text-sm text-dark-4">
                  Free Nairobi CBD delivery/pickup, same-day Nairobi rider
                  delivery, and reliable upcountry courier shipping.
                </p>
              </div>

              <div className="rounded-lg bg-gray-1 p-5 border border-gray-3">
                <h3 className="font-medium text-lg text-dark mb-2">
                  Flexible Local Payments
                </h3>
                <p className="text-sm text-dark-4">
                  Pay conveniently via Lipa na M-Pesa, Cash on Delivery, or
                  Bank Transfer, or order directly on WhatsApp.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/shop-with-sidebar"
                className="inline-flex font-medium text-white bg-blue py-3 px-7 rounded-md ease-out duration-200 hover:bg-blue-dark"
              >
                Browse Shop
              </Link>
              <a
                href={getWhatsAppUrl(
                  "Hello Techput Solutions LTD, I would like to learn more about your products."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex font-medium text-white bg-[#25D366] py-3 px-7 rounded-md ease-out duration-200 hover:bg-[#1ebe5d]"
              >
                Chat on WhatsApp (+254 715 380 655)
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default AboutPage;
