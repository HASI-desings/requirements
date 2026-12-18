// ════════════════════════════════════════════════════════════
//  Flow, state, navigation, ticket, review and submit.
// ════════════════════════════════════════════════════════════

import { APPS, FEATURES, FEATURE_BY_ID, featuresOf, appOf, TIER_LABEL, RESTAURANT_NAME, BRAND_NAME, WHATSAPP_NUMBER } from "./features.js";
import { validateInput, buildReport, reportFileName, newSubmissionId, slugify, LIMITS, karachiParts } from "./report.js";
import { uploadReport, loadSdk } from "./supabase.js";
import { runScene, injectSprite, esc } from "./scene-kit.js";
import { EXPLAIN } from "./explain.js";

// Animated scenes are switched off for now: every feature is explained in
// plain text. Set this to true to bring the animations and transitions back.
const SHOW_VISUALS = true;
const { SCENES } = SHOW_VISUALS ? await import("./scenes.js") : { SCENES: {} };
const { introArt, playTransition } = SHOW_VISUALS ? await import("./transitions.js") : { introArt: () => "", playTransition: null };
const USED_BY = { customer: "your customers", rider: "your delivery riders", website: "people visiting your website", control: "you and your staff" };

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const view = $("#view");
const body = document.body;
const reducedMQ = matchMedia("(prefers-reduced-motion: reduce)");
const isReduced = () => reducedMQ.matches;

// ── State ───────────────────────────────────────────────────

const STORE_KEY = "hasi-feature-picker-v1";
const freshState = () => ({
  v: 1,
  client: { name: "", restaurant: "", phone: "" },
  sel: Object.fromEntries(FEATURES.map((f) => [f.id, f.tier === "essential"])),
  notes: {},
  comments: "",
  screen: "f:c01",
  started: false,
  sub: null, // { id, fp, done }
  sentAt: null,
});

function loadState() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) return null;
    const s = JSON.parse(raw);
    if (!s || s.v !== 1) return null;
    const base = freshState();
    // only keep known ids
    for (const f of FEATURES) if (typeof s.sel?.[f.id] === "boolean") base.sel[f.id] = s.sel[f.id];
    for (const [k, v] of Object.entries(s.notes || {})) if (FEATURE_BY_ID[k] && typeof v === "string") base.notes[k] = v.slice(0, LIMITS.note);
    base.client = { name: String(s.client?.name || "").slice(0, LIMITS.name), restaurant: String(s.client?.restaurant || "").slice(0, LIMITS.restaurant), phone: String(s.client?.phone || "").slice(0, LIMITS.phone) };
    base.comments = String(s.comments || "").slice(0, LIMITS.comments);
    base.screen = SEQ.includes(s.screen) ? s.screen : "f:c01";
    base.started = !!s.started;
    base.sub = s.sub && typeof s.sub.id === "string" ? s.sub : null;
    base.sentAt = s.sentAt || null;
    return base;
  } catch {
    return null;
  }
}
let saveTimer = null;
function save(now = false) {
  clearTimeout(saveTimer);
  const write = () => { try { localStorage.setItem(STORE_KEY, JSON.stringify(S)); } catch { /* private mode or full: keep going in memory */ } };
  now ? write() : (saveTimer = setTimeout(write, 120));
}
function clearSaved() { try { localStorage.removeItem(STORE_KEY); } catch {} }

// ── Sequence ────────────────────────────────────────────────

const SEQ = [];
for (const app of APPS) {
  if (app.key !== "customer") SEQ.push(`intro:${app.key}`);
  for (const f of featuresOf(app.key)) SEQ.push(`f:${f.id}`);
}

let S = loadState() || freshState();
let current = null;
let sceneCtrl = null;
let transitioning = null;

const restaurantName = () => S.client.restaurant.trim() || RESTAURANT_NAME;
const selectedIds = () => FEATURES.filter((f) => S.sel[f.id]).map((f) => f.id);
const parse = (screen) => {
  if (screen.startsWith("f:")) { const f = FEATURE_BY_ID[screen.slice(2)]; return { type: "feature", f, app: f.app }; }
  if (screen.startsWith("intro:")) return { type: "intro", app: screen.slice(6) };
  return { type: screen, app: null };
};

// ── Small UI helpers ────────────────────────────────────────

const ICON = {
  arrow: '<svg class="arrow" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M5 12h13M13 6.5l5.5 5.5-5.5 5.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  back: '<svg class="arrow" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M19 12H6M11 6.5L5.5 12l5.5 5.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  tick: '<svg viewBox="0 0 30 30" aria-hidden="true"><path d="M6 15.5l6 6L24 9"/></svg>',
  plus: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2v12M2 8h12" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>',
  replay: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8a5 5 0 109-3M12 2v3H9" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  x: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 3l10 10M13 3L3 13" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>',
  star: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1.5l1.9 4 4.3.5-3.2 3 .9 4.3L8 11.1l-3.9 2.2.9-4.3-3.2-3 4.3-.5z" fill="currentColor"/></svg>',
  up: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 13V3M3.5 7.5L8 3l4.5 4.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
};
const CH_COLOR = { customer: "#F2B12B", rider: "#0B2928", website: "#C2321C", control: "#46544E" };
const CH_INK = { customer: "#1E1910", rider: "#ECF3EC", website: "#FFFFFF", control: "#F3F5F1" };

