import { changePage } from "@/app/router/change-page";
import { PAGES_CONFIG } from "@/app/router/constants";
import { appStore } from "@/app/store/app-store";
import {
  createElement,
  getElementButton,
  getElementH1,
  getElementHeader,
  getElementSpan,
} from "@/utils/get-element";
import "./header.css";
import type { Page } from "@/app/router/types";

function createCartIcon(): SVGSVGElement {
  const SVG_NS = `${"http://www.w3.org"}/2000/svg` as const;
  const svg = document.createElementNS(SVG_NS, "svg");
  svg.setAttribute("width", "22");
  svg.setAttribute("height", "22");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "2");

  const path = document.createElementNS(SVG_NS, "path");
  path.setAttribute(
    "d",
    "M6 6h15l-1.5 9h-12zM6 6L5 3H2M9 20a1 1 0 1 0 0-2 1 1 0 0 0 0 2zm9 0a1 1 0 1 0 0-2 1 1 0 0 0 0 2z"
  );
  svg.append(path);

  return svg;
}

export const Header = (): HTMLElement => {
  const navButtons = new Map<Page, HTMLButtonElement>();

  const createNavButton = (
    page: Page,
    content: string | SVGSVGElement,
    ariaLabel?: string
  ): HTMLButtonElement => {
    const isText = typeof content === "string";

    const button = getElementButton({
      classes: "btn header__btn",
      text: isText ? content : undefined,
      attributes: {
        type: "button",
        "data-page": page,
        ...(ariaLabel ? { "aria-label": ariaLabel } : {}),
      },
      events: {
        click: () => changePage(page),
      },
    });

    if (!isText) {
      button.append(content);
    }

    navButtons.set(page, button);
    return button;
  };

  const heading = getElementH1({
    text: "Cozy Winter Gift Workshop",
  });

  const link = getElementSpan({
    attributes: {
      type: "button",
    },
    events: {
      click: () => changePage("about"),
    },
    children: [heading],
  });

  const aboutBtn = createNavButton(PAGES_CONFIG.about.value, PAGES_CONFIG.about.title);
  const catalogBtn = createNavButton(PAGES_CONFIG.catalog.value, PAGES_CONFIG.catalog.title);
  const cartBtn = createNavButton(PAGES_CONFIG.cart.value, createCartIcon(), "Cart");

  const cartBadge = getElementSpan({
    classes: "header__cart-badge header__cart-badge--hidden",
    text: "0",
    parent: cartBtn,
  });

  const updateActivePage = (activePage: Page): void => {
    navButtons.forEach((btn, page) => {
      btn.classList.toggle("header__btn--active", page === activePage);
    });
  };

  const updateCartBadge = (count: number): void => {
    cartBadge.textContent = String(count);
    cartBadge.classList.toggle("header__cart-badge--hidden", count === 0);
  };

  updateActivePage(appStore.getPage());
  updateCartBadge(appStore.getCartCount());

  appStore.subscribe("pageChange", updateActivePage);
  appStore.subscribe("cartCountChange", updateCartBadge);

  const nav = createElement({
    tag: "nav",
    classes: "header__inner",
    attributes: { "aria-label": "Main navigation" },
    children: [aboutBtn, catalogBtn, cartBtn],
  });

  return getElementHeader({
    classes: "header",
    children: [link, nav],
  });
};
