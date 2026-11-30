import type { Product } from "@/data/types";

export interface CartItem extends Product {
  quantity: number;
}

export interface CartTotals {
  subtotal: number;
  discount: number;
  total: number;
  promoApplied: boolean;
}

const CART_STORAGE_KEY = "cart_items";
const PROMO_CODE_SALE10 = "SALE10";
const DISCOUNT_RATE = 0.1;

export function calculateTotals(items: CartItem[], promoCode = ""): CartTotals {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const promoApplied = promoCode.trim().toUpperCase() === PROMO_CODE_SALE10;
  const discount = promoApplied ? subtotal * DISCOUNT_RATE : 0;
  const total = subtotal - discount;

  return {
    subtotal,
    discount,
    total,
    promoApplied,
  };
}

export function saveCartToStorage(items: CartItem[]): void {
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
}

export function loadCartFromStorage(): CartItem[] {
  try {
    const rawData = localStorage.getItem(CART_STORAGE_KEY);
    if (!rawData) {
      return [];
    }

    const parsedData: unknown = JSON.parse(rawData);
    return Array.isArray(parsedData) ? (parsedData as CartItem[]) : [];
  } catch {
    return [];
  }
}

export function changeItemQuantity(items: CartItem[], id: string, delta: number): CartItem[] {
  return items.flatMap((item) => {
    if (item.id !== id) return [item];

    const nextQuantity = item.quantity + delta;
    if (nextQuantity <= 0) return [];

    return [{ ...item, quantity: nextQuantity }];
  });
}

export function removeCartItem(items: CartItem[], id: string): CartItem[] {
  return items.filter((item) => item.id !== id);
}
