import { appStore } from "@/app/store/app-store";
import { category_labels, type Product } from "@/data/types";
import { formatPrice } from "@/utils/catalog-helpers";
import {
  getElementArticle,
  getElementButton,
  getElementDiv,
  getElementH3,
  getElementImg,
  getElementP,
  getElementSpan,
} from "@/utils/get-element";
import { resolveImageUrl } from "@/utils/resolve-image-url";

import "./product-card.css";

export function ProductCard(product: Product): HTMLElement {
  const media = getElementDiv({ classes: "product-card__media" });

  const img = getElementImg({
    classes: "product-card__img",
    attributes: {
      src: resolveImageUrl(product.image),
      alt: product.title,
      loading: "lazy",
    },
    events: {
      error: () => {
        img.remove();
        media.textContent = "🎄";
      },
    },
  });
  media.append(img);

  if (product.isPopular) {
    getElementSpan({
      classes: "badge product-card__popular-badge",
      text: "★ Хит",
      parent: media,
    });
  }

  const categoryBadge = getElementSpan({
    classes: "badge",
    text: category_labels[product.category],
  });

  const title = getElementH3({
    classes: "product-card__title",
    text: product.title,
  });

  const description = getElementP({
    classes: "product-card__desc",
    text: product.description,
  });

  const price = getElementSpan({
    classes: "product-card__price",
    text: formatPrice(product.price),
  });

  const addBtn = getElementButton({
    classes: product.inStock ? "btn btn--primary" : "btn product-card__btn--disabled",
    text: product.inStock ? "В корзину" : "Нет в наличии",
    attributes: {
      type: "button",
      ...(product.inStock ? {} : { disabled: "true" }),
    },
    events: product.inStock
      ? {
          click: () => {
            appStore.addToCart(product);
            addBtn.textContent = "Добавлено ✓";
            setTimeout(() => {
              addBtn.textContent = "В корзину";
            }, 700);
          },
        }
      : {},
  });

  const footer = getElementDiv({
    classes: "product-card__footer",
    children: [price, addBtn],
  });

  return getElementArticle({
    classes: `card product-card${product.inStock ? "" : " product-card--out-of-stock"}`,
    children: [media, categoryBadge, title, description, footer],
  });
}
