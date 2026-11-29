import "./cart.css";

import { products } from "@/data/products";
import { CURRENCY_SYMBOL, type Product } from "@/data/types";

interface CartItem extends Product {
  quantity: number;
}

const mockItems: CartItem[] = products.slice(0, 3).map((item, index) => ({
  ...item,
  quantity: index + 1,
}));

function renderCartItem(item: CartItem): string {
  const itemTotal = (item.price * item.quantity).toFixed(2);

  return `
    <article class="cart-item">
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
            aria-label="Уменьшить количество"
          >-</button>
          <output class="cart-item__quantity">${item.quantity}</output>
          <button
            type="button"
            class="btn cart-item__btn"
            aria-label="Увеличить количество"
          >+</button>
        </div>
      </div>
      <div class="cart-item__total">
        <span class="cart-item__total-price">${itemTotal} ${CURRENCY_SYMBOL}</span>
        <button
          type="button"
          class="btn btn--accent cart-item__remove"
          aria-label="Удалить ${item.title}"
        >
          Удалить
        </button>
      </div>
    </article>
  `;
}

export const CartPage = () => {
  const subtotal = mockItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discount = 0;
  const total = subtotal - discount;

  const content = document.createElement("div");
  content.innerHTML = `
    <section class="cart-page container">
      <div class="cart-page__header">
        <h1>Корзина</h1>
        <a class="cart-page__back" href="#catalog">← В каталог</a>
      </div>

      <div class="cart-layout">
        <div class="cart-list">
          ${mockItems.map(renderCartItem).join("")}
        </div>

        <aside class="cart-summary card" aria-label="Итого по заказу">
          <h2 class="cart-summary__title">Ваш заказ</h2>

          <form class="cart-promo">
            <label class="cart-promo__label" for="promo-input">Промокод</label>
            <div class="cart-promo__row">
              <input
                id="promo-input"
                class="input cart-promo__input"
                type="text"
                placeholder="Введите SALE10"
              />
              <button class="btn btn--primary" type="submit">Применить</button>
            </div>
            <p class="cart-promo__hint">Доступен промокод SALE10 на скидку 10%</p>
          </form>

          <div class="cart-summary__rows">
            <div class="cart-summary__row">
              <span>Товары</span>
              <span>${subtotal.toFixed(2)} ${CURRENCY_SYMBOL}</span>
            </div>
            <div class="cart-summary__row">
              <span>Скидка</span>
              <span>${discount.toFixed(2)} ${CURRENCY_SYMBOL}</span>
            </div>
            <div class="cart-summary__row cart-summary__row--total">
              <span>Итого</span>
              <span>${total.toFixed(2)} ${CURRENCY_SYMBOL}</span>
            </div>
          </div>

          <button class="btn btn--primary cart-summary__checkout" type="button">
            Оформить заказ
          </button>
        </aside>
      </div>
    </section>
  `;

  return content;
};
