import {
  createElement,
  getElementButton,
  getElementDiv,
  getElementH2,
  getElementH3,
  getElementP,
  getElementSection,
  getElementSpan,
} from "@/utils/get-element";
import "./about.css";

type TeamMember = {
  name: string;
  github: string;
  avatar: string;
  badgeText: string;
  roleDescription: string;
  ballModifier?: string;
};

const TEAM_MEMBERS: readonly TeamMember[] = [
  {
    name: "Таня",
    github: "https://github.com/Tanya-Gro",
    avatar: "https://github.com/Tanya-Gro.png",
    badgeText: "✨ Визуал и структура",
    roleDescription: "Отвечает за архитектуру, навигацию и аккуратную подачу каждого экрана.",
  },
  {
    name: "Максим",
    github: "https://github.com/MaxPalianski",
    avatar: "https://github.com/MaxPalianski.png",
    badgeText: "🎁 Атмосфера и интерактив",
    roleDescription: "Наполняет мастерскую праздничным настроением, деталями и живой логикой.",
    ballModifier: "ornament-ball--pine",
  },
];

function createHeroSection(): HTMLElement {
  return getElementDiv({
    classes: "hero",
    children: [
      getElementSpan({
        classes: "badge",
        text: "🎄 Новогодняя мастерская подарков",
      }),
      getElementH2({
        text: "Тепло, хвоя и подарки ручной работы",
      }),
      getElementP({
        text: "Мы собираем уютные праздничные наборы, свечи с ароматом зимнего леса и игрушки, которые создают настроение с первой секунды.",
      }),
    ],
  });
}

function createMemberCard(member: TeamMember): HTMLElement {
  const ballClasses = ["ornament-ball", member.ballModifier].filter(Boolean).join(" ");

  const avatarImg = createElement({
    tag: "img",
    classes: "ornament-ball__img",
    attributes: {
      src: member.avatar,
      alt: `${member.name} — GitHub аватар`,
    },
  });

  const ball = getElementDiv({
    classes: ballClasses,
    children: [avatarImg],
  });

  const badge = getElementSpan({
    classes: "badge",
    text: member.badgeText,
  });

  const profileLink = createElement({
    tag: "a",
    text: member.name,
    attributes: {
      href: member.github,
      target: "_blank",
      rel: "noreferrer",
    },
  });

  const heading = getElementH3({
    children: [profileLink],
  });

  const description = getElementP({
    classes: "ornament-card__desc",
    text: member.roleDescription,
  });

  return createElement({
    tag: "article",
    classes: "ornament-card",
    children: [ball, badge, heading, description],
  });
}

function createGiftBanner(): HTMLElement {
  const giftMessage = getElementP({
    classes: "promo-reveal gift-box-banner__message",
    text: "Нажми на подарок, чтобы открыть новогодний сюрприз!",
  });

  const openGiftButton = getElementButton({
    classes: "btn btn--accent",
    text: "🎁 Открыть сюрприз",
    attributes: { type: "button" },
    events: {
      click: () => {
        giftMessage.textContent =
          "✨ С наступающим! Лови промокод SALE10 на скидку 10% в корзине и заглядывай в каталог!";
        giftMessage.classList.add("promo-reveal--active");
      },
    },
  });

  const bannerContent = getElementDiv({
    children: [
      getElementSpan({
        classes: "badge",
        text: "🎁 Подарки и игрушки",
      }),
      getElementH3({
        classes: "gift-box-banner__title",
        text: "Хочешь праздничный бонус к заказу?",
      }),
      giftMessage,
    ],
  });

  return getElementDiv({
    classes: "gift-box-banner",
    children: [bannerContent, openGiftButton],
  });
}

export function AboutPage(): HTMLElement {
  const hero = createHeroSection();

  const teamGrid = getElementDiv({
    classes: "team-grid",
    children: TEAM_MEMBERS.map(createMemberCard),
  });

  const giftBanner = createGiftBanner();

  return getElementSection({
    classes: "container",
    children: [hero, teamGrid, giftBanner],
  });
}
