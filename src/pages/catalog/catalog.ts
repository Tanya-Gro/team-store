import { products } from "@/data/products";
import { category_options, CURRENCY_SYMBOL } from "@/data/types";
import {
  ALL_CATEGORIES,
  DEFAULT_FILTERS,
  filterAndSortProducts,
  type CategoryFilter,
  type FilterParams,
  type SortOrder,
} from "@/utils/catalog-helpers";
import {
  createElement,
  getElementButton,
  getElementDiv,
  getElementH2,
  getElementH3,
  getElementInput,
  getElementP,
  getElementSection,
} from "@/utils/get-element";
import "./catalog.css";
import { ProductCard } from "./product-card/product-card";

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
  });

  const categorySelect = createElement({
    tag: "select",
    classes: "input",
    children: [
      createElement({
        tag: "option",
        text: "Все категории",
        attributes: { value: ALL_CATEGORIES },
      }),
      ...category_options.map(({ value, label }) =>
        createElement({ tag: "option", text: label, attributes: { value } })
      ),
    ],
  });

  const minPriceInput = getElementInput({
    classes: "input",
    attributes: { type: "number", min: "0", step: "0.5", placeholder: "От" },
  });

  const maxPriceInput = getElementInput({
    classes: "input",
    attributes: { type: "number", min: "0", step: "0.5", placeholder: "До" },
  });

  const sortSelect = createElement({
    tag: "select",
    classes: "input",
    children: [
      createElement({ tag: "option", text: "По умолчанию", attributes: { value: "default" } }),
      createElement({
        tag: "option",
        text: "Цена: по возрастанию",
        attributes: { value: "price-asc" },
      }),
      createElement({
        tag: "option",
        text: "Цена: по убыванию",
        attributes: { value: "price-desc" },
      }),
    ],
  });

  const resetBtn = getElementButton({
    classes: "btn btn--accent",
    text: "Сбросить",
    attributes: { type: "button" },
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
    renderList();
  };

  const renderList = (): void => {
    const filtered = filterAndSortProducts(products, filters);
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

  searchInput.addEventListener("input", () => {
    filters.search = searchInput.value;
    renderList();
  });

  categorySelect.addEventListener("change", () => {
    filters.category = categorySelect.value as CategoryFilter;
    renderList();
  });

  minPriceInput.addEventListener("input", () => {
    filters.minPrice = minPriceInput.value === "" ? null : Number(minPriceInput.value);
    renderList();
  });

  maxPriceInput.addEventListener("input", () => {
    filters.maxPrice = maxPriceInput.value === "" ? null : Number(maxPriceInput.value);
    renderList();
  });

  sortSelect.addEventListener("change", () => {
    filters.sort = sortSelect.value as SortOrder;
    renderList();
  });

  resetBtn.addEventListener("click", resetAllFilters);

  const filtersPanel = getElementDiv({
    classes: "catalog-filters",
    children: [
      getElementDiv({
        classes: "catalog-filters__group",
        children: [
          createElement({ tag: "label", classes: "catalog-filters__label", text: "Поиск" }),
          searchInput,
        ],
      }),
      getElementDiv({
        classes: "catalog-filters__group",
        children: [
          createElement({ tag: "label", classes: "catalog-filters__label", text: "Категория" }),
          categorySelect,
        ],
      }),
      getElementDiv({
        classes: "catalog-filters__group",
        children: [
          createElement({
            tag: "label",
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
          createElement({ tag: "label", classes: "catalog-filters__label", text: "Сортировка" }),
          sortSelect,
        ],
      }),
      resetBtn,
    ],
  });

  renderList();

  return getElementSection({
    classes: "container catalog",
    children: [header, filtersPanel, statusText, gridContainer],
  });
};
