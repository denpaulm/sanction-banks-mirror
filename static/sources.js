/* Страница «Источники»: показывает один из трёх языков. Выбор общий с дашбордом (sb_lang). */

const LANGS = ["ru", "en", "ja"];

function show(lang) {
  document.documentElement.lang = lang;
  for (const el of document.querySelectorAll("[data-text]")) el.hidden = el.dataset.text !== lang;
  for (const btn of document.querySelectorAll("#lang-seg button"))
    btn.classList.toggle("active", btn.dataset.lang === lang);
  document.title = document.querySelector(`article[data-text="${lang}"] h1`).textContent;
}

// localStorage бывает недоступен (запрет данных сайтов) — тогда без памяти о выборе, как в app.js
let saved = null;
try { saved = localStorage.getItem("sb_lang"); } catch { /* по умолчанию русский */ }
show(LANGS.includes(saved) ? saved : "ru");

document.getElementById("lang-seg").addEventListener("click", (e) => {
  const lang = e.target.closest("button")?.dataset.lang;
  if (!lang) return;
  try { localStorage.setItem("sb_lang", lang); } catch { /* выбор не запомнится */ }
  show(lang);
});
