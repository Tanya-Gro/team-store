import { PAGES } from "./constants";
import type { Page } from "./types";

export const isPage = (path: string): path is Page => {
  return PAGES.includes(path as Page);
};
