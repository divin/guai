// GUAI dashboard boot: hash router, active nav, theme toggle, view mounting.

import { Overview } from "./views/overview.mjs";
import { Checkins } from "./views/checkins.mjs";
import { Trends } from "./views/trends.mjs";
import { Settings } from "./views/settings.mjs";
import { Forecasts } from "./views/forecasts.mjs";

const views = {
  overview: Overview,
  checkins: Checkins,
  trends: Trends,
  forecasts: Forecasts,
  settings: Settings,
};

function currentView() {
  const hash = location.hash.replace(/^#\/?/, "").split("?")[0].split("/")[0];
  return views[hash] ? hash : "overview";
}

function setActiveNav(name) {
  for (const link of document.querySelectorAll(".nav a, .bottom-nav a")) {
    link.classList.toggle("active", link.dataset.view === name);
  }
}

async function render() {
  const name = currentView();
  setActiveNav(name);
  const app = document.getElementById("app");
  app.textContent = "";
  try {
    await views[name].mount(app);
  } catch (err) {
    app.innerHTML =
      `<div class="error-banner" role="alert">${escapeHtml(String(err && err.message || err))}</div>`;
  }
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function initTheme() {
  // Kohaku theme names; legacy stored values ("dark"/"light") map to coal.
  let theme = localStorage.getItem("guai-theme") === "light" ? "paper" : "coal";
  document.documentElement.dataset.theme = theme;
  document.getElementById("theme-toggle").textContent = theme === "coal" ? "☀" : "☾";
  document.getElementById("theme-toggle").addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "coal" ? "paper" : "coal";
    document.documentElement.dataset.theme = next;
    localStorage.setItem("guai-theme", next);
    document.getElementById("theme-toggle").textContent = next === "coal" ? "☀" : "☾";
  });
}

window.addEventListener("hashchange", render);
initTheme();
render();