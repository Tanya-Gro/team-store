import type { PAGES } from "./constants";

export type Page = (typeof PAGES)[number];
export type PageConfig = {
  value: Page;
  title: string;
  component: () => HTMLElement;
};
