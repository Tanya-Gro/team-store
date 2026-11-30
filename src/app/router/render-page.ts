import { PAGES_CONFIG } from "./constants";
import type { Page } from "./types";

export async function renderPage(page: Page): Promise<void> {
  const Main = document.querySelector("main");
  if (!Main) return;

  Main.replaceChildren();

  const pageConfig = Object.hasOwn(PAGES_CONFIG, page) ? PAGES_CONFIG[page] : PAGES_CONFIG.error;

  const component = pageConfig.component();

  Main.appendChild(component);
}
