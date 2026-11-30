type Options<K extends keyof HTMLElementTagNameMap> = {
  attributes?: Record<string, string>;
  children?: HTMLElement[];
  classes?: string;
  events?: Record<string, (event: Event) => void>;
  parent?: HTMLElement;
  tag: K;
  text?: string;
};

type ElementOptions = Omit<Options<keyof HTMLElementTagNameMap>, "tag">;

export function createElement<K extends keyof HTMLElementTagNameMap>(
  options: Options<K>
): HTMLElementTagNameMap[K] {
  const {
    attributes = {},
    children = [],
    classes = "",
    events = {},
    parent,
    tag,
    text = "",
  } = options;

  const element = document.createElement(tag);

  if (text) {
    element.textContent = text;
  }

  if (classes) {
    element.classList.add(...classes.trim().split(/\s+/));
  }

  if (children.length) {
    element.append(...children);
  }

  for (const [key, value] of Object.entries(attributes)) {
    element.setAttribute(key, value);
  }

  for (const [eventName, callback] of Object.entries(events)) {
    element.addEventListener(eventName, callback);
  }

  if (parent) {
    parent.append(element);
  }

  return element;
}

function createElementFactory<K extends keyof HTMLElementTagNameMap>(
  tag: K
): (options: ElementOptions) => HTMLElementTagNameMap[K] {
  return (options: ElementOptions): HTMLElementTagNameMap[K] => {
    return createElement({ tag, ...options });
  };
}

export const getElementDiv: (options: ElementOptions) => HTMLDivElement =
  createElementFactory("div");

export const getElementForm: (options: ElementOptions) => HTMLFormElement =
  createElementFactory("form");

export const getElementH2: (options: ElementOptions) => HTMLHeadingElement =
  createElementFactory("h2");

export const getElementInput: (options: ElementOptions) => HTMLInputElement =
  createElementFactory("input");

export const getElementButton: (options: ElementOptions) => HTMLButtonElement =
  createElementFactory("button");

export const getElementHeader: (options: ElementOptions) => HTMLElement =
  createElementFactory("header");

export const getElementMain: (options: ElementOptions) => HTMLElement =
  createElementFactory("main");

export const getElementSpan: (options: ElementOptions) => HTMLSpanElement =
  createElementFactory("span");

export const getElementH1: (options: ElementOptions) => HTMLHeadingElement =
  createElementFactory("h1");

export const getElementH3: (options: ElementOptions) => HTMLHeadingElement =
  createElementFactory("h3");

export const getElementP: (options: ElementOptions) => HTMLParagraphElement =
  createElementFactory("p");

export const getElementLi: (options: ElementOptions) => HTMLElement = createElementFactory("li");

export const getElementUl: (options: ElementOptions) => HTMLElement = createElementFactory("ul");

export const getElementHr: (options: ElementOptions) => HTMLHRElement = createElementFactory("hr");

export const getElementSection: (options: ElementOptions) => HTMLElement =
  createElementFactory("section");

export const getElementImg: (options: ElementOptions) => HTMLImageElement =
  createElementFactory("img");

export const getElementArticle: (options: ElementOptions) => HTMLElement =
  createElementFactory("article");

export const getElementSelect: (options: ElementOptions) => HTMLSelectElement =
  createElementFactory("select");

export const getElementOption: (options: ElementOptions) => HTMLOptionElement =
  createElementFactory("option");

export const getElementLabel: (options: ElementOptions) => HTMLLabelElement =
  createElementFactory("label");
