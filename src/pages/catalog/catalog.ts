import { products } from "@/data/products";
import { category_options, CURRENCY_SYMBOL } from "@/data/types";
import {
  ALL_CATEGORIES,
  DEFAULT_FILTERS,
  type CategoryFilter,
  type FilterParams,
  type SortOrder,
} from "./types";
import {
  getElementButton,
  getElementDiv,
  getElementH2,
  getElementH3,
  getElementInput,
  getElementLabel,
  getElementOption,
  getElementP,
  getElementSection,
  getElementSelect,
} from "@/utils/get-element";
import { ProductCard } from "./product-card/product-card";
import { filterSortProducts } from "@/utils/filter-sort-products";

import "./catalog.css";

export const CatalogPage = (): HTMLElement => {
  const filters: FilterParams = { ...DEFAULT_FILTERS };

  const header = getElementDiv({
    classes: "catalog__header",
    children: [
      getElementH2({ text: "Новогодний каталог" }),
      getElementP({
        classes: "catalog__subtitle",
        text: "Зимний чай, свечи ручной работы, винтажные шары, венки и фонари для уютного праздника.",
      }),
    ],
  });

  const searchInput = getElementInput({
    classes: "input",
    attributes: { type: "search", placeholder: "Поиск по названию..." },
    events: {
      input: () => {
        filters.search = searchInput.value;
        updateList();
      },
    },
  });

  const categorySelect = getElementSelect({
    classes: "input",
    children: [
      getElementOption({
        text: "Все категории",
        attributes: { value: ALL_CATEGORIES },
      }),
      ...category_options.map(({ value, label }) =>
        getElementOption({ text: label, attributes: { value } })
      ),
    ],
    events: {
      change: () => {
        filters.category = categorySelect.value as CategoryFilter;
        updateList();
      },
    },
  });

  const minPriceInput = getElementInput({
    classes: "input",
    attributes: { type: "number", min: "0", step: "0.5", placeholder: "От" },
    events: {
      input: () => {
        filters.minPrice = minPriceInput.value === "" ? null : Number(minPriceInput.value);
        updateList();
      },
    },
  });

  const maxPriceInput = getElementInput({
    classes: "input",
    attributes: { type: "number", min: "0", step: "0.5", placeholder: "До" },
    events: {
      input: () => {
        filters.maxPrice = maxPriceInput.value === "" ? null : Number(maxPriceInput.value);
        updateList();
      },
    },
  });

  const sortSelect = getElementSelect({
    classes: "input",
    children: [
      getElementOption({ text: "По умолчанию", attributes: { value: "default" } }),
      getElementOption({
        text: "Цена: по возрастанию",
        attributes: { value: "price-asc" },
      }),
      getElementOption({
        text: "Цена: по убыванию",
        attributes: { value: "price-desc" },
      }),
    ],
    events: {
      change: () => {
        filters.sort = sortSelect.value as SortOrder;
        updateList();
      },
    },
  });

  const resetBtn = getElementButton({
    classes: "btn btn--accent",
    text: "Сбросить",
    attributes: { type: "button" },
    events: { click: () => resetAllFilters },
  });

  const statusText = getElementP({ classes: "catalog__status" });
  const gridContainer = getElementDiv({ classes: "grid" });

  const resetAllFilters = (): void => {
    Object.assign(filters, DEFAULT_FILTERS);
    searchInput.value = "";
    categorySelect.value = ALL_CATEGORIES;
    minPriceInput.value = "";
    maxPriceInput.value = "";
    sortSelect.value = "default";
    updateList();
  };

  const updateList = (): void => {
    const filtered = filterSortProducts(products, filters);
    statusText.textContent = `Найдено товаров: ${filtered.length}`;
    gridContainer.replaceChildren();

    if (filtered.length === 0) {
      gridContainer.className = "";
      gridContainer.append(
        getElementDiv({
          classes: "catalog-empty",
          children: [
            getElementH3({ text: "По вашему запросу ничего не найдено ❄️" }),
            getElementP({
              classes: "catalog__subtitle",
              text: "Попробуйте изменить строку поиска или сбросить фильтры.",
            }),
            getElementButton({
              classes: "btn btn--primary",
              text: "Сбросить фильтры",
              attributes: { type: "button" },
              events: { click: resetAllFilters },
            }),
          ],
        })
      );
      return;
    }

    gridContainer.className = "grid";
    gridContainer.append(...filtered.map(ProductCard));
  };

  resetBtn.addEventListener("click", resetAllFilters);

  const filtersPanel = getElementDiv({
    classes: "catalog-filters",
    children: [
      getElementDiv({
        classes: "catalog-filters__group",
        children: [
          getElementLabel({ classes: "catalog-filters__label", text: "Поиск" }),
          searchInput,
        ],
      }),
      getElementDiv({
        classes: "catalog-filters__group",
        children: [
          getElementLabel({ classes: "catalog-filters__label", text: "Категория" }),
          categorySelect,
        ],
      }),
      getElementDiv({
        classes: "catalog-filters__group",
        children: [
          getElementLabel({
            classes: "catalog-filters__label",
            text: `Цена, ${CURRENCY_SYMBOL}`,
          }),
          getElementDiv({
            classes: "catalog-filters__price-row",
            children: [minPriceInput, maxPriceInput],
          }),
        ],
      }),
      getElementDiv({
        classes: "catalog-filters__group",
        children: [
          getElementLabel({ classes: "catalog-filters__label", text: "Сортировка" }),
          sortSelect,
        ],
      }),
      resetBtn,
    ],
  });

  updateList();

  return getElementSection({
    classes: "container catalog",
    children: [header, filtersPanel, statusText, gridContainer],
  });
};