function announce(text) {
  const a = $("#announce");
  a.textContent = "";
  setTimeout(() => (a.textContent = text), 30);
}
function toast(text) {
  const t = document.createElement("div");
  t.className = "toast";
  t.setAttribute("role", "status");
  t.textContent = text;
  body.appendChild(t);
  setTimeout(() => t.remove(), 2600);
}

// ── Top bar ─────────────────────────────────────────────────

function buildProgress() {
  $("#progress").innerHTML = APPS.map((a) => `<div class="seg" data-app="${a.key}" style="--n:${featuresOf(a.key).length}"><i></i></div>`).join("");
}
function updateTopbar(screen) {
  const p = parse(screen);
  const idx = APPS.findIndex((a) => a.key === p.app);
  let main = "", chap = "";
  if (p.type === "feature") {
    const n = FEATURES.indexOf(p.f) + 1;
    const list = featuresOf(p.app);
    main = `Feature ${n} of ${FEATURES.length}`;
    chap = `${appOf(p.app).name}, ${list.indexOf(p.f) + 1} of ${list.length}`;
  } else if (p.type === "intro") {
    main = appOf(p.app).name;
    chap = `${featuresOf(p.app).length} features`;
  }
  $("#countMain").textContent = main;
  $("#countChap").textContent = chap;
  $$("#progress .seg").forEach((seg, i) => {
    const list = featuresOf(APPS[i].key);
    let v = 0;
    if (i < idx) v = 1;
    else if (i === idx && p.type === "feature") v = (list.indexOf(p.f) + 1) / list.length;
    seg.querySelector("i").style.setProperty("--p", v);
    seg.classList.toggle("current", i === idx);
  });
}

// ── Ticket (desktop column / mobile sheet) ──────────────────

function ticketShortId() {
  const base = slugify(restaurantName()).replace(/-/g, "").toUpperCase();
  return (base === "CLIENT" ? "HD" : base.slice(0, 3)) + "-" + String(Math.abs(hash(S.client.name + S.client.restaurant)) % 9000 + 1000);
}
function hash(s) { let h = 0; for (const c of s) h = (h * 31 + c.charCodeAt(0)) | 0; return h; }

function ticketLine(f, cls = "") {
  const n = FEATURES.indexOf(f) + 1;
  return `<div class="ln ${f.tier === "upgrade" ? "up" : ""} ${cls}" data-id="${f.id}"><span class="q">${String(n).padStart(2, "0")}</span><span class="t">${esc(f.name)}</span><span class="x">${f.tier === "upgrade" ? "UPG" : "ESS"}</span></div>`;
}

function renderTicket() {
  const wrap = $("#ticketWrap");
  const when = karachiParts(new Date());
  wrap.innerHTML = `
    <button class="sheet-close" type="button" aria-label="Close ticket">${ICON.x}</button>
    <div class="printer" aria-hidden="true"><i class="led"></i><span class="lbl">${esc(BRAND_NAME)}</span></div>
    <div class="ticket" role="region" aria-label="Order ticket">
      <div class="head">
        <div class="rname">${esc(restaurantName())}</div>
        <div class="sub">Your system order</div>
        <div class="meta"><span>TKT ${esc(ticketShortId())}</span><span>${when.ymd}</span></div>
      </div>
      <div class="lines" id="ticketLines">${APPS.map((a) => `
        <div class="grp" data-app="${a.key}">
          <div class="grp-h"><span>${esc(a.name)}</span><span class="gc">0/${featuresOf(a.key).length}</span></div>
          <div class="gl">${featuresOf(a.key).filter((f) => S.sel[f.id]).map((f) => ticketLine(f)).join("")}</div>
        </div>`).join("")}
      </div>
      <div class="foot">
        <div class="tot"><span>ITEMS</span><span id="ticketTotal">0 / ${FEATURES.length}</span></div>
        <div class="bars" aria-hidden="true"></div>
        <div class="thanks">THANK YOU · SHUKRIYA</div>
      </div>
    </div>`;
  wrap.querySelector(".sheet-close").addEventListener("click", () => openSheet(false));
  updateTicketCounts();
}

function updateTicketCounts() {
  const n = selectedIds().length;
  $("#ticketCount").textContent = n;
  const tt = $("#ticketTotal");
  if (tt) tt.textContent = `${n} / ${FEATURES.length}`;
  $$("#ticketLines .grp").forEach((g) => {
    const fs = featuresOf(g.dataset.app);
    g.querySelector(".gc").textContent = `${fs.filter((f) => S.sel[f.id]).length}/${fs.length}`;
  });
}

