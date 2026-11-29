import { router } from "@/app/router/router";
import { Header } from "@/components/header/header";
import { createSnowfall } from "@/pages/about/about";
import "./style.css";
import "./styles/base.css";
const app = document.querySelector<HTMLDivElement>("#app");

if (app) {
  app.append(Header());

  const main = document.createElement("main");
  app.append(main, createSnowfall());
  router();
} else {
  console.error('Index.html should include <div id="app">');
}
