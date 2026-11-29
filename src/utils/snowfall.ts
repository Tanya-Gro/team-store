export function createSnowfall(): HTMLElement {
  const layer = document.createElement("div");
  layer.className = "snowfall";
  layer.setAttribute("aria-hidden", "true");

  const flakesCount = 22;
  for (let i = 0; i < flakesCount; i += 1) {
    const flake = document.createElement("span");
    flake.className = "snowflake";
    flake.textContent = i % 3 === 0 ? "✦" : "❄";
    flake.style.left = `${(i * 4.7) % 100}%`;
    flake.style.fontSize = `${12 + (i % 4) * 4}px`;
    flake.style.opacity = `${0.45 + (i % 5) * 0.12}`;
    flake.style.animationDuration = `${7 + (i % 6) * 1.6}s`;
    flake.style.animationDelay = `${-((i % 7) * 1.1)}s`;
    layer.appendChild(flake);
  }

  return layer;
}
