"use client";

import { useEffect, useState } from "react";
import { Category } from "@/types/category";
import { Product } from "@/types/product";
import initialProducts from "@/components/Shop/shopData";
import initialCategories from "@/components/Home/Categories/categoryData";
import { normalizeCategoryImage, normalizeProductImages } from "@/lib/media";

export function useProducts(): Product[] {
  const [products, setProducts] = useState<Product[]>(initialProducts);

  useEffect(() => {
    let active = true;
    fetch("/api/products", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && Array.isArray(data)) {
          setProducts(data.map(normalizeProductImages));
        }
      })
      .catch(() => {
        // Keep initial fallback if backend is unreachable
      });
    return () => {
      active = false;
    };
  }, []);

  return products;
}

export function useCategories(): Category[] {
  const [categories, setCategories] = useState<Category[]>(initialCategories);

  useEffect(() => {
    let active = true;
    fetch("/api/categories", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && Array.isArray(data)) {
          setCategories(data.map(normalizeCategoryImage));
        }
      })
      .catch(() => {
        // Keep initial fallback if backend is unreachable
      });
    return () => {
      active = false;
    };
  }, []);

  return categories;
}
