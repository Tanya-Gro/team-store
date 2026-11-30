import type { WorkshopCategory } from "@/data/types";

export const ALL_CATEGORIES = "all" as const;

export type CategoryFilter = typeof ALL_CATEGORIES | WorkshopCategory;
export type SortOrder = "default" | "price-asc" | "price-desc";

export interface FilterParams {
  search: string;
  category: CategoryFilter;
  minPrice: number | null;
  maxPrice: number | null;
  sort: SortOrder;
}

export const DEFAULT_FILTERS: FilterParams = {
  search: "",
  category: ALL_CATEGORIES,
  minPrice: null,
  maxPrice: null,
  sort: "default",
};