function ticketToggle(id, on) {
  const f = FEATURE_BY_ID[id];
  const gl = $(`#ticketLines .grp[data-app="${f.app}"] .gl`);
  const printer = $("#ticketWrap .printer");
  if (gl) {
    const existing = gl.querySelector(`[data-id="${id}"]`);
    if (on && !existing) {
      const order = featuresOf(f.app);
      const next = [...gl.children].find((el) => order.indexOf(FEATURE_BY_ID[el.dataset.id]) > order.indexOf(f));
      const tmp = document.createElement("div");
      tmp.innerHTML = ticketLine(f, "new flash");
      const line = tmp.firstElementChild;
      gl.insertBefore(line, next || null);
      scrollTicketTo(line);
      setTimeout(() => line.classList.remove("flash"), 1400);
      printer?.classList.add("busy");
      setTimeout(() => printer?.classList.remove("busy"), 600);
    } else if (!on && existing) {
      existing.classList.add("out");
      setTimeout(() => existing.remove(), 340);
    }
  }
  updateTicketCounts();
  const tab = $("#ticketTab");
  tab.classList.remove("bump");
  void tab.offsetWidth;
  tab.classList.add("bump");
}

function scrollTicketTo(el) {
  const box = $("#ticketLines");
  if (!box || !el) return;
  const top = el.offsetTop - box.offsetTop - box.clientHeight / 2;
  box.scrollTo({ top, behavior: isReduced() ? "auto" : "smooth" });
}
function focusTicketOn(id) {
  $$("#ticketLines .ln.cur").forEach((l) => l.classList.remove("cur"));
  const el = $(`#ticketLines [data-id="${id}"]`);
  if (el) scrollTicketTo(el);
}

function openSheet(open) {
  const wrap = $("#ticketWrap");
  wrap.classList.toggle("open", open);
  $("#sheetBackdrop").classList.toggle("on", open);
  $("#ticketTab").setAttribute("aria-expanded", String(open));
  if (open) { wrap.setAttribute("role", "dialog"); wrap.setAttribute("aria-modal", "true"); wrap.querySelector(".sheet-close")?.focus(); }
  else { wrap.removeAttribute("role"); wrap.removeAttribute("aria-modal"); }
}
const sheetOpen = () => $("#ticketWrap").classList.contains("open");

// ── Selection ───────────────────────────────────────────────

function setSel(id, on) {
  if (S.sel[id] === on) return;
  S.sel[id] = on;
  save();
  ticketToggle(id, on);
}

// ── Navigation + history ────────────────────────────────────
// History holds two entries: a base and a top. Browser Back pops to the base,
// we move to the previous screen and push the top again. On the first feature
// Back leaves the site as normal.

function initHistory() {
  try {
    history.replaceState({ hp: "base" }, "");
    history.pushState({ hp: "top" }, "");
  } catch {}
  addEventListener("popstate", () => {
    if (transitioning) { transitioning.skip(); }
    if ($("#menu").open) { $("#menu").close(); return repush(); }
    if (sheetOpen()) { openSheet(false); return repush(); }
    if (current === SEQ[0] || current === "thanks") { history.back(); return; }
    prev();
    repush();
  });
}
function repush() { try { history.pushState({ hp: "top" }, ""); } catch {} }

function next() {
  if (current === "thanks" || current === "failed") return;
  const i = SEQ.indexOf(current);
  if (i === SEQ.length - 1) return submit();
  if (i >= 0) go(SEQ[i + 1], { dir: "fwd" });
}
function prev() {
  const i = SEQ.indexOf(current);
  if (i > 0) go(SEQ[i - 1], { dir: "back" });
}

function go(screen, { dir = "fwd", jump = false } = {}) {
  if (transitioning) transitioning.skip();
  const from = current;
  const pf = from ? parse(from) : null;
  const pt = parse(screen);

  // Chapter-to-chapter story transitions, only when moving forward in order.
  const chapterHop = pt.type === "intro" && pf?.type === "feature" && dir === "fwd" && !jump && pf.app !== pt.app;
  if (SHOW_VISUALS && chapterHop && !isReduced()) {
    const overlay = $("#transition");
    transitioning = playTransition(pf.app, pt.app, overlay, {
      onCover: () => render(screen, dir),
      onDone: () => { transitioning = null; },
    });
    return;
  }
  render(screen, dir);
}

