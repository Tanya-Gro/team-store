import "./cart.css";

import { products } from "@/data/products";
import { CURRENCY_SYMBOL, type Product } from "@/data/types";
import {
  createElement,
  getElementButton,
  getElementDiv,
  getElementForm,
  getElementH1,
  getElementH2,
  getElementInput,
  getElementP,
  getElementSection,
  getElementSpan,
} from "@/utils/get-element";

interface CartItem extends Product {
  quantity: number;
}

const mockItems: CartItem[] = products.slice(0, 3).map((item, index) => ({
  ...item,
  quantity: index + 1,
}));

function createCartItemElement(item: CartItem): HTMLElement {
  const itemTotal = (item.price * item.quantity).toFixed(2);

  const image = createElement({
    tag: "img",
    classes: "cart-item__img",
    attributes: {
      src: item.image,
      alt: item.title,
    },
  });

  const decreaseBtn = getElementButton({
    classes: "btn cart-item__btn",
    text: "-",
    attributes: {
      type: "button",
      "aria-label": "Уменьшить количество",
    },
  });

  const quantityOutput = createElement({
    tag: "output",
    classes: "cart-item__quantity",
    text: String(item.quantity),
  });

  const increaseBtn = getElementButton({
    classes: "btn cart-item__btn",
    text: "+",
    attributes: {
      type: "button",
      "aria-label": "Увеличить количество",
    },
  });

  const controls = getElementDiv({
    classes: "cart-item__controls",
    attributes: {
      role: "group",
      "aria-label": "Количество товара",
    },
    children: [decreaseBtn, quantityOutput, increaseBtn],
  });

  const info = getElementDiv({
    classes: "cart-item__info",
    children: [
      getElementH2({ classes: "cart-item__title", text: item.title }),
      getElementP({
        classes: "cart-item__price",
        text: `${item.price.toFixed(2)} ${CURRENCY_SYMBOL}`,
      }),
      controls,
    ],
  });

  const totalBlock = getElementDiv({
    classes: "cart-item__total",
    children: [
      getElementSpan({
        classes: "cart-item__total-price",
        text: `${itemTotal} ${CURRENCY_SYMBOL}`,
      }),
      getElementButton({
        classes: "btn btn--accent cart-item__remove",
        text: "Удалить",
        attributes: {
          type: "button",
          "aria-label": `Удалить ${item.title}`,
        },
      }),
    ],
  });

  return createElement({
    tag: "article",
    classes: "cart-item",
    children: [image, info, totalBlock],
  });
}

function createSummaryRow(label: string, value: string, extraClass = ""): HTMLDivElement {
  return getElementDiv({
    classes: `cart-summary__row ${extraClass}`.trim(),
    children: [getElementSpan({ text: label }), getElementSpan({ text: value })],
  });
}

export const CartPage = (): HTMLElement => {
  const subtotal = mockItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discount = 0;
  const total = subtotal - discount;

  const header = getElementDiv({
    classes: "cart-page__header",
    children: [
      getElementH1({ text: "Корзина" }),
      createElement({
        tag: "a",
        classes: "cart-page__back",
        text: "← В каталог",
        attributes: { href: "#catalog" },
      }),
    ],
  });

  const cartList = getElementDiv({
    classes: "cart-list",
    children: mockItems.map(createCartItemElement),
  });

  const promoLabel = createElement({
    tag: "label",
    classes: "cart-promo__label",
    text: "Промокод",
    attributes: { for: "promo-input" },
  });

  const promoRow = getElementDiv({
    classes: "cart-promo__row",
    children: [
      getElementInput({
        classes: "input cart-promo__input",
        attributes: {
          id: "promo-input",
          type: "text",
          placeholder: "Введите SALE10",
        },
      }),
      getElementButton({
        classes: "btn btn--primary",
        text: "Применить",
        attributes: { type: "submit" },
      }),
    ],
  });

  const promoForm = getElementForm({
    classes: "cart-promo",
    children: [
      promoLabel,
      promoRow,
      getElementP({
        classes: "cart-promo__hint",
        text: "Доступен промокод SALE10 на скидку 10%",
      }),
    ],
  });

  const summaryRows = getElementDiv({
    classes: "cart-summary__rows",
    children: [
      createSummaryRow("Товары", `${subtotal.toFixed(2)} ${CURRENCY_SYMBOL}`),
      createSummaryRow("Скидка", `${discount.toFixed(2)} ${CURRENCY_SYMBOL}`),
      createSummaryRow(
        "Итого",
        `${total.toFixed(2)} ${CURRENCY_SYMBOL}`,
        "cart-summary__row--total"
      ),
    ],
  });

  const summary = createElement({
    tag: "aside",
    classes: "cart-summary card",
    attributes: { "aria-label": "Итого по заказу" },
    children: [
      getElementH2({ classes: "cart-summary__title", text: "Ваш заказ" }),
      promoForm,
      summaryRows,
      getElementButton({
        classes: "btn btn--primary cart-summary__checkout",
        text: "Оформить заказ",
        attributes: { type: "button" },
      }),
    ],
  });

  const layout = getElementDiv({
    classes: "cart-layout",
    children: [cartList, summary],
  });

  return getElementSection({
    classes: "cart-page container",
    children: [header, layout],
  });
};
