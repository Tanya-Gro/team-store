import { About } from "@/pages/about/about";
import type { Page, PageConfig } from "./types";
import { Cart } from "@/pages/cart/cart";
import { NotFound } from "@/pages/not-found/not-found";
import { Catalog } from "@/pages/catalog/catalog";

export const PAGES = ["about", "catalog", "cart", "error"] as const;

export const PAGES_CONFIG: Record<Page, PageConfig> = {
  about: { value: "about", title: "О нас", component: () => About() },
  catalog: { value: "catalog", title: "Каталог", component: () => Catalog() },
  cart: { value: "cart", title: "Корзина", component: () => Cart() },
  error: { value: "error", title: "Ошибка", component: () => NotFound() },
} as const;
