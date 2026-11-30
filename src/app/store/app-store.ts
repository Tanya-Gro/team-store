import { createEventEmitter } from "./event-emitter";
import type { Page } from "@/app/router/types";
import type { Product } from "@/data/types";

export type CartItem = {
  product: Product;
  quantity: number;
};

type StoreEvents = {
  pageChange: Page;
  cartChange: readonly CartItem[];
  cartCountChange: number;
};

function createAppStore() {
  let currentPage: Page = "about";
  let cartCount = 0;
  const cart: CartItem[] = [];
  const emitter = createEventEmitter<StoreEvents>();

  const getCartCount = (): number => cartCount;

  const notifyCartUpdated = (): void => {
    emitter.emit("cartChange", getCart());
    emitter.emit("cartCountChange", getCartCount());
  };

  const getCart = (): CartItem[] => cart.map((item) => ({ ...item }));

  return {
    getPage: (): Page => currentPage,

    setPage: (page: Page): void => {
      if (currentPage === page) return;
      currentPage = page;
      emitter.emit("pageChange", page);
    },

    getCart,
    getCartCount,

    addToCart: (product: Product): void => {
      const existing = cart.find((item) => item.product.id === product.id);
      cartCount += 1;
      if (existing) {
        existing.quantity += 1;
      } else {
        cart.push({ product, quantity: 1 });
      }
      notifyCartUpdated();
    },

    subscribe: emitter.on,
  };
}

export const appStore = createAppStore();
