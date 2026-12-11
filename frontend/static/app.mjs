// GUAI dashboard boot: hash router, active nav, view mounting. Theme
// selection is the kohaku app-shell's canonical switch (base-app.html +
// /scripts/theme-switch.js) — the app renders no theme UI of its own.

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
  // The app-shell renders nav links from kohaku_nav; each href is "#/view".
  for (const link of document.querySelectorAll(".nav a, .bottom-nav a")) {
    link.classList.toggle("active", link.getAttribute("href") === `#/${name}`);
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
      `<div class="state state--error" role="alert">${escapeHtml(String(err && err.message || err))}</div>`;
  }
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

window.addEventListener("hashchange", render);
render();