function render(screen, dir) {
  const prevScreen = current;
  current = screen;
  S.screen = screen;
  save();
  const p = parse(screen);
  // The ticket lives inside the feature grid while a feature is shown. Park it
  // back next to its backdrop before the view is rebuilt, or it is destroyed.
  const tw = $("#ticketWrap");
  if (tw && view.contains(tw)) $("#sheetBackdrop").after(tw);
  body.dataset.screen = p.type;
  body.dataset.chapter = p.app || "done";
  const meta = $('meta[name="theme-color"]');
  if (meta) meta.content = p.app ? CH_COLOR[p.app] : "#2A2621";
  openSheet(false);
  if (p.type !== "feature") stopScene();
  updateTopbar(screen);

  if (p.type === "intro") renderIntro(p.app);
  else if (p.type === "feature") renderFeature(p.f, dir, prevScreen);
  else if (p.type === "thanks") renderThanks();
  else if (p.type === "failed") renderFailed();

  if (p.type !== "feature") {
    window.scrollTo(0, 0);
    const h = view.querySelector("h1");
    if (h) { h.setAttribute("tabindex", "-1"); h.focus({ preventScroll: true }); }
  }
}

// ── Chapter intro ───────────────────────────────────────────

function renderIntro(appKey) {
  const app = appOf(appKey);
  const list = featuresOf(appKey);
  const ess = list.filter((f) => f.tier === "essential").length;
  const idx = APPS.indexOf(app);
  view.innerHTML = `
  <section class="intro screen-in" data-app="${appKey}">
    <div>
      <p class="chapnum">Chapter ${idx + 1} of 4</p>
      <h1>${esc(app.intro.replace(app.name, ""))}<span class="app">${esc(app.name)}</span></h1>
      <p class="blurb">${esc(app.blurb)}</p>
      <div class="facts">
        <span class="fact">${esc(app.platform)}</span>
        <span class="fact"><b>${list.length}</b> features</span>
        <span class="fact"><b>${ess}</b> Essential${list.length - ess ? ` · <b>${list.length - ess}</b> Upgrade` : ""}</span>
      </div>
      <button class="btn" type="button" id="introGo">See the first feature ${ICON.arrow}</button>
    </div>
    ${SHOW_VISUALS ? `<div class="art" aria-hidden="true">${introArt(appKey, restaurantName())}</div>` : `<ol class="intro-list">${list.map((f) => `<li><span>${esc(f.name)}</span>${f.tier === "upgrade" ? `<em>Upgrade</em>` : ""}</li>`).join("")}</ol>`}
  </section>`;
  $("#introGo").addEventListener("click", next);
  announce(`Chapter ${idx + 1}: ${app.name}. ${list.length} features.`);
}

// ── Feature screen ──────────────────────────────────────────

const FRAME_FOR = { customer: "phone", rider: "android", website: "browser", control: "desktop" };
const NAV_ITEMS = [
  ["orders", "Orders", "list"], ["menu", "Menu", "menu"], ["riders", "Riders", "bike"],
  ["deals", "Deals", "tag"], ["reports", "Reports", "chart"], ["settings", "Settings", "gear"],
];

function deviceMarkup(appKey) {
  const statusbar = `<div class="statusbar"><span class="time">8:42</span><span class="icons">
    <svg viewBox="0 0 18 12"><rect x="0" y="8" width="3" height="4" rx=".6" fill="currentColor"/><rect x="5" y="5.5" width="3" height="6.5" rx=".6" fill="currentColor"/><rect x="10" y="3" width="3" height="9" rx=".6" fill="currentColor"/><rect x="15" y="0" width="3" height="12" rx=".6" fill="currentColor"/></svg>
    <svg viewBox="0 0 26 12"><rect x=".7" y=".7" width="21" height="10.6" rx="3" fill="none" stroke="currentColor" stroke-width="1.3" opacity=".5"/><rect x="2.5" y="2.5" width="15" height="7" rx="1.6" fill="currentColor"/><rect x="23" y="4" width="2" height="4" rx="1" fill="currentColor" opacity=".5"/></svg></span></div>`;
  const kind = FRAME_FOR[appKey];
  if (kind === "phone" || kind === "android")
    return `<div class="device phone ${kind === "android" ? "android" : ""}" data-kind="phone"><div class="cam"></div>${statusbar}<div class="screen"></div></div>`;
  if (kind === "browser")
    return `<div class="device browser" data-kind="browser"><div class="chrome"><span class="dots"><i></i><i></i><i></i></span><span class="url"><svg viewBox="0 0 24 24"><use href="#i-lock"/></svg><span class="u"></span></span></div><div class="screen"></div></div>`;
  return `<div class="device desktop" data-kind="desktop"><div class="monitor"><div class="desk-screen">
      <div class="win-title"><span class="logo">${esc(restaurantName().slice(0, 1).toUpperCase())}</span><span>${esc(restaurantName())} · Control System</span><span class="ctrls"><span>–</span><span>□</span><span>×</span></span></div>
      <div class="win-body"><nav class="win-nav">${NAV_ITEMS.map(([k, l, i]) => `<a data-nav="${k}"><svg viewBox="0 0 24 24"><use href="#i-${i}"/></svg>${l}</a>`).join("")}</nav><div class="screen"></div></div>
      <div class="taskbar"><i></i><i class="app"></i><i></i><i></i><span class="clock">8:42 PM<br>18/12/2026</span></div>
    </div></div><div class="stand"></div><div class="mfoot"></div></div>`;
}

