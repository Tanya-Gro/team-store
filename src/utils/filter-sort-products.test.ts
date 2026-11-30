import { describe, expect, it } from "vitest";
import type { Product } from "@/data/types";
import {
  filterByCategory,
  filterByPriceRange,
  filterBySearch,
  filterSortProducts,
  sortProducts,
} from "./filter-sort-products";
import { formatPrice } from "./format-price";
import { ALL_CATEGORIES, DEFAULT_FILTERS } from "@/pages/catalog/types";

const MOCK_PRODUCTS: Product[] = [
  {
    id: "1",
    title: "Чай «Зимний лес»",
    description: "Описание 1",
    price: 12.5,
    category: "tea",
    image: "/img1.jpg",
    inStock: true,
    isPopular: true,
  },
  {
    id: "2",
    title: "Свеча «Лесной мох»",
    description: "Описание 2",
    price: 5.5,
    category: "candles",
    image: "/img2.jpg",
    inStock: true,
    isPopular: false,
  },
  {
    id: "3",
    title: "Венок «Северная ель»",
    description: "Описание 3",
    price: 22,
    category: "wreaths",
    image: "/img3.jpg",
    inStock: true,
    isPopular: false,
  },
  {
    id: "4",
    title: "Чай «Изумрудная ветвь»",
    description: "Описание 4",
    price: 15,
    category: "tea",
    image: "/img4.jpg",
    inStock: false,
    isPopular: false,
  },
];

describe("catalog-helpers", () => {
  describe("filterBySearch", () => {
    it("returns all products when search string is empty or whitespace", () => {
      expect(filterBySearch(MOCK_PRODUCTS, "")).toHaveLength(4);
      expect(filterBySearch(MOCK_PRODUCTS, "   ")).toHaveLength(4);
    });

    it("filters products by partial title case-insensitively", () => {
      const result = filterBySearch(MOCK_PRODUCTS, "ЧАЙ");
      expect(result.map((p) => p.id)).toEqual(["1", "4"]);
    });

    it("returns empty array when no titles match", () => {
      expect(filterBySearch(MOCK_PRODUCTS, "несуществующий товар")).toEqual([]);
    });
  });

  describe("filterByCategory", () => {
    it("returns all products when category is 'all'", () => {
      expect(filterByCategory(MOCK_PRODUCTS, ALL_CATEGORIES)).toHaveLength(4);
    });

    it("filters products by exact category", () => {
      const result = filterByCategory(MOCK_PRODUCTS, "candles");
      expect(result).toHaveLength(1);
      expect(result[0].id).toBe("2");
    });
  });

  describe("filterByPriceRange", () => {
    it("includes boundary values minPrice and maxPrice inclusively", () => {
      const result = filterByPriceRange(MOCK_PRODUCTS, 12.5, 15);
      expect(result.map((p) => p.id)).toEqual(["1", "4"]);
    });

    it("applies only minPrice when maxPrice is null", () => {
      const result = filterByPriceRange(MOCK_PRODUCTS, 15, null);
      expect(result.map((p) => p.id)).toEqual(["3", "4"]);
    });

    it("applies only maxPrice when minPrice is null", () => {
      const result = filterByPriceRange(MOCK_PRODUCTS, null, 12.5);
      expect(result.map((p) => p.id)).toEqual(["1", "2"]);
    });
  });

  describe("sortProducts", () => {
    it("preserves original order on 'default' without mutating input", () => {
      const result = sortProducts(MOCK_PRODUCTS, "default");
      expect(result.map((p) => p.id)).toEqual(["1", "2", "3", "4"]);
      expect(result).not.toBe(MOCK_PRODUCTS);
    });

    it("sorts by price ascending", () => {
      const result = sortProducts(MOCK_PRODUCTS, "price-asc");
      expect(result.map((p) => p.price)).toEqual([5.5, 12.5, 15, 22]);
    });

    it("sorts by price descending", () => {
      const result = sortProducts(MOCK_PRODUCTS, "price-desc");
      expect(result.map((p) => p.price)).toEqual([22, 15, 12.5, 5.5]);
    });
  });

  describe("filterAndSortProducts", () => {
    it("applies search, category, price range, and sorting together", () => {
      const result = filterSortProducts(MOCK_PRODUCTS, {
        ...DEFAULT_FILTERS,
        search: "чай",
        category: "tea",
        minPrice: 10,
        maxPrice: 20,
        sort: "price-desc",
      });

      expect(result.map((p) => p.id)).toEqual(["4", "1"]);
    });

    it("returns empty array when combined filters match nothing", () => {
      const result = filterSortProducts(MOCK_PRODUCTS, {
        ...DEFAULT_FILTERS,
        category: "wreaths",
        maxPrice: 10,
      });

      expect(result).toEqual([]);
    });
  });

  describe("formatPrice", () => {
    it("formats integer and decimal prices with Euro symbol", () => {
      expect(formatPrice(15)).toBe("15 €");
      expect(formatPrice(12.5)).toBe("12.50 €");
    });
  });
});
