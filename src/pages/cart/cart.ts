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

const fallbackItems: CartItem[] = products.slice(0, 3).map((item, index) => ({
  ...item,
  quantity: index + 1,
}));

function renderCartItem(item: CartItem): string {
  const itemTotal = (item.price * item.quantity).toFixed(2);

  return `
    <article class="cart-item" data-id="${item.id}">
      <img
        class="cart-item__img"
        src="${item.image}"
        alt="${item.title}"
      />
      <div class="cart-item__info">
        <h2 class="cart-item__title">${item.title}</h2>
        <p class="cart-item__price">${item.price.toFixed(2)} ${CURRENCY_SYMBOL}</p>
        <div class="cart-item__controls" role="group" aria-label="Количество товара">
          <button
            type="button"
            class="btn cart-item__btn"
            data-action="decrease"
            aria-label="Уменьшить количество"
          >-</button>
          <output class="cart-item__quantity">${item.quantity}</output>
          <button
            type="button"
            class="btn cart-item__btn"
            data-action="increase"
            aria-label="Увеличить количество"
          >+</button>
        </div>
      </div>
      <div class="cart-item__total">
        <span class="cart-item__total-price">${itemTotal} ${CURRENCY_SYMBOL}</span>
        <button
          type="button"
          class="btn btn--accent cart-item__remove"
          data-action="remove"
          aria-label="Удалить ${item.title}"
        >
          Удалить
        </button>
      </div>
    </article>
  `;
}

function renderEmptyCart(orderCompleted: boolean): string {
  const message = orderCompleted ? "Заказ оформлен! Корзина очищена." : "В корзине пока пусто.";

  return `
    <div class="cart-empty card">
      <p class="cart-empty__text">${message}</p>
      <a class="btn btn--primary" href="#catalog">Перейти в каталог</a>
    </div>
  `;
}

export const CartPage = () => {
  const storedItems = loadCartFromStorage();
  let items: CartItem[] = storedItems.length > 0 ? storedItems : fallbackItems;
  let promoCode = "";
  let promoStatus = "";
  let orderCompleted = false;

  const content = document.createElement("div");

  const render = () => {
    const { subtotal, discount, total, promoApplied } = calculateTotals(items, promoCode);
    const hintText = promoStatus || "Доступен промокод SALE10 на скидку 10%";

    content.innerHTML = `
      <section class="cart-page container">
        <div class="cart-page__header">
          <h1>Корзина</h1>
          <a class="cart-page__back" href="#catalog">← В каталог</a>
        </div>

        ${
          items.length === 0
            ? renderEmptyCart(orderCompleted)
            : `
          <div class="cart-layout">
            <div class="cart-list">
              ${items.map(renderCartItem).join("")}
            </div>

            <aside class="cart-summary card" aria-label="Итого по заказу">
              <h2 class="cart-summary__title">Ваш заказ</h2>

              <form class="cart-promo" data-promo-form>
                <label class="cart-promo__label" for="promo-input">Промокод</label>
                <div class="cart-promo__row">
                  <input
                    id="promo-input"
                    class="input cart-promo__input"
                    type="text"
                    value="${promoCode}"
                    placeholder="Введите SALE10"
                  />
                  <button class="btn btn--primary" type="submit">Применить</button>
                </div>
                <p class="cart-promo__hint">${hintText}</p>
              </form>

              <div class="cart-summary__rows">
                <div class="cart-summary__row">
                  <span>Товары</span>
                  <span>${subtotal.toFixed(2)} ${CURRENCY_SYMBOL}</span>
                </div>
                <div class="cart-summary__row ${promoApplied ? "cart-summary__row--discount" : ""}">
                  <span>Скидка</span>
                  <span>−${discount.toFixed(2)} ${CURRENCY_SYMBOL}</span>
                </div>
                <div class="cart-summary__row cart-summary__row--total">
                  <span>Итого</span>
                  <span>${total.toFixed(2)} ${CURRENCY_SYMBOL}</span>
                </div>
              </div>

              <button class="btn btn--primary cart-summary__checkout" type="button" data-checkout>
                Оформить заказ
              </button>
            </aside>
          </div>
        `
        }
      </section>
    `;

    bindEvents();
  };

  const bindEvents = () => {
    content.querySelectorAll<HTMLElement>("[data-action]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const card = btn.closest<HTMLElement>("[data-id]");
        const id = card?.dataset.id;
        const action = btn.dataset.action;
        if (!id || !action) return;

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
      });
    });

    const promoForm = content.querySelector<HTMLFormElement>("[data-promo-form]");
    const promoInput = content.querySelector<HTMLInputElement>("#promo-input");

    promoForm?.addEventListener("submit", (event) => {
      event.preventDefault();
      promoCode = promoInput?.value ?? "";
      const cleaned = promoCode.trim().toUpperCase();

      if (!cleaned) {
        promoStatus = "Введите промокод SALE10";
      } else if (cleaned === "SALE10") {
        promoStatus = "Промокод SALE10 применён (−10%)";
      } else {
        promoStatus = "Неверный промокод. Попробуйте SALE10";
      }

      render();
    });

    const checkoutBtn = content.querySelector<HTMLButtonElement>("[data-checkout]");
    checkoutBtn?.addEventListener("click", () => {
      items = [];
      promoCode = "";
      promoStatus = "";
      orderCompleted = true;
      saveCartToStorage(items);
      render();
    });
  };

  render();
  return content;
};