function siteHost() {
  const s = slugify(restaurantName()).replace(/-/g, "");
  return (s === "client" ? "yourrestaurant" : s.slice(0, 22)) + ".pk";
}

let stageObserver = null;
function fitDevice() {
  const stage = $(".stage-inner");
  const dev = stage?.querySelector(".device");
  if (!stage || !dev) return;
  const w = stage.clientWidth, h = stage.clientHeight;
  const dw = dev.offsetWidth, dh = dev.offsetHeight;
  const pad = w < 500 ? 12 : 28;
  const s = Math.max(0.3, Math.min((w - pad) / dw, (h - pad) / dh, 1.5));
  dev.style.setProperty("--s", s.toFixed(4));
}

function buildFeatureShell(appKey) {
  view.innerHTML = `
  <section class="feature" data-app="${appKey}">
    <div class="stage${SHOW_VISUALS ? "" : " text"}" id="stage">
      <div class="stage-inner">${SHOW_VISUALS ? deviceMarkup(appKey) : `<article class="explain" aria-labelledby="xWhatK"><p class="xk" id="xWhatK">In simple words</p><p class="xw" id="xWhat"></p><div class="xeg"><p class="xk">Example</p><p id="xEg"></p></div><p class="xwho">Used by <b id="xWho"></b></p></article>`}</div>
      <div class="try" hidden><i></i><span></span></div>
      <button class="replay" type="button" tabindex="-1">${ICON.replay}<span>Replay</span></button>
    </div>
    <div class="info" id="info">
      <p class="eyebrow" id="fEyebrow"></p>
      <h1 id="fName"></h1>
      <div class="tierline" id="fTier"></div>
      <p class="def" id="fDef"></p>
      <details class="note" id="fNote"><summary>${ICON.plus}<span>Add a note</span></summary><label class="sr-only" for="fNoteText">Note about this feature</label><textarea id="fNoteText" maxlength="${LIMITS.note}" placeholder="Anything to change or ask about this feature?"></textarea></details>
      <p class="keys" aria-hidden="true"><kbd>←</kbd> <kbd>→</kbd> move · <kbd>Space</kbd> tick · <kbd>Enter</kbd> next</p>
      <div class="dock">
        <label class="include" id="fInclude">
          <input type="checkbox" id="fCheck">
          <span class="box">${ICON.tick}</span>
          <span class="lbl">Include this feature<small id="fIncSmall"></small></span>
          <span class="burst" aria-hidden="true">${Array.from({ length: 8 }, (_, i) => `<i style="--a:${i * 45}deg"></i>`).join("")}</span>
        </label>
        <div class="navrow">
          <button class="btn ghost back" type="button" id="fBack" aria-label="Previous">${ICON.back}<span class="bk">Back</span></button>
          <button class="btn next" type="button" id="fNext"><span class="nx">Next</span> ${ICON.arrow}</button>
        </div>
      </div>
    </div>
    <div class="ticket-slot"></div>
  </section>`;

  // ticket column lives inside the grid on desktop
  const slot = view.querySelector(".ticket-slot");
  slot.replaceWith($("#ticketWrap"));

  $("#fCheck").addEventListener("change", (e) => {
    const id = current.slice(2);
    setSel(id, e.target.checked);
    const inc = $("#fInclude");
    if (e.target.checked && !isReduced()) { inc.classList.remove("pop"); void inc.offsetWidth; inc.classList.add("pop"); }
    updateIncludeText();
    announce(e.target.checked ? "Added to your ticket." : "Removed from your ticket.");
  });
  $("#fNoteText").addEventListener("input", (e) => {
    const id = current.slice(2);
    const v = e.target.value.slice(0, LIMITS.note);
    if (v.trim()) S.notes[id] = v; else delete S.notes[id];
    save();
    updateNoteBadge();
  });
  $("#fBack").addEventListener("click", prev);
  $("#fNext").addEventListener("click", next);
  $(".replay").addEventListener("click", () => mountScene(parse(current).f, "none"));

  // swipe on touch
  const feat = view.querySelector(".feature");
  let sx = null, sy = 0, st = 0;
  feat.addEventListener("pointerdown", (e) => {
    if (e.pointerType !== "touch" || e.target.closest("[data-nodrag], textarea, input, .dock, button, summary")) { sx = null; return; }
    sx = e.clientX; sy = e.clientY; st = performance.now();
  });
  feat.addEventListener("pointerup", (e) => {
    if (sx == null) return;
    const dx = e.clientX - sx, dy = e.clientY - sy, dt = performance.now() - st;
    sx = null;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.6 && dt < 800) (dx < 0 ? next : prev)();
  });
  feat.addEventListener("pointercancel", () => (sx = null));

  if (!SHOW_VISUALS) return;
  stageObserver?.disconnect();
  stageObserver = new ResizeObserver(fitDevice);
  stageObserver.observe($(".stage-inner"));
  fitDevice();
}

