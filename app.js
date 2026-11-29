/* Teletexto Geek — router, renderer, feed loader and remote control.
   Vanilla JS, no dependencies. Pages: 100 front page, 101 Tecnología,
   102 Noticias, 103 article reader, 104 Deportes, 105 About, 888 easter egg. */

"use strict";

/* ---------------- i18n ---------------- */

const I18N = {
  es: {
    tagline: "EL TELETEXTO HA VUELTO",
    welcome: "Bienvenido al servicio de teletexto de Tecnología Geek y EnMinutos: las noticias de hoy en la pantalla de ayer.",
    topHeadline: "TITULAR DEL DÍA",
    index: "ÍNDICE DE PÁGINAS",
    loading: "Cargando la señal…",
    demoData: "DATOS DE DEMOSTRACIÓN (sin señal en vivo)",
    liveFrom: "En vivo desde",
    selectArticle: "Toca un titular para leerlo en la P103.",
    noArticle: "Todavía no has elegido ningún titular. Ve a la P101, P102 o P104 y toca uno.",
    readFull: "Leer la noticia completa en la web original »",
    backToSection: "Volver a la sección",
    notFound: "PÁGINA NO ENCONTRADA",
    notFoundBody: "Esta página no existe en nuestro teletexto. Prueba con 100, 101, 102, 104, 105 u 888…",
    page: "Página",
    hint: "Marca el número de página con el mando o tu teclado. Flechas: página anterior/siguiente.",
    fastext: { index: "Índice", tecnologia: "Tecnología", noticias: "Noticias", deportes: "Deportes", back: "Volver" },
    pages: { 100: "Portada e índice", 101: "Tecnología", 102: "Noticias", 104: "Deportes", 105: "Acerca de", 888: "Subtítulos (?)" },
    about: [
      { colour: "bg-blue", heading: "QUÉ ES", body: "Teletexto Geek resucita el teletexto de la tele: una pantalla de 40 columnas con las noticias reales de Tecnología Geek y EnMinutos, en el formato de siempre." },
      { colour: "bg-green", heading: "PARA QUIÉN ES", body: "Para quien creció marcando el 100 y para quien nunca lo vio. Para curiosos de la tecnología y lectores que prefieren los titulares sin ruido." },
      { colour: "bg-magenta", heading: "HECHO CON KIRO", body: "Se construyó con Kiro de forma guiada por especificaciones: requisitos, diseño y tareas en .kiro/specs, reglas de estilo en steering y hooks que revisan la sintaxis y la rejilla al guardar. Sin build ni dependencias." },
      { colour: "bg-red", heading: "CÓMO NAVEGAR", body: "Fastext: los botones rojo, verde, amarillo y azul de abajo llevan a la página que indican. Mando: marca tres dígitos (ej. 1-0-5) o usa P− y P+ para cambiar de página; ☰ vuelve a la 100. ES/EN cambia el idioma." },
    ],
    eggTitle: "PÁGINA 888 — SUBTÍTULOS",
    eggBody: [
      "Si estás leyendo esto, el truco funcionó.",
      "",
      "En el teletexto de la tele de verdad, la",
      "página 888 era la de los SUBTÍTULOS: la",
      "que ponían las personas sordas para leer",
      "los diálogos de los programas en directo.",
      "",
      "Era, probablemente, la página más útil de",
      "todo el teletexto… y la más escondida.",
      "",
      "Hoy la 888 es nuestro rincón secreto.",
      "Gracias por marcar el número correcto.",
    ],
  },
  en: {
    tagline: "TELETEXT IS BACK",
    welcome: "Welcome to the teletext service from Tecnología Geek and EnMinutos: today's news on yesterday's screen.",
    topHeadline: "HEADLINE OF THE DAY",
    index: "PAGE INDEX",
    loading: "Tuning in…",
    demoData: "DEMONSTRATION DATA (no live signal)",
    liveFrom: "Live from",
    selectArticle: "Tap a headline to read it on P103.",
    noArticle: "You have not picked a headline yet. Go to P101, P102 or P104 and tap one.",
    readFull: "Read the full story on the original website »",
    backToSection: "Back to the section",
    notFound: "PAGE NOT FOUND",
    notFoundBody: "This page does not exist on our teletext. Try 100, 101, 102, 104, 105 or 888…",
    page: "Page",
    hint: "Dial the page number with the remote or your keyboard. Arrows: previous/next page.",
    fastext: { index: "Index", tecnologia: "Technology", noticias: "News", deportes: "Sports", back: "Back" },
    pages: { 100: "Front page & index", 101: "Technology", 102: "News", 104: "Sports", 105: "About", 888: "Subtitles (?)" },
    about: [
      { colour: "bg-blue", heading: "WHAT IT IS", body: "Teletexto Geek brings TV teletext back to life: a 40-column screen with real news from Tecnología Geek and EnMinutos, in the classic format." },
      { colour: "bg-green", heading: "WHO IT IS FOR", body: "For anyone who grew up dialling 100 and for those who never saw it. For tech-curious readers who like headlines without the noise." },
      { colour: "bg-magenta", heading: "BUILT WITH KIRO", body: "Built with Kiro, spec-driven: requirements, design and tasks in .kiro/specs, style rules in steering, and hooks that check syntax and the grid on save. No build step, no dependencies." },
      { colour: "bg-red", heading: "HOW TO NAVIGATE", body: "Fastext: the red, green, yellow and blue buttons below jump to the page they name. Remote: dial three digits (e.g. 1-0-5) or use P− and P+ to change page; ☰ returns to 100. ES/EN switches language." },
    ],
    eggTitle: "PAGE 888 — SUBTITLES",
    eggBody: [
      "If you are reading this, the trick worked.",
      "",
      "On real broadcast teletext, page 888 was",
      "the SUBTITLES page: the one deaf viewers",
      "used to read live programme dialogue.",
      "",
      "It was probably the most useful page in",
      "all of teletext… and the most hidden one.",
      "",
      "Today 888 is our secret corner.",
      "Thanks for dialling the right number.",
    ],
  },
};

