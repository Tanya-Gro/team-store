export const workshop_categories = ["tea", "candles", "ornaments", "wreaths", "lanterns"] as const;

export type WorkshopCategory = (typeof workshop_categories)[number];

export const CURRENCY_SYMBOL = "€";
export const category_labels: Record<WorkshopCategory, string> = {
  tea: "Зимний чай",
  candles: "Свечи ручной работы",
  ornaments: "Ёлочные игрушки",
  wreaths: "Рождественские венки",
  lanterns: "Праздничные фонари",
};

export const category_options = workshop_categories.map((value) => ({
  value,
  label: category_labels[value],
}));

export interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  category: WorkshopCategory;
  image: string;
  inStock: boolean;
  isPopular: boolean;
}

export interface CartItem extends Product {
  quantity: number;
}