function updateIncludeText() {
  const f = parse(current).f;
  const on = !!S.sel[f.id];
  $("#fIncSmall").textContent = f.tier === "essential"
    ? on ? "Recommended. On your ticket." : "Recommended. Not on your ticket."
    : on ? "Upgrade. On your ticket." : "Optional upgrade";
}
function updateNoteBadge() {
  const id = current.slice(2);
  const sum = $("#fNote summary span");
  sum.innerHTML = S.notes[id] ? `Your note <span class="has">saved</span>` : "Add a note";
}

function renderFeature(f, dir, prevScreen) {
  let root = view.querySelector(".feature");
  const sameChapter = root && root.dataset.app === f.app;
  if (!sameChapter) buildFeatureShell(f.app);
  root = view.querySelector(".feature");

  const list = featuresOf(f.app);
  const pos = list.indexOf(f);
  const app = appOf(f.app);
  const info = $("#info");
  info.classList.remove("swap");
  if (sameChapter && !isReduced()) { void info.offsetWidth; info.classList.add("swap"); }

  $("#fEyebrow").textContent = `${app.name} · ${pos + 1} of ${list.length}`;
  $("#fName").textContent = f.name;
  $("#fTier").innerHTML = f.tier === "essential"
    ? `<span class="tier">${ICON.star}${TIER_LABEL.essential}</span><span class="rec">Recommended: your system needs this</span>`
    : `<span class="tier upgrade">${ICON.up}${TIER_LABEL.upgrade}</span><span class="rec">Optional, adds extra value</span>`;
  $("#fDef").textContent = f.definition;
  $("#fCheck").checked = !!S.sel[f.id];
  $("#fCheck").setAttribute("aria-describedby", "fName fDef");
  $("#fInclude").classList.remove("pop");
  updateIncludeText();
  const note = $("#fNote");
  note.open = !!S.notes[f.id];
  $("#fNoteText").value = S.notes[f.id] || "";
  updateNoteBadge();

  const isLastInChapter = pos === list.length - 1;
  const appIdx = APPS.indexOf(app);
  $("#fNext .nx").textContent = isLastInChapter ? (appIdx === APPS.length - 1 ? "Send to developer" : `Next: ${APPS[appIdx + 1].name}`) : "Next";

  mountScene(f, sameChapter ? dir : "none");
  focusTicketOn(f.id);

  const n = FEATURES.indexOf(f) + 1;
  announce(`Feature ${n} of ${FEATURES.length}. ${app.name}, ${pos + 1} of ${list.length}. ${f.name}. ${TIER_LABEL[f.tier]}. ${S.sel[f.id] ? "Included" : "Not included"}.`);
  if (!sameChapter) { window.scrollTo(0, 0); }
  else if (innerWidth <= 900) window.scrollTo({ top: 0, behavior: "auto" });
}

// ── Scene mounting ──────────────────────────────────────────

function stopScene() {
  sceneCtrl?.destroy();
  sceneCtrl = null;
}

function mountScene(f, dir) {
  if (!SHOW_VISUALS) return mountText(f, dir);
  const device = $(".stage .device");
  const screen = device.querySelector(".screen");
  const scene = SCENES[f.id];
  const kind = device.dataset.kind;

  // frame variants (iPhone / Android) for the customer phone
  if (kind === "phone" && f.app === "customer") {
    device.classList.toggle("iphone", scene.frame === "iphone");
    device.classList.toggle("android", scene.frame === "android");
  }
  // reset frame chrome
  const sb = device.querySelector(".statusbar");
  if (sb) sb.classList.toggle("light", f.app === "rider");
  const url = device.querySelector(".url .u");
  const setUrl = (path) => { if (url) url.innerHTML = `<b>${esc(siteHost())}</b>${esc(path || "")}`; };
  setUrl("");
  const setNav = (k) => device.querySelectorAll(".win-nav a").forEach((a) => a.classList.toggle("on", a.dataset.nav === k));
  setNav("orders");

  const tryEl = $(".stage .try");
  tryEl.hidden = true;
  const replay = $(".stage .replay");
  replay.classList.remove("show");
  replay.tabIndex = -1;

  // retire the old scene: freeze it in place, slide it out, then clean up
  const prevCtrl = sceneCtrl;
  const old = screen.querySelector(".scene:not(.leaving)");
  if (old && dir !== "none" && !isReduced()) {
    old.getAnimations({ subtree: true }).forEach((a) => a.pause());
    old.classList.add("leaving");
    if (dir === "back") old.classList.add("rev");
    prevCtrl?.freeze?.();
    setTimeout(() => { prevCtrl?.destroy(); old.remove(); }, 170);
  } else {
    prevCtrl?.destroy();
    old?.remove();
  }
  screen.querySelectorAll(".scene.leaving").forEach((el) => { if (el !== old) el.remove(); });

  const el = document.createElement("div");
  el.className = "scene" + (dir !== "none" && !isReduced() ? " entering" + (dir === "back" ? " rev" : "") : "");
  el.dataset.scene = f.id;
  screen.appendChild(el);

  sceneCtrl = runScene(scene, el, {
    reduced: isReduced(),
    restaurant: restaurantName(),
    kind,
    debug: location.hostname === "localhost",
    setTone: (t) => sb?.classList.toggle("light", t === "light"),
    setUrl,
    setNav,
    onHint: (text) => { tryEl.querySelector("span").textContent = `Try it: ${text}`; tryEl.hidden = false; },
    onEnd: () => { replay.classList.add("show"); replay.tabIndex = 0; },
  });
}

