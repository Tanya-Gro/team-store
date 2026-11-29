import type { Page } from "@/app/router/types";
import { createEventEmitter } from "./event-emitter";

type StoreEvents = {
  pageChange: Page;
  cartCountChange: number;
};

function createAppStore() {
  let currentPage: Page = "about";
  let cartCount = 0;
  const emitter = createEventEmitter<StoreEvents>();

  return {
    getPage: (): Page => currentPage,

    setPage: (page: Page): void => {
      if (currentPage === page) return;
      currentPage = page;
      emitter.emit("pageChange", page);
    },

    getCartCount: (): number => cartCount,

    setCartCount: (count: number): void => {
      const safeCount = Math.max(0, count);
      if (cartCount === safeCount) return;
      cartCount = safeCount;
      emitter.emit("cartCountChange", safeCount);
    },

    subscribe: emitter.on,
  };
}

export const appStore = createAppStore();
