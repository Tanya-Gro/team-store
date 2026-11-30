import { createEventEmitter } from "./event-emitter";
import type { Page } from "@/app/router/types";
import type { CartItem, Product } from "@/data/types";
import { loadCartFromStorage, saveCartToStorage } from "@/utils/cart";

type StoreEvents = {
  pageChange: Page;
  cartChange: readonly CartItem[];
  cartCountChange: number;
};

function createAppStore() {
  let currentPage: Page = "about";
  const cart: CartItem[] = loadCartFromStorage();
  let cartCount = cart.reduce((acc, prod) => acc + prod.quantity, 0);
  const emitter = createEventEmitter<StoreEvents>();

  const getCartCount = (): number => cartCount;

  const notifyCartUpdated = (): void => {
    emitter.emit("cartChange", getCart());
    emitter.emit("cartCountChange", getCartCount());
  };

  const getCart = (): CartItem[] => cart.map((item) => ({ ...item }));

  const setCart = (nextItems: CartItem[]): void => {
    cart.splice(0, cart.length, ...nextItems.map((item) => ({ ...item })));
    cartCount = cart.reduce((acc, prod) => acc + prod.quantity, 0);
    saveCartToStorage(cart);
    notifyCartUpdated();
  };

  return {
    getPage: (): Page => currentPage,

    setPage: (page: Page): void => {
      if (currentPage === page) return;
      currentPage = page;
      emitter.emit("pageChange", page);
    },

    getCart,
    getCartCount,
    setCart,

    addToCart: (product: Product): void => {
      const existing = cart.find((item) => item.id === product.id);
      cartCount += 1;
      if (existing) {
        existing.quantity += 1;
      } else {
        cart.push({ ...product, quantity: 1 });
      }
      saveCartToStorage(cart);
      notifyCartUpdated();
    },

    subscribe: emitter.on,
  };
}

export const appStore = createAppStore();
