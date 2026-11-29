import { changePage } from "@/app/router/change-page";
import { appStore } from "@/app/store/app-store";
import {
  getElementButton,
  getElementDiv,
  getElementH2,
  getElementP,
  getElementSection,
  getElementSpan,
} from "@/utils/get-element";
import "./not-found.css";

export const NotFoundPage = () => {
  const code = getElementSpan({ text: "404", classes: "not-found__code" });
  const title = getElementH2({ text: "Страница не найдена", classes: "not-found__title" });
  const description = getElementP({
    classes: "not-found__description",
    text: "Похоже, такой страницы не существует или она была перемещена.",
  });
  const backBtn = getElementButton({
    text: "Вернуться",
    classes: "btn btn--accent",
    attributes: { type: "button" },
    events: { click: () => changePage(appStore.getPage()) },
  });

  const content = getElementDiv({
    classes: "card not-found__card",
    children: [code, title, description, backBtn],
  });

  return getElementSection({
    classes: "container not-found",
    children: [content],
  });
};
