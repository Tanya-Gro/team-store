import { CURRENCY_SYMBOL } from "@/data/types";

export function formatPrice(price: number): string {
  const formatted = Number.isInteger(price) ? String(price) : price.toFixed(2);
  return `${formatted} ${CURRENCY_SYMBOL}`;
}
