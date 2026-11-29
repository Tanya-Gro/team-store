import { PAGES_CONFIG } from "./constants";

export function changePage(page: string = PAGES_CONFIG.about.value): void {
  globalThis.location.hash = page;
}
