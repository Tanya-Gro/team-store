import type { Product } from "@/data/types";
import { ALL_CATEGORIES } from "@/pages/catalog/types";
import type { CategoryFilter, FilterParams, SortOrder } from "@/pages/catalog/types";

export function filterBySearch(products: readonly Product[], search: string): Product[] {
  const normalized = search.trim().toLowerCase();
  if (!normalized) {
    return [...products];
  }
  return products.filter((item) => item.title.toLowerCase().includes(normalized));
}

export function filterByCategory(
  products: readonly Product[],
  category: CategoryFilter
): Product[] {
  if (category === ALL_CATEGORIES) {
    return [...products];
  }
  return products.filter((item) => item.category === category);
}

export function filterByPriceRange(
  products: readonly Product[],
  minPrice: number | null,
  maxPrice: number | null
): Product[] {
  return products.filter((item) => {
    const matchesMin = minPrice === null || Number.isNaN(minPrice) || item.price >= minPrice;
    const matchesMax = maxPrice === null || Number.isNaN(maxPrice) || item.price <= maxPrice;
    return matchesMin && matchesMax;
  });
}

export function sortProducts(products: readonly Product[], sort: SortOrder): Product[] {
  const copy = [...products];
  if (sort === "price-asc") {
    return copy.sort((a, b) => a.price - b.price);
  }
  if (sort === "price-desc") {
    return copy.sort((a, b) => b.price - a.price);
  }
  return copy;
}

export function filterSortProducts(products: readonly Product[], filters: FilterParams): Product[] {
  const bySearch = filterBySearch(products, filters.search);
  const byCategory = filterByCategory(bySearch, filters.category);
  const byPrice = filterByPriceRange(byCategory, filters.minPrice, filters.maxPrice);
  return sortProducts(byPrice, filters.sort);
}
