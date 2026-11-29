export const workshop_categories = ["sets", "candles", "ornaments", "wreaths", "textile"] as const;

export type WorkshopCategory = (typeof workshop_categories)[number];

export const category_labels: Record<WorkshopCategory, string> = {
  sets: "Подарочные наборы",
  candles: "Свечи ручной работы",
  ornaments: "Ёлочные игрушки",
  wreaths: "Рождественские венки",
  textile: "Праздничный текстиль",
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
