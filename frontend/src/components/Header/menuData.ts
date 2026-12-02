import { Menu } from "@/types/Menu";

export const menuData: Menu[] = [
  {
    id: 1,
    title: "Home",
    newTab: false,
    path: "/",
  },
  {
    id: 2,
    title: "Software",
    newTab: false,
    path: "/shop-with-sidebar?category=software",
  },
  {
    id: 3,
    title: "Phones & Tablets",
    newTab: false,
    path: "/shop-with-sidebar?category=phones-tablets",
  },
  {
    id: 4,
    title: "Shop",
    newTab: false,
    path: "/shop-with-sidebar",
  },
  {
    id: 5,
    title: "About us",
    newTab: false,
    path: "/about",
  },
  {
    id: 6,
    title: "Contact us",
    newTab: false,
    path: "/contact",
  },
];
