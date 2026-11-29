import { appStore } from "@/app/store/app-store";
import { getElementButton, getElementDiv, getElementH2 } from "@/utils/get-element";

export const CatalogPage = () => {
  const content = getElementH2({ text: "Catalog Page" });

  const btn = getElementButton({
    classes: "header__btn",
    text: "implement items in cart",
    attributes: {
      type: "button",
    },
    events: {
      click: () => appStore.setCartCount(appStore.getCartCount() + 1),
    },
  });

  return getElementDiv({ children: [content, btn] });
};