function mountText(f, dir) {
  const ex = EXPLAIN[f.id] || { what: f.definition, eg: "" };
  $("#xWhat").textContent = ex.what;
  $("#xEg").textContent = ex.eg;
  $(".explain .xeg").hidden = !ex.eg;
  $("#xWho").textContent = USED_BY[f.app];
  const card = $(".explain");
  card.classList.remove("in");
  if (dir !== "none" && !isReduced()) { void card.offsetWidth; card.classList.add("in"); }
}

// ── Chapter menu ────────────────────────────────────────────

function openMenu() {
  const dlg = $("#menu");
  const cur = current?.startsWith("f:") ? current.slice(2) : null;
  dlg.innerHTML = `
  <div class="menu-inner">
    <div class="menu-head"><h2>Chapters</h2><button class="iconbtn" type="button" id="menuClose" aria-label="Close menu">${ICON.x}</button></div>
    <div class="menu-body">
      ${APPS.map((a) => {
        const list = featuresOf(a.key);
        const n = list.filter((f) => S.sel[f.id]).length;
        return `<div class="menu-chap">
          <button type="button" data-go="intro:${a.key}"><span class="sw" style="--c:${CH_COLOR[a.key]}"></span><span>${esc(a.name)}</span><span class="ct">${n}/${list.length}</span></button>
          <ul class="menu-list">${list.map((f) => `<li><button type="button" data-go="f:${f.id}" ${f.id === cur ? 'aria-current="step"' : ""}><span class="id">${String(FEATURES.indexOf(f) + 1).padStart(2, "0")}</span><span>${esc(f.name)}</span><span class="tk ${S.sel[f.id] ? "on" : ""}" aria-label="${S.sel[f.id] ? "on ticket" : "not on ticket"}"></span></button></li>`).join("")}</ul>
        </div>`;
      }).join("")}
    </div>
    <div class="menu-foot"><button class="btn" type="button" id="menuSend">Send to developer ${ICON.arrow}</button></div>
  </div>`;
  dlg.querySelector("#menuClose").addEventListener("click", () => dlg.close());
  dlg.querySelector("#menuSend").addEventListener("click", () => { dlg.close(); submit(); });
  dlg.querySelectorAll("[data-go]").forEach((b) => b.addEventListener("click", () => { dlg.close(); go(b.dataset.go, { jump: true }); }));
  dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); }, { once: true });
  dlg.showModal();
  dlg.querySelector('[aria-current="step"]')?.scrollIntoView({ block: "center" });
}

// ── Send + result screens ───────────────────────────────────

let sending = false;

function collectInput() {
  return {
    client: { ...S.client },
    selected: selectedIds(),
    notes: Object.fromEntries(Object.entries(S.notes).filter(([, v]) => v && v.trim())),
    comments: S.comments,
  };
}

async function submit() {
  if (sending) return;
  const v = validateInput(collectInput());
  if (!v.ok) return toast("Something went wrong. Please try again.");
  sending = true;
  const btn = $("#fNext") || $("#fRetry");
  if (btn) { btn.disabled = true; btn.setAttribute("aria-busy", "true"); const l = btn.querySelector(".nx") || btn; l.textContent = "Sending…"; }

  const fp = JSON.stringify(v.data);
  if (!S.sub || S.sub.fp !== fp) S.sub = { id: newSubmissionId(), fp, done: false };
  save(true);
  const date = new Date();
  const fileName = reportFileName(v.data.client.restaurant, S.sub.id, date);
  const md = buildReport(v.data, { audience: "owner", submissionId: S.sub.id, date });
  const res = await uploadReport(fileName, md);
  sending = false;
  if (res.ok) {
    S.sub.done = true;
    S.sentAt = Date.now();
    save(true);
    go("thanks", { jump: true });
  } else {
    go("failed", { jump: true });
  }
}

const dlIcon = () => '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M12 4v11M7 10.5l5 5 5-5M5 19.5h14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';

