import { Category } from "@/types/category";
import React from "react";
import Image from "next/image";
import Link from "next/link";

const SingleItem = ({ item }: { item: Category }) => {
  const categorySlug = item.slug || encodeURIComponent(item.title);
  return (
    <Link
      href={`/shop-with-sidebar?category=${categorySlug}`}
      className="group flex flex-col items-center"
    >
      <div className="max-w-[130px] w-full bg-[#F2F3F8] h-32.5 rounded-full flex items-center justify-center mb-4 overflow-hidden p-4">
        <Image
          src={item.img}
          alt={item.title}
          width={82}
          height={62}
          className="object-contain max-h-20 w-auto"
        />
      </div>

      <div className="flex justify-center">
        <h3 className="inline-block font-medium text-center text-dark bg-linear-to-r from-blue to-blue bg-size-[0px_1px] bg-bottom-left bg-no-repeat transition-[background-size] duration-500 hover:bg-size-[100%_3px] group-hover:bg-size-[100%_1px] group-hover:text-blue">
          {item.title}
        </h3>
      </div>
    </Link>
  );
};

export default SingleItem;
