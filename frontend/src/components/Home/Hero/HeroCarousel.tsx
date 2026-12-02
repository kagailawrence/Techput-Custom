"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import Link from "next/link";
import Image from "next/image";
import { resolveServerImageUrl } from "@/lib/media";

import "swiper/css/pagination";
import "swiper/css";

const heroSlides = [
  {
    id: "software",
    highlight: "100%",
    labelTop: "Genuine",
    labelBottom: "Software",
    title: "Kaspersky Premium Total Security – 5 Devices (1 Year)",
    description:
      "Protect your laptops, phones & business data in Kenya with genuine antivirus licenses. Instant delivery & M-Pesa accepted.",
    href: "/shop-details/kaspersky-premium-total-security-5-devices-1-year-kl1047q5efs",
    cta: "Shop Software",
    image: resolveServerImageUrl("/uploads/2026/01/KasperskyPremium.png"),
    alt: "Kaspersky Premium Total Security antivirus software in Kenya",
  },
  {
    id: "cctv",
    highlight: "24/7",
    labelTop: "CCTV &",
    labelBottom: "Security",
    title: "HD CCTV Cameras & Surveillance Systems in Kenya",
    description:
      "Crystal-clear night vision, mobile remote viewing & reliable security setups for homes, offices & shops across Nairobi and Kenya.",
    href: "/shop-with-sidebar?category=cctv-surveillance",
    cta: "Explore CCTV",
    image: "/images/categories/cctv-surveillance.jpg",
    alt: "HD CCTV surveillance cameras in Nairobi Kenya",
  },
  {
    id: "laptops-tablets",
    highlight: "2-in-1",
    labelTop: "Laptop &",
    labelBottom: "Tablet",
    title: "Lenovo IdeaPad 5 2-in-1 Touch Laptop & Tablet",
    description:
      "Intel Core i5, 512GB NVMe SSD & 14″ WUXGA touchscreen. Built for Kenyan students, creators & hybrid work with fast countrywide delivery.",
    href: "/shop-details/lenovo-ideapad-5-2-in-1-14irh9-intel-core-i5-13420h-8gb-lpddr5-5200-512gb-ssd-m-2-2242-pcie-4-04-nvme-windows-11-home-14-wuxga-touch-screen-83kx002jue",
    cta: "Shop 2-in-1",
    image: resolveServerImageUrl("/uploads/2026/01/83KX002JUE.png"),
    alt: "Lenovo IdeaPad 5 2-in-1 touchscreen laptop and tablet in Kenya",
  },
  {
    id: "laptops",
    highlight: "1 Yr",
    labelTop: "Official",
    labelBottom: "Warranty",
    title: "HP EliteBook 630 G10 – Intel Core i7 Laptop",
    description:
      "13th Gen Intel Core i7, 512GB NVMe SSD & durable business design. Top-rated corporate & university laptop in Nairobi at KSh 110,000.",
    href: "/shop-details/hp-elitebook-630-g10-intel-core-i7-1355u-8gb-ddr4-3200-512gb-pcie-nvme-ssd-freedos-13-3-fhd-1-year-warranty-816m8ea",
    cta: "Shop Laptops",
    image: resolveServerImageUrl("/uploads/2026/01/816M8EA.png"),
    alt: "HP EliteBook 630 G10 Core i7 laptop in Nairobi Kenya",
  },
  {
    id: "server-software",
    highlight: "3 Yr",
    labelTop: "Server",
    labelBottom: "License",
    title: "Windows Server 2022 Datacenter – 8 Core License Pack",
    description:
      "Genuine enterprise server licensing for Kenyan businesses, SACCOs & IT teams. Instant digital delivery, official support & M-Pesa/invoice billing.",
    href: "/shop-details/windows-server-2022-datacenter-8-core-license-pack-3-year",
    cta: "Shop Server Software",
    image: resolveServerImageUrl(
      "/uploads/2026/03/Windows-Server-2022-Datacenter-8-Core-License-Pack-3-Year.webp"
    ),
    alt: "Windows Server 2022 Datacenter 8 Core License Pack in Kenya",
  },
];

const HeroCarousal = () => {
  return (
    <Swiper
      spaceBetween={30}
      centeredSlides={true}
      autoplay={{
        delay: 4000,
        disableOnInteraction: false,
      }}
      pagination={{
        clickable: true,
      }}
      modules={[Autoplay, Pagination]}
      className="hero-carousel"
    >
      {heroSlides.map((slide) => (
        <SwiperSlide key={slide.id}>
          <div className="flex items-center justify-between pt-6 sm:pt-0 flex-col-reverse sm:flex-row">
            <div className="max-w-[394px] py-10 sm:py-15 lg:py-22 pl-4 sm:pl-7.5 lg:pl-12.5 pr-4">
              <div className="flex items-center gap-4 mb-6 sm:mb-8">
                <span className="block font-semibold text-heading-3 sm:text-heading-1 text-blue">
                  {slide.highlight}
                </span>
                <span className="block text-dark text-sm sm:text-custom-1 sm:leading-[24px]">
                  {slide.labelTop}
                  <br />
                  {slide.labelBottom}
                </span>
              </div>

              <h1 className="font-semibold text-dark text-xl sm:text-2xl lg:text-3xl mb-3">
                <Link href={slide.href} className="hover:text-blue transition">
                  {slide.title}
                </Link>
              </h1>

              <p className="text-dark-4 text-sm sm:text-base leading-relaxed">
                {slide.description}
              </p>

              <Link
                href={slide.href}
                className="inline-flex font-medium text-white text-custom-sm rounded-md bg-dark py-3 px-9 ease-out duration-200 hover:bg-blue mt-8"
              >
                {slide.cta}
              </Link>
            </div>

            <div className="flex items-center justify-center p-4 sm:pr-8">
              <Image
                src={slide.image}
                alt={slide.alt}
                width={340}
                height={340}
                className="w-[240px] sm:w-[310px] h-[240px] sm:h-[310px] object-contain"
              />
            </div>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default HeroCarousal;