/* ---------------- State ---------------- */

const KNOWN_PAGES = [100, 101, 102, 103, 104, 105, 888];
const SECTION_BY_PAGE = { 101: "tecnologia", 102: "noticias", 104: "deportes" };

const state = {
  lang: localStorage.getItem("tt-lang") || "es",
  page: 100,
  buffer: "",
  article: null, // { title, summary, link, sectionPage }
  feeds: {}, // key -> { items, demo, loaded }
};

const t = () => I18N[state.lang];
const $ = (id) => document.getElementById(id);

/* ---------------- Helpers ---------------- */

function esc(s) {
  return String(s || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/* Wrap text to the 40-column teletext grid. */
function wrap40(text, width = 38) {
  const words = String(text || "").split(/\s+/);
  const lines = [];
  let line = "";
  for (const w of words) {
    if ((line + " " + w).trim().length > width) {
      lines.push(line.trim());
      line = w;
    } else {
      line += " " + w;
    }
  }
  if (line.trim()) lines.push(line.trim());
  return lines.join("\n");
}

function banner(text, cls) {
  return `<span class="banner ${cls}">${esc(text)}</span>`;
}

/* ---------------- Feed loading: direct → relay → sample ---------------- */

function parseRSS(xmlText) {
  const doc = new DOMParser().parseFromString(xmlText, "text/xml");
  if (doc.querySelector("parsererror")) throw new Error("bad xml");
  const items = [];
  doc.querySelectorAll("item").forEach((node) => {
    const get = (tag) => (node.querySelector(tag)?.textContent || "").trim();
    const rawDesc = get("description").replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
    items.push({ title: get("title"), summary: rawDesc.slice(0, 400), link: get("link") });
  });
  if (!items.length) throw new Error("empty feed");
  return items.slice(0, 9);
}

async function fetchFeedText(url) {
  const direct = await fetch(url);
  if (!direct.ok) throw new Error("http " + direct.status);
  return direct.text();
}

async function loadFeed(key) {
  if (state.feeds[key]?.loaded) return state.feeds[key];
  const feed = FEEDS[key];
  try {
    const xml = await fetchFeedText(feed.url);
    state.feeds[key] = { items: parseRSS(xml), demo: false, loaded: true };
  } catch (e1) {
    try {
      const xml = await fetchFeedText(CORS_RELAY + encodeURIComponent(feed.url));
      state.feeds[key] = { items: parseRSS(xml), demo: false, loaded: true };
    } catch (e2) {
      state.feeds[key] = { items: SAMPLE_FEEDS[key], demo: true, loaded: true };
    }
  }
  if (state.page === feed.page || state.page === 100) render();
  return state.feeds[key];
}

/* ---------------- Rendering ---------------- */

function fastext(links) {
  // links: array of up to 4 { label, page } in Fastext order R/G/Y/B
  const colours = ["fx-red", "fx-green", "fx-yellow", "fx-blue"];
  $("tt-fastext").innerHTML = links
    .map(
      (l, i) =>
        `<button class="${colours[i]}" data-goto="${l.page}">${esc(l.page)} ${esc(l.label)}</button>`
    )
    .join("");
  document.querySelectorAll("#tt-fastext [data-goto]").forEach((b) =>
    b.addEventListener("click", () => goTo(parseInt(b.dataset.goto, 10)))
  );
  state.fastext = links;
}

function defaultFastext() {
  const f = t().fastext;
  return [
    { label: f.index, page: 100 },
    { label: f.tecnologia, page: 101 },
    { label: f.noticias, page: 102 },
    { label: f.deportes, page: 104 },
  ];
}

function renderFrontPage() {
  const L = t();
  let html = banner(L.tagline, "bg-blue");
  html += esc(wrap40(L.welcome)) + "\n\n";
  const tech = state.feeds.tecnologia;
  if (tech?.items?.length) {
    html += banner(L.topHeadline, "bg-red");
    html += `<span class="headline" data-article="tecnologia:0"><span class="num">►</span> ${esc(wrap40(tech.items[0].title))}</span>\n\n`;
  }
  html += banner(L.index, "bg-magenta");
  for (const p of [100, 101, 102, 104, 105, 888]) {
    html += `<span class="headline" data-goto="${p}"><span class="num">${p}</span>  ${esc(L.pages[p])}</span>\n`;
  }
  $("tt-body").innerHTML = html;
  bindBodyLinks();
  fastext(defaultFastext());
  if (!tech?.loaded) loadFeed("tecnologia");
}

function renderSection(page) {
  const key = SECTION_BY_PAGE[page];
  const feed = FEEDS[key];
  const data = state.feeds[key];
  const colour = { tecnologia: "bg-blue", noticias: "bg-red", deportes: "bg-green" }[key];
  let html = banner(t().pages[page].toUpperCase(), colour);
  if (!data?.loaded) {
    html += `<span class="blink">${esc(t().loading)}</span>`;
    $("tt-body").innerHTML = html;
    fastext(defaultFastext());
    loadFeed(key);
    return;
  }
  html += data.demo
    ? `<span class="blink c-yellow">${esc(t().demoData)}</span>\n`
    : `<span class="c-green">${esc(t().liveFrom)} ${esc(feed.source)}</span>\n`;
  html += `<span class="c-white">${esc(t().selectArticle)}</span>\n\n`;
  data.items.forEach((item, i) => {
    html += `<span class="headline" data-article="${key}:${i}" tabindex="0" role="link"><span class="num">${i + 1}</span> ${esc(wrap40(item.title))}</span>\n\n`;
  });
  $("tt-body").innerHTML = html;
  bindBodyLinks();
  fastext(defaultFastext());
}

function renderArticle() {
  const L = t();
  if (!state.article) {
    $("tt-body").innerHTML = banner("P103", "bg-blue") + esc(wrap40(L.noArticle));
    fastext(defaultFastext());
    return;
  }
  const a = state.article;
  let html = banner(wrap40(a.title, 36), "bg-blue");
  html += esc(wrap40(a.summary)) + "\n\n";
  html += `<a href="${esc(a.link)}" target="_blank" rel="noopener">${esc(L.readFull)}</a>`;
  $("tt-body").innerHTML = html;
  const f = L.fastext;
  fastext([
    { label: f.back, page: a.sectionPage },
    { label: f.index, page: 100 },
    { label: f.tecnologia, page: 101 },
    { label: f.noticias, page: 102 },
  ]);
}

function renderAbout() {
  let html = "";
  t().about.forEach((sec, i) => {
    html += banner(sec.heading, sec.colour);
    html += esc(wrap40(sec.body)) + (i < t().about.length - 1 ? "\n\n" : "");
  });
  $("tt-body").innerHTML = html;
  fastext(defaultFastext());
}

function render888() {
  const L = t();
  let html = banner(L.eggTitle, "bg-yellow");
  html += esc(L.eggBody.join("\n"));
  $("tt-body").innerHTML = html;
  fastext(defaultFastext());
}

function renderNotFound(page) {
  let html = banner(t().notFound, "bg-red");
  html += esc(wrap40(t().notFoundBody));
  $("tt-body").innerHTML = html;
  fastext(defaultFastext());
}

function render() {
  $("tt-page").textContent = "P" + state.page;
  document.title = `Teletexto Geek — P${state.page}`;
  if (state.page === 100) renderFrontPage();
  else if (SECTION_BY_PAGE[state.page]) renderSection(state.page);
  else if (state.page === 103) renderArticle();
  else if (state.page === 105) renderAbout();
  else if (state.page === 888) render888();
  else renderNotFound(state.page);
  updateRemoteDisplay();
}

function bindBodyLinks() {
  document.querySelectorAll("#tt-body [data-goto]").forEach((el) =>
    el.addEventListener("click", () => goTo(parseInt(el.dataset.goto, 10)))
  );
  document.querySelectorAll("#tt-body [data-article]").forEach((el) => {
    const open = () => {
      const [key, idx] = el.dataset.article.split(":");
      const item = state.feeds[key]?.items?.[parseInt(idx, 10)];
      if (item) {
        state.article = { ...item, sectionPage: FEEDS[key].page };
        goTo(103);
      }
    };
    el.addEventListener("click", open);
    el.addEventListener("keydown", (e) => {
      if (e.key === "Enter") open();
    });
  });
}

/* ---------------- Navigation ---------------- */

function goTo(page) {
  state.page = page;
  state.buffer = "";
  render();
  window.scrollTo({ top: 0 });
}

function stepPage(dir) {
  const idx = KNOWN_PAGES.indexOf(state.page);
  const next =
    idx === -1
      ? KNOWN_PAGES[0]
      : KNOWN_PAGES[(idx + dir + KNOWN_PAGES.length) % KNOWN_PAGES.length];
  goTo(next);
}

function pressDigit(d) {
  state.buffer = (state.buffer + d).slice(-3);
  updateRemoteDisplay();
  if (state.buffer.length === 3) {
    const target = parseInt(state.buffer, 10);
    setTimeout(() => goTo(target), 150);
  }
}

function updateRemoteDisplay() {
  $("remote-display").textContent = state.buffer || state.page;
}

/* ---------------- Clock ---------------- */

function tickClock() {
  const now = new Date();
  const locale = state.lang === "es" ? "es-DO" : "en-GB";
  $("tt-clock").textContent = now.toLocaleTimeString(locale, { hour12: false });
  $("tt-date").textContent = now
    .toLocaleDateString(locale, { day: "2-digit", month: "short", year: "2-digit" })
    .replace(/\./g, "");
}

/* ---------------- Language ---------------- */

function setLang(lang) {
  state.lang = lang;
  localStorage.setItem("tt-lang", lang);
  document.documentElement.lang = lang;
  $("lang-es").classList.toggle("active", lang === "es");
  $("lang-en").classList.toggle("active", lang === "en");
  $("remote-hint").textContent = t().hint;
  tickClock();
  render();
}

/* ---------------- Wiring ---------------- */

document.querySelectorAll(".remote-grid button, .remote-nav button").forEach((b) => {
  b.addEventListener("click", () => {
    const k = b.dataset.key;
    if (/^[0-9]$/.test(k)) pressDigit(k);
    else if (k === "clear") {
      state.buffer = "";
      updateRemoteDisplay();
    } else if (k === "index") goTo(100);
    else if (k === "prev") stepPage(-1);
    else if (k === "next") stepPage(1);
  });
});

document.querySelectorAll(".remote-fastext .fx").forEach((b) => {
  b.addEventListener("click", () => {
    const link = state.fastext?.[parseInt(b.dataset.fx, 10)];
    if (link) goTo(link.page);
  });
});

$("lang-es").addEventListener("click", () => setLang("es"));
$("lang-en").addEventListener("click", () => setLang("en"));

document.addEventListener("keydown", (e) => {
  if (/^[0-9]$/.test(e.key)) pressDigit(e.key);
  else if (e.key === "Backspace") {
    state.buffer = state.buffer.slice(0, -1);
    updateRemoteDisplay();
  } else if (e.key === "ArrowDown" || e.key === "PageDown") stepPage(1);
  else if (e.key === "ArrowUp" || e.key === "PageUp") stepPage(-1);
  else if (e.key === "Escape") {
    state.buffer = "";
    updateRemoteDisplay();
  }
});

/* ---------------- Boot ---------------- */

setLang(state.lang);
tickClock();
setInterval(tickClock, 1000);
render();
