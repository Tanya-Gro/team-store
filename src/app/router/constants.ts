import { AboutPage } from "@/pages/about/about";
import type { Page, PageConfig } from "./types";
import { CartPage } from "@/pages/cart/cart";
import { NotFoundPage } from "@/pages/not-found/not-found";
import { CatalogPage } from "@/pages/catalog/catalog";

export const PAGES = ["about", "catalog", "cart", "error"] as const;

export const PAGES_CONFIG: Record<Page, PageConfig> = {
  about: { value: "about", title: "О нас", component: () => AboutPage() },
  catalog: { value: "catalog", title: "Каталог", component: () => CatalogPage() },
  cart: { value: "cart", title: "Корзина", component: () => CartPage() },
  error: { value: "error", title: "Ошибка", component: () => NotFoundPage() },
} as const;