function waLink() {
  const sel = new Set(selectedIds());
  const per = APPS.map((a) => `${a.name} ${featuresOf(a.key).filter((f) => sel.has(f.id)).length}`).join(", ");
  const text = `Hi, I picked ${sel.size} of ${FEATURES.length} features (${per}). I'm attaching my report file.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

function downloadClientCopy() {
  const v = validateInput(collectInput());
  const md = buildReport(v.data, { audience: "client", submissionId: S.sub?.id || "", date: new Date() });
  const name = reportFileName(v.data.client.restaurant, S.sub?.id || "copy", new Date()).replace(/^report-/, "my-features-");
  const blob = new Blob([md], { type: "text/markdown;charset=utf-8" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = name;
  document.body.appendChild(a);
  a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
}

function stub(sel) {
  return `<div class="stub" aria-hidden="true">
    <div class="rname">${esc(BRAND_NAME)}</div><hr>
    ${APPS.map((a) => `<div class="row"><span>${esc(a.name)}</span><span>${featuresOf(a.key).filter((f) => sel.has(f.id)).length}</span></div>`).join("")}
    <hr><div class="row"><b>TOTAL</b><b>${sel.size} / ${FEATURES.length}</b></div>
    <span class="stamp">SENT</span></div>`;
}

function renderThanks() {
  body.appendChild($("#ticketWrap"));
  const sel = new Set(selectedIds());
  view.innerHTML = `
  <section class="thanks screen-in">
    <div class="thanks-inner">
      ${stub(sel)}
      <h1>Sent to the developer.</h1>
      <p>Your ${sel.size} chosen features reached ${esc(BRAND_NAME)}. Please wait for their response.</p>
      <div class="actions"><button class="btn dl" type="button" id="tDl">${dlIcon()} Download a copy</button><button class="btn ghost" type="button" id="tEdit">Change my choices</button></div>
    </div>
  </section>`;
  $("#tDl").addEventListener("click", downloadClientCopy);
  $("#tEdit").addEventListener("click", () => { renderTicket(); go(SEQ[SEQ.length - 1], { jump: true }); });
  announce("Sent to the developer. Please wait for their response.");
}

function renderFailed() {
  body.appendChild($("#ticketWrap"));
  view.innerHTML = `
  <section class="thanks screen-in">
    <div class="thanks-inner">
      <h1>It didn't send just now.</h1>
      <p>Probably the internet. Your choices are saved on this device, so nothing is lost. Pick one:</p>
      <div class="actions fail-actions">
        <button class="btn dl" type="button" id="fRetry">Try again</button>
        <button class="btn ghost" type="button" id="fDl">${dlIcon()} Download report</button>
        <a class="btn ghost" href="${esc(waLink())}" target="_blank" rel="noopener">Send on WhatsApp</a>
        <button class="btn ghost" type="button" id="fBackTo">${ICON.back} Back to the features</button>
      </div>
      <p style="font-size:15px">For WhatsApp: download the report first, then attach the file in the chat.</p>
    </div>
  </section>`;
  $("#fRetry").addEventListener("click", submit);
  $("#fDl").addEventListener("click", downloadClientCopy);
  $("#fBackTo").addEventListener("click", () => { renderTicket(); go(SEQ[SEQ.length - 1], { jump: true }); });
}

// ── Keyboard ────────────────────────────────────────────────

function onKey(e) {
  if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return;
  if (transitioning) { e.preventDefault(); transitioning.skip(); return; }
  if (e.key === "Escape" && sheetOpen()) { openSheet(false); $("#ticketTab").focus(); return; }
  if ($("#menu").open || sheetOpen()) return;

  const t = e.target;
  const typing = t.closest?.("textarea, select, [contenteditable='true']") || (t.tagName === "INPUT" && t.type !== "checkbox");
  if (typing) return;
  const onControl = t.closest?.("button, a, summary");
  const onCheckbox = t.tagName === "INPUT" && t.type === "checkbox";
  const p = parse(current || SEQ[0]);
  if (p.type !== "feature" && p.type !== "intro") return;

  switch (e.key) {
    case "ArrowRight": e.preventDefault(); next(); break;
    case "ArrowLeft": e.preventDefault(); prev(); break;
    case "Enter":
      if (onControl) return;
      e.preventDefault(); next(); break;
    case " ":
    case "Spacebar":
      if (p.type !== "feature" || onControl || onCheckbox) return;
      e.preventDefault();
      $("#fCheck").click();
      break;
  }
}

// ── Boot ────────────────────────────────────────────────────

function boot() {
  injectSprite();
  buildProgress();
  renderTicket();
  initHistory();
  document.addEventListener("keydown", onKey);
  $("#menuBtn").addEventListener("click", openMenu);
  $("#ticketTab").addEventListener("click", () => openSheet(!sheetOpen()));
  $("#sheetBackdrop").addEventListener("click", () => openSheet(false));
  reducedMQ.addEventListener?.("change", () => { if (current?.startsWith("f:")) mountScene(parse(current).f, "none"); });
  addEventListener("pagehide", () => save(true));
  const start = S.screen === "thanks" && S.sub?.done ? "thanks" : SEQ.includes(S.screen) ? S.screen : SEQ[0];
  S.started = true;
  render(start, "none");
  // Warm up the upload library in the background so sending is instant later.
  setTimeout(() => loadSdk().catch(() => {}), 5000);
}

boot();
