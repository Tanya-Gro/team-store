import { appStore } from "@/app/store/app-store";
import { changePage } from "./change-page";
import { PAGES_CONFIG } from "./constants";
import { isPage } from "./is-page";
import { renderPage } from "./render-page";
import type { Page } from "./types";

export const router = (): void => {
  const handleRoute = (): void => {
    const hash = globalThis.location.hash.slice(1).trim();
    const targetPage: Page = hash === "" ? PAGES_CONFIG.about.value : isPage(hash) ? hash : "error";
    if (targetPage !== hash) changePage(targetPage);
    if (targetPage !== "error") appStore.setPage(targetPage);
    renderPage(targetPage);
  };

  globalThis.addEventListener("hashchange", handleRoute);
  handleRoute();
};
