import "./cart.css";

import { products } from "@/data/products";
import { CURRENCY_SYMBOL } from "@/data/types";
import {
  calculateTotals,
  changeItemQuantity,
  loadCartFromStorage,
  removeCartItem,
  saveCartToStorage,
  type CartItem,
} from "@/utils/cart";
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

const fallbackItems: CartItem[] = products.slice(0, 3).map((item, index) => ({
  ...item,
  quantity: index + 1,
}));

type CartAction = "increase" | "decrease" | "remove";

function createCartItemElement(
  item: CartItem,
  onAction: (id: string, action: CartAction) => void
): HTMLElement {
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
    events: {
      click: () => onAction(item.id, "decrease"),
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
    events: {
      click: () => onAction(item.id, "increase"),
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
        events: {
          click: () => onAction(item.id, "remove"),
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

function createEmptyCartElement(orderCompleted: boolean): HTMLDivElement {
  const message = orderCompleted ? "Заказ оформлен! Корзина очищена." : "В корзине пока пусто.";

  return getElementDiv({
    classes: "cart-empty card",
    children: [
      getElementP({ classes: "cart-empty__text", text: message }),
      createElement({
        tag: "a",
        classes: "btn btn--primary",
        text: "Перейти в каталог",
        attributes: { href: "#catalog" },
      }),
    ],
  });
}

function createSummaryRow(label: string, value: string, extraClass = ""): HTMLDivElement {
  return getElementDiv({
    classes: `cart-summary__row ${extraClass}`.trim(),
    children: [getElementSpan({ text: label }), getElementSpan({ text: value })],
  });
}

export const CartPage = (): HTMLElement => {
  const storedItems = loadCartFromStorage();
  let items: CartItem[] = storedItems.length > 0 ? storedItems : fallbackItems;
  let promoCode = "";
  let promoStatus = "";
  let orderCompleted = false;

  const root = getElementSection({
    classes: "cart-page container",
  });

  const handleItemAction = (id: string, action: CartAction) => {
    orderCompleted = false;

    if (action === "increase") {
      items = changeItemQuantity(items, id, 1);
    } else if (action === "decrease") {
      items = changeItemQuantity(items, id, -1);
    } else if (action === "remove") {
      items = removeCartItem(items, id);
    }

    saveCartToStorage(items);
    render();
  };

  const render = () => {
    const { subtotal, discount, total, promoApplied } = calculateTotals(items, promoCode);
    const hintText = promoStatus || "Доступен промокод SALE10 на скидку 10%";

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

    const bodyContent =
      items.length === 0
        ? createEmptyCartElement(orderCompleted)
        : (() => {
            const cartList = getElementDiv({
              classes: "cart-list",
              children: items.map((item) => createCartItemElement(item, handleItemAction)),
            });

            const promoInput = getElementInput({
              classes: "input cart-promo__input",
              attributes: {
                id: "promo-input",
                type: "text",
                value: promoCode,
                placeholder: "Введите SALE10",
              },
            });

            const promoForm = getElementForm({
              classes: "cart-promo",
              events: {
                submit: (event) => {
                  event.preventDefault();
                  promoCode = promoInput.value;
                  const cleaned = promoCode.trim().toUpperCase();

                  if (!cleaned) {
                    promoStatus = "Введите промокод SALE10";
                  } else if (cleaned === "SALE10") {
                    promoStatus = "Промокод SALE10 применён (−10%)";
                  } else {
                    promoStatus = "Неверный промокод. Попробуйте SALE10";
                  }

                  render();
                },
              },
              children: [
                createElement({
                  tag: "label",
                  classes: "cart-promo__label",
                  text: "Промокод",
                  attributes: { for: "promo-input" },
                }),
                getElementDiv({
                  classes: "cart-promo__row",
                  children: [
                    promoInput,
                    getElementButton({
                      classes: "btn btn--primary",
                      text: "Применить",
                      attributes: { type: "submit" },
                    }),
                  ],
                }),
                getElementP({
                  classes: "cart-promo__hint",
                  text: hintText,
                }),
              ],
            });

            const summaryRows = getElementDiv({
              classes: "cart-summary__rows",
              children: [
                createSummaryRow("Товары", `${subtotal.toFixed(2)} ${CURRENCY_SYMBOL}`),
                createSummaryRow(
                  "Скидка",
                  `−${discount.toFixed(2)} ${CURRENCY_SYMBOL}`,
                  promoApplied ? "cart-summary__row--discount" : ""
                ),
                createSummaryRow(
                  "Итого",
                  `${total.toFixed(2)} ${CURRENCY_SYMBOL}`,
                  "cart-summary__row--total"
                ),
              ],
            });

            const checkoutBtn = getElementButton({
              classes: "btn btn--primary cart-summary__checkout",
              text: "Оформить заказ",
              attributes: { type: "button" },
              events: {
                click: () => {
                  items = [];
                  promoCode = "";
                  promoStatus = "";
                  orderCompleted = true;
                  saveCartToStorage(items);
                  render();
                },
              },
            });

            const summary = createElement({
              tag: "aside",
              classes: "cart-summary card",
              attributes: { "aria-label": "Итого по заказу" },
              children: [
                getElementH2({ classes: "cart-summary__title", text: "Ваш заказ" }),
                promoForm,
                summaryRows,
                checkoutBtn,
              ],
            });

            return getElementDiv({
              classes: "cart-layout",
              children: [cartList, summary],
            });
          })();

    root.replaceChildren(header, bodyContent);
  };

  render();
  return root;
};
