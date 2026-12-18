// ════════════════════════════════════════════════════════════
//  Scene engine + shared building blocks.
//  A scene is { frame, try?, build(api) }. build() writes markup and
//  schedules a short story on a timeline. Only the mounted scene runs.
// ════════════════════════════════════════════════════════════

export const EASE = "cubic-bezier(.2,.8,.2,1)";
export const SNAP = "cubic-bezier(.3,1.5,.5,1)";
export const INOUT = "cubic-bezier(.65,0,.35,1)";

export const esc = (s) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

export const rs = (n) => "Rs. " + Math.round(n).toLocaleString("en-US");

/**
 * Mount a scene into host. Returns a controller { destroy, takeover, endsAt }.
 * ctx: { reduced, restaurant, frame, setTone, setUrl, setNav, onHint, onEnd, kind }
 */
export function runScene(scene, host, ctx) {
  const reduced = !!ctx.reduced;
  const timers = new Set();
  const rafs = new Set();
  const anims = new Set();
  const loops = new Set();
  const cleanups = [];
  const ops = [];
  let started = false;
  let dead = false;
  let endAt = 0;
  let cursor = null;
  let cursorPos = null;

  const $ = (s, root = host) => (typeof s === "string" ? root.querySelector(s) : s);
  const $$ = (s, root = host) =>
    typeof s === "string" ? [...root.querySelectorAll(s)] : Array.isArray(s) ? s : s ? [s] : [];

  const safe = (fn) => () => {
    if (dead) return;
    try { fn(); } catch (e) { if (ctx.debug) console.warn("scene op failed", e); }
  };
  const sched = (t, fn, kind = "op", dur = 0) => {
    const op = { t: Math.max(0, t), fn: safe(fn), kind, done: false };
    ops.push(op);
    endAt = Math.max(endAt, t + dur);
    if (started) launch(op);
    return op;
  };
  const launch = (op) => {
    if (reduced) { if (op.kind !== "loop" && op.kind !== "press") { op.done = true; op.fn(); } return; }
    const id = setTimeout(() => { timers.delete(id); op.done = true; op.fn(); }, op.t);
    timers.add(id);
  };

  // scale of the device (screen px per design px)
  const scale = () => {
    const r = host.getBoundingClientRect();
    return host.offsetWidth ? r.width / host.offsetWidth : 1;
  };
  const centerOf = (el) => {
    const hr = host.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    const s = scale() || 1;
    return { x: (r.left - hr.left + r.width / 2) / s, y: (r.top - hr.top + r.height / 2) / s };
  };

  const animate = (el, kf, o, isLoop) => {
    const a = el.animate(kf, {
      duration: o.dur ?? 500,
      easing: o.ease || EASE,
      fill: isLoop ? "none" : o.fill || "forwards",
      delay: o.delay || 0,
      iterations: isLoop ? Infinity : o.iter || 1,
      direction: o.dir || "normal",
      composite: o.composite || "replace",
    });
    (isLoop ? loops : anims).add(a);
    if (reduced && !isLoop) a.finish();
    return a;
  };

  const api = {
    host, ctx, reduced, $, $$, esc, rs,
    restaurant: ctx.restaurant || "Your Restaurant",

    html(markup) { host.innerHTML = markup; },

    /** animate selector at time t with WAAPI keyframes */
    at(t, sel, kf, o = {}) {
      const st = o.stagger || 0;
      sched(t, () => $$(sel).forEach((el, i) => animate(el, kf, { ...o, delay: (o.delay || 0) + st * i })), "op", (o.dur ?? 500) + (o.delay || 0) + st * (o.n || 0));
      return t + (o.dur ?? 500);
    },
    /** gentle infinite loop; skipped when reduced motion is on */
    loop(t, sel, kf, o = {}) {
      sched(t, () => $$(sel).forEach((el, i) => animate(el, kf, { ...o, delay: (o.stagger || 0) * i }, true)), "loop");
    },
    call(t, fn) { sched(t, fn); return t; },
    text(t, sel, s) { sched(t, () => $$(sel).forEach((el) => (el.textContent = s))); return t; },
    htmlAt(t, sel, s) { sched(t, () => $$(sel).forEach((el) => (el.innerHTML = s))); return t; },
    cls(t, sel, c, on = true) { sched(t, () => $$(sel).forEach((el) => el.classList.toggle(c, on))); return t; },
    attr(t, sel, k, v) { sched(t, () => $$(sel).forEach((el) => el.setAttribute(k, v))); return t; },
    show(t, sel, o = {}) { return api.at(t, sel, [{ opacity: 0, transform: o.from || "translateY(10px)" }, { opacity: 1, transform: o.to || "none" }], { dur: 380, ...o }); },
    pop(t, sel, o = {}) { return api.at(t, sel, [{ opacity: 0, transform: "scale(.6)" }, { opacity: 1, transform: "scale(1)" }], { dur: 420, ease: SNAP, ...o }); },
    hide(t, sel, o = {}) { return api.at(t, sel, [{ opacity: 1 }, { opacity: 0, transform: o.to || "none" }], { dur: 260, ...o }); },

    /** typewriter. returns the time the typing ends */
    type(t, sel, str, o = {}) {
      const step = 1000 / (o.cps || 16);
      const chars = [...str];
      chars.forEach((_, i) => sched(t + i * step, () => $$(sel).forEach((el) => (el.textContent = chars.slice(0, i + 1).join("")))));
      return t + chars.length * step;
    },
    /** number counter */
    count(t, sel, from, to, o = {}) {
      const dur = o.dur ?? 900;
      const fmt = o.fmt || ((n) => Math.round(n).toLocaleString("en-US"));
      sched(t, () => {
        const els = $$(sel);
        if (reduced) { els.forEach((el) => (el.textContent = fmt(to))); return; }
        const t0 = performance.now();
        const tick = (now) => {
          const p = Math.min(1, (now - t0) / dur);
          const e = 1 - Math.pow(1 - p, 3);
          els.forEach((el) => (el.textContent = fmt(from + (to - from) * e)));
          if (p < 1 && !dead) { const id = requestAnimationFrame(tick); rafs.add(id); }
        };
        const id = requestAnimationFrame(tick);
        rafs.add(id);
      }, "op", dur);
      return t + dur;
    },
    /** move an SVG element along an SVG path (uses CSS transform in user units) */
    follow(t, sel, pathSel, o = {}) {
      const dur = o.dur ?? 2000;
      sched(t, () => {
        const el = $(sel);
        const path = $(pathSel);
        if (!el || !path) return;
        const len = path.getTotalLength();
        const from = o.from ?? 0;
        const to = o.to ?? 1;
        const place = (p) => {
          const d = len * (from + (to - from) * p);
          const pt = path.getPointAtLength(d);
          let rot = "";
          if (o.rotate) {
            const p2 = path.getPointAtLength(Math.min(len, d + 1));
            const p1 = path.getPointAtLength(Math.max(0, d - 1));
            rot = ` rotate(${(Math.atan2(p2.y - p1.y, p2.x - p1.x) * 180) / Math.PI}deg)`;
          }
          el.style.transform = `translate(${pt.x}px, ${pt.y}px)${rot}`;
          o.onStep?.(p, pt);
        };
        if (reduced) { place(1); return; }
        const t0 = performance.now();
        const ease = o.linear ? (x) => x : (x) => (x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2);
        const tick = (now) => {
          const p = Math.min(1, (now - t0) / dur);
          place(ease(p));
          if (p < 1 && !dead) { const id = requestAnimationFrame(tick); rafs.add(id); }
        };
        const id = requestAnimationFrame(tick);
        rafs.add(id);
      }, "op", dur);
      return t + dur;
    },
    /** draw an SVG stroke (element needs pathLength="1" + .draw class) */
    draw(t, sel, o = {}) {
      return api.at(t, sel, [{ strokeDashoffset: o.from ?? 1 }, { strokeDashoffset: o.to ?? 0 }], { dur: 900, ease: INOUT, ...o });
    },

    /** a finger tap (phones) or a mouse click (browser/desktop) on an element */
    press(t, sel, o = {}) {
      const mouse = ctx.kind === "browser" || ctx.kind === "desktop";
      if (mouse) {
        sched(Math.max(0, t - 520), () => {
          const el = $(sel);
          if (!el) return;
          const p = centerOf(el);
          p.x += o.dx || 0; p.y += o.dy || 0;
          if (!cursor) {
            cursor = document.createElement("div");
            cursor.className = "k-cursor";
            cursor.innerHTML = '<svg viewBox="0 0 20 24"><path d="M2 2 L2 19 L6.5 15 L9.5 22 L12.5 20.6 L9.6 14 L16 14 Z" fill="#fff" stroke="#111" stroke-width="1.6" stroke-linejoin="round"/></svg>';
            host.appendChild(cursor);
            cursorPos = { x: p.x + 60, y: p.y + 70 };
          }
          const a = cursor.animate(
            [{ transform: `translate(${cursorPos.x}px,${cursorPos.y}px)` }, { transform: `translate(${p.x}px,${p.y}px)` }],
            { duration: 500, easing: INOUT, fill: "forwards" }
          );
          anims.add(a);
          cursorPos = p;
        }, "press");
      }
      sched(t, () => {
        const el = $(sel);
        if (!el) return;
        const p = centerOf(el);
        p.x += o.dx || 0; p.y += o.dy || 0;
        const dot = document.createElement("div");
        dot.className = mouse ? "k-click" : "k-touch";
        dot.style.left = p.x + "px";
        dot.style.top = p.y + "px";
        host.appendChild(dot);
        const id = setTimeout(() => dot.remove(), 900);
        timers.add(id);
        if (!o.noPress) {
          const a = el.animate([{ transform: "scale(1)" }, { transform: "scale(.94)" }, { transform: "scale(1)" }], { duration: 260, easing: EASE });
          anims.add(a);
        }
      }, "press");
      return t;
    },

    hint(text) { ctx.onHint?.(text); },
    tone(t, v) { sched(t, () => ctx.setTone?.(v)); },
    url(t, v) { sched(t, () => ctx.setUrl?.(v)); },
    nav(t, v) { sched(t, () => ctx.setNav?.(v)); },
    end(ms) { endAt = Math.max(endAt, ms); },

    on(el, ev, fn, opts) {
      el.addEventListener(ev, fn, opts);
      cleanups.push(() => el.removeEventListener(ev, fn, opts));
    },
    /** stop the story, keep its end state, hand control to the user */
    takeover(runPending = true) {
      for (const id of timers) clearTimeout(id);
      timers.clear();
      for (const id of rafs) cancelAnimationFrame(id);
      rafs.clear();
      const pending = ops.filter((o) => !o.done && o.kind !== "loop" && o.kind !== "press").sort((a, b) => a.t - b.t);
      for (const op of pending) { op.done = true; if (runPending) op.fn(); }
      for (const a of anims) {
        try { a.finish(); } catch {}
        try { a.commitStyles(); } catch {}
        a.cancel();
      }
      anims.clear();
      if (cursor) { cursor.remove(); cursor = null; }
      ctx.onEnd?.();
    },
    /** pointer drag helper in scene coordinates */
    drag(sel, h) {
      const el = $(sel);
      if (!el) return;
      el.dataset.nodrag = "";
      el.style.touchAction = "none";
      let last = null;
      let taken = false;
      const pt = (e) => {
        const hr = host.getBoundingClientRect();
        const s = scale() || 1;
        return { x: (e.clientX - hr.left) / s, y: (e.clientY - hr.top) / s };
      };
      api.on(el, "pointerdown", (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (!taken) { api.takeover(); taken = true; }
        el.setPointerCapture?.(e.pointerId);
        last = pt(e);
        h.start?.(last, e);
      });
      api.on(el, "pointermove", (e) => {
        if (!last) return;
        const p = pt(e);
        h.move?.(p, { dx: p.x - last.x, dy: p.y - last.y }, e);
        last = p;
      });
      const up = (e) => { if (!last) return; last = null; h.end?.(pt(e), e); };
      api.on(el, "pointerup", up);
      api.on(el, "pointercancel", up);
    },
    /** click/tap handler that also ends the story first.
     *  { asSeen: true } stops the story where it is, so a toggle flips what
     *  the visitor can see right now instead of the story's end state. */
    tapOn(sel, fn, o = {}) {
      $$(sel).forEach((el) => {
        el.dataset.nodrag = "";
        el.style.cursor = "pointer";
        api.on(el, "click", (e) => { e.stopPropagation(); api.takeover(!o.asSeen); fn(el, e); });
      });
    },
  };

  scene.build(api);
  started = true;
  if (reduced) {
    ops.sort((a, b) => a.t - b.t);
    for (const op of ops) if (op.kind !== "loop" && op.kind !== "press") { op.done = true; op.fn(); }
    for (const a of anims) { try { a.finish(); } catch {} }
    queueMicrotask(() => ctx.onEnd?.());
  } else {
    for (const op of ops) launch(op);
    const id = setTimeout(() => ctx.onEnd?.(), endAt + 200);
    timers.add(id);
  }

  return {
    endsAt: endAt,
    takeover: () => api.takeover(),
    freeze() {
      for (const id of timers) clearTimeout(id);
      for (const id of rafs) cancelAnimationFrame(id);
      timers.clear(); rafs.clear();
      for (const a of anims) a.pause();
      for (const a of loops) a.pause();
    },
    destroy() {
      dead = true;
      for (const id of timers) clearTimeout(id);
      for (const id of rafs) cancelAnimationFrame(id);
      for (const a of anims) a.cancel();
      for (const a of loops) a.cancel();
      for (const fn of cleanups) fn();
      timers.clear(); rafs.clear(); anims.clear(); loops.clear();
    },
  };
}

// ════════════════════════════════════════════════════════════
//  Markup helpers
// ════════════════════════════════════════════════════════════

export const food = (name, cls = "", style = "") =>
  `<svg class="food ${cls}" viewBox="0 0 100 100" style="${style}" aria-hidden="true"><use href="#f-${name}"/></svg>`;
export const ic = (name, cls = "") =>
  `<svg class="ic ${cls}" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-${name}"/></svg>`;
export const av = (n, cls = "") =>
  `<svg class="av ${cls}" viewBox="0 0 60 60" aria-hidden="true"><use href="#a-${n}"/></svg>`;
export const bike = (cls = "", style = "") =>
  `<svg class="bike ${cls}" viewBox="0 0 120 90" style="${style}" aria-hidden="true"><use href="#bike"/></svg>`;

/** burger layers stacked inside one svg (each layer is its own <g> so it can move) */
export const burgerLayers = (cls = "") => `
  <svg class="burger ${cls}" viewBox="0 0 100 100" aria-hidden="true">
    <g class="L bunb"><use href="#f-bunb"/></g>
    <g class="L lett"><use href="#f-lett"/></g>
    <g class="L patty"><use href="#f-patty"/></g>
    <g class="L cheese"><use href="#f-cheese"/></g>
    <g class="L bunt"><use href="#f-bunt"/></g>
  </svg>`;

// map: 400×400 world. Main roads at x = 60/200/330, y = 70/200/320.
export const PLACES = {
  restaurant: [200, 70],
  customer: [330, 320],
  home: [330, 320],
  hostel: [60, 200],
  office: [330, 70],
};
export const ROUTE_MAIN = "M200 70 V200 H330 V320";

export const mapSvg = (vb = "0 0 400 400", inner = "", cls = "") =>
  `<svg class="k-map ${cls}" viewBox="${vb}" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><use href="#map"/>${inner}</svg>`;

export const pinSvg = (x, y, cls = "", color = "") =>
  `<g class="k-pin ${cls}" style="transform:translate(${x}px,${y}px)${color ? `;--pin:${color}` : ""}"><use href="#i-mappin" x="-14" y="-34" width="28" height="36"/></g>`;

/** deterministic pseudo QR code (decorative) */
export function qrSvg(seed = 7, cls = "") {
  const n = 21;
  let s = seed * 9301 + 49297;
  const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  let cells = "";
  const finder = (x, y) =>
    `<rect x="${x}" y="${y}" width="7" height="7" fill="#111"/><rect x="${x + 1}" y="${y + 1}" width="5" height="5" fill="#fff"/><rect x="${x + 2}" y="${y + 2}" width="3" height="3" fill="#111"/>`;
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++) {
      const inF = (x < 8 && y < 8) || (x > n - 9 && y < 8) || (x < 8 && y > n - 9);
      if (!inF && rnd() > 0.52) cells += `<rect x="${x}" y="${y}" width="1.02" height="1.02"/>`;
    }
  return `<svg class="qr ${cls}" viewBox="-1 -1 ${n + 2} ${n + 2}" shape-rendering="crispEdges" aria-hidden="true"><rect x="-1" y="-1" width="${n + 2}" height="${n + 2}" fill="#fff"/><g fill="#111">${cells}</g>${finder(0, 0)}${finder(n - 7, 0)}${finder(0, n - 7)}</svg>`;
}

/** countdown ring svg */
export const ring = (cls = "", r = 18, w = 4) =>
  `<svg class="k-ring ${cls}" viewBox="0 0 ${2 * r + w} ${2 * r + w}" aria-hidden="true"><circle cx="${r + w / 2}" cy="${r + w / 2}" r="${r}" class="bg" stroke-width="${w}"/><circle cx="${r + w / 2}" cy="${r + w / 2}" r="${r}" class="fg draw" pathLength="1" stroke-width="${w}" transform="rotate(-90 ${r + w / 2} ${r + w / 2})"/></svg>`;

export const stars = (n = 5, cls = "") =>
  `<span class="k-stars ${cls}">${Array.from({ length: n }, (_, i) => `<svg viewBox="0 0 24 24" class="st s${i}"><use href="#i-star"/></svg>`).join("")}</span>`;

// ════════════════════════════════════════════════════════════
//  SVG sprite: every illustration is original and drawn here.
// ════════════════════════════════════════════════════════════

const INK = "#2A1E14";
const O = `stroke="${INK}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"`;

const SPRITE_FOOD = `
<symbol id="f-bunt" viewBox="0 0 100 100"><path d="M13 50C13 27 31 15 50 15s37 12 37 35z" fill="#E7A24A" ${O}/><path d="M25 34c5-9 14-13 25-13" fill="none" stroke="#F7CC86" stroke-width="4" stroke-linecap="round"/><g fill="#FFF2D2" stroke="${INK}" stroke-width="1"><ellipse cx="38" cy="27" rx="2.6" ry="1.5" transform="rotate(-20 38 27)"/><ellipse cx="52" cy="23" rx="2.6" ry="1.5" transform="rotate(10 52 23)"/><ellipse cx="64" cy="30" rx="2.6" ry="1.5" transform="rotate(30 64 30)"/><ellipse cx="45" cy="37" rx="2.6" ry="1.5"/><ellipse cx="72" cy="40" rx="2.6" ry="1.5" transform="rotate(40 72 40)"/><ellipse cx="28" cy="42" rx="2.6" ry="1.5" transform="rotate(-30 28 42)"/></g></symbol>
<symbol id="f-cheese" viewBox="0 0 100 100"><path d="M11 50h78l-4 6-7-2-5 9-6-8-24 1-5 8-5-8-12 1z" fill="#FFC531" ${O}/></symbol>
<symbol id="f-patty" viewBox="0 0 100 100"><path d="M9 55q4-5 10-2 6-4 12 0 6-4 12 0 6-4 12 0 6-4 12 0 6-4 12 0 6-3 11 2 3 7-4 11-6 4-14 1-6 4-14 1-8 4-16 0-8 3-16-1-8 3-14-2-5-5-3-10z" fill="#CF7F2C" ${O}/><g fill="#F2B95C"><circle cx="22" cy="58" r="2"/><circle cx="38" cy="61" r="1.6"/><circle cx="55" cy="57" r="2.2"/><circle cx="70" cy="62" r="1.6"/><circle cx="82" cy="57" r="1.8"/><circle cx="30" cy="65" r="1.4"/><circle cx="62" cy="65" r="1.4"/></g></symbol>
<symbol id="f-lett" viewBox="0 0 100 100"><path d="M8 69q6-6 12-1t12 0 12 0 12 0 12 0 12 0 12-1l-2 7H10z" fill="#86C04A" ${O}/></symbol>
<symbol id="f-bunb" viewBox="0 0 100 100"><path d="M12 72h76q0 15-12 16H24q-12-1-12-16z" fill="#D99540" ${O}/></symbol>
<symbol id="f-burger" viewBox="0 0 100 100"><use href="#f-bunb"/><use href="#f-lett"/><use href="#f-patty"/><use href="#f-cheese"/><use href="#f-bunt"/></symbol>

<symbol id="f-karahi" viewBox="0 0 100 100"><path d="M5 45q-7 5 0 11M95 45q7 5 0 11" fill="none" stroke="#3A332E" stroke-width="5" stroke-linecap="round"/><path d="M8 50q42 52 84 0" fill="#3A332E" ${O}/><ellipse cx="50" cy="49" rx="43" ry="19" fill="#2A2522" ${O}/><ellipse cx="50" cy="50" rx="36" ry="14" fill="#C1441C"/><path d="M20 52q10-5 18 0" stroke="#E0702E" stroke-width="3" fill="none" stroke-linecap="round"/><g ${O} stroke-width="1.6"><path d="M30 44q6-6 12 0q2 6-6 7q-8 0-6-7z" fill="#E59240"/><path d="M50 50q6-7 13-1q1 6-7 7q-7 0-6-6z" fill="#E08A38"/><path d="M38 54q5-5 10 0q0 5-5 5q-6 0-5-5z" fill="#EBA050"/><path d="M60 42q5-4 10 1q0 5-6 5q-5-1-4-6z" fill="#E59240"/></g><path d="M24 47q8-8 16-4" stroke="#3E9B3A" stroke-width="3.4" fill="none" stroke-linecap="round"/><path d="M62 56q10-2 14-9" stroke="#3E9B3A" stroke-width="3.4" fill="none" stroke-linecap="round"/><g stroke="#F6D88E" stroke-width="1.6" stroke-linecap="round"><path d="M46 42l6 2M54 45l5-3M42 50l3 4M68 50l4 2"/></g><g fill="#5FAE43"><circle cx="34" cy="51" r="1.8"/><circle cx="56" cy="44" r="1.8"/><circle cx="72" cy="46" r="1.6"/><circle cx="48" cy="56" r="1.5"/></g></symbol>

<symbol id="f-biryani" viewBox="0 0 100 100"><ellipse cx="50" cy="66" rx="45" ry="18" fill="#E9E4DA" ${O}/><ellipse cx="50" cy="63" rx="38" ry="13" fill="#F6F2EA"/><path d="M16 64q2-30 34-34 32 4 34 34q-34 9-68 0z" fill="#FFF3D8" ${O}/><g stroke-width="2.4" stroke-linecap="round"><path d="M26 56l4-2M34 46l3 2M44 40l4-1M58 42l3 2M66 50l3 1M30 60l3 1M52 56l4-1M62 60l3-1M40 52l3 1M72 58l2-2" stroke="#F2A13A"/><path d="M36 58l3-1M48 48l3 1M56 50l3-2M68 54l2 2M28 52l3 0M46 60l3-1" stroke="#FFD27A"/></g><path d="M52 34q14-6 18 6q-2 10-14 8q-8-2-4-14z" fill="#C86A2A" ${O} stroke-width="1.8"/><path d="M68 38l9-8" stroke="#F3E6CF" stroke-width="4" stroke-linecap="round"/><path d="M24 62q6-10 14-4q-6 8-14 4z" fill="#F6DD4E" ${O} stroke-width="1.6"/><g fill="#4CAF50"><path d="M40 36q4-6 8-2q-4 5-8 2z"/><path d="M64 56q5-4 8 0q-5 4-8 0z"/></g><g stroke="#8A4E1E" stroke-width="2" stroke-linecap="round"><path d="M44 44q3 2 6 0M34 54q2 2 5 1"/></g></symbol>

<symbol id="f-fries" viewBox="0 0 100 100"><g ${O} stroke-width="1.8" fill="#F6C54A"><rect x="34" y="14" width="7" height="40" rx="2" transform="rotate(-8 37 34)"/><rect x="44" y="10" width="7" height="44" rx="2"/><rect x="54" y="13" width="7" height="42" rx="2" transform="rotate(7 57 34)"/><rect x="63" y="20" width="7" height="36" rx="2" transform="rotate(14 66 38)"/><rect x="27" y="22" width="7" height="34" rx="2" transform="rotate(-15 30 39)"/></g><path d="M24 44h52l-7 46H31z" fill="#D7362B" ${O}/><path d="M27 58h46" stroke="#FFF6E2" stroke-width="5"/><circle cx="50" cy="74" r="6" fill="#FFF6E2"/></symbol>

<symbol id="f-drink" viewBox="0 0 100 100"><path d="M56 6l-6 26" stroke="#D7362B" stroke-width="5" stroke-linecap="round"/><path d="M56 6l-6 26" stroke="#fff" stroke-width="5" stroke-dasharray="4 4" stroke-linecap="round"/><path d="M30 30h40l-5 60H35z" fill="#FDFBF6" ${O}/><path d="M32 50h36l-2 20H34z" fill="#D7362B"/><ellipse cx="50" cy="30" rx="22" ry="5" fill="#F2EEE6" ${O}/><path d="M38 40l1 8" stroke="#E7E1D6" stroke-width="3" stroke-linecap="round"/></symbol>

<symbol id="f-chai" viewBox="0 0 100 100"><g fill="none" stroke="#B9A28A" stroke-width="3" stroke-linecap="round" class="steam"><path d="M42 26q-5-6 0-12t0-12"/><path d="M56 28q-5-6 0-12t0-12"/></g><path d="M32 34h36l-5 54H37z" fill="#E8DCC8" fill-opacity=".55" ${O}/><path d="M34 42h32l-4 44H38z" fill="#B9763C"/><ellipse cx="50" cy="42" rx="16" ry="3.5" fill="#D9A86E"/><path d="M38 50v30" stroke="#fff" stroke-opacity=".5" stroke-width="3" stroke-linecap="round"/></symbol>

<symbol id="f-pakora" viewBox="0 0 100 100"><ellipse cx="50" cy="76" rx="42" ry="12" fill="#E9E4DA" ${O}/><g ${O} stroke-width="2"><path d="M18 70q-4-14 10-16q12-4 16 8q2 10-10 12q-12 2-16-4z" fill="#C9772B"/><path d="M40 66q-2-16 14-18q14 0 14 14q0 10-14 10q-12 0-14-6z" fill="#D2852F"/><path d="M62 72q-2-12 12-14q12 0 12 10q-2 10-12 10q-10 0-12-6z" fill="#BF6E26"/><path d="M30 56q0-12 12-12q10 2 8 12q-4 8-12 6q-8-1-8-6z" fill="#D88E36"/></g><g fill="#7A3E12"><circle cx="28" cy="64" r="1.6"/><circle cx="52" cy="58" r="1.6"/><circle cx="58" cy="64" r="1.4"/><circle cx="74" cy="66" r="1.6"/><circle cx="40" cy="52" r="1.4"/></g><g fill="#5FAE43"><circle cx="46" cy="62" r="1.5"/><circle cx="70" cy="70" r="1.4"/></g></symbol>

<symbol id="f-soup" viewBox="0 0 100 100"><g fill="none" stroke="#B9A28A" stroke-width="3" stroke-linecap="round" class="steam"><path d="M38 30q-5-6 0-12t0-12"/><path d="M52 28q-5-6 0-12t0-12"/><path d="M66 30q-5-6 0-12t0-12"/></g><path d="M12 48h76q-4 36-38 38q-34-2-38-38z" fill="#F4EDE2" ${O}/><ellipse cx="50" cy="48" rx="38" ry="9" fill="#A94A1A" ${O}/><g fill="#F2D27A"><circle cx="38" cy="47" r="2"/><circle cx="56" cy="49" r="2"/><circle cx="64" cy="46" r="1.6"/></g><path d="M40 50q6 2 12-1" stroke="#fff" stroke-opacity=".5" stroke-width="2" fill="none"/><path d="M30 62q20 10 40 0" stroke="#C2321C" stroke-width="3" fill="none"/></symbol>

<symbol id="f-roll" viewBox="0 0 100 100"><path d="M30 86l14-56q6-10 22-8q10 6 6 18L56 92z" fill="#E8C07A" ${O}/><path d="M42 36q10-14 26-8" fill="none" stroke="#C1441C" stroke-width="7" stroke-linecap="round"/><path d="M46 30q8-6 16-4" stroke="#86C04A" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M34 70l22 10 2 12-28-6z" fill="#F7F1E5" ${O}/><path d="M36 60l26 10" stroke="#F7F1E5" stroke-width="10"/></symbol>

<symbol id="f-kheer" viewBox="0 0 100 100"><path d="M18 50h64q-2 30-32 32q-30-2-32-32z" fill="#B85C3C" ${O}/><ellipse cx="50" cy="50" rx="32" ry="8" fill="#FBF1DC" ${O}/><g fill="#6DAE3C"><circle cx="44" cy="49" r="1.8"/><circle cx="56" cy="51" r="1.6"/></g><g fill="#C8913C"><circle cx="50" cy="47" r="1.6"/><circle cx="62" cy="48" r="1.4"/><circle cx="38" cy="51" r="1.4"/></g></symbol>
`;

const SPRITE_MISC = `
<symbol id="bag" viewBox="0 0 100 100"><path d="M36 26q0-14 14-14t14 14" fill="none" stroke="${INK}" stroke-width="4"/><path d="M20 26h60l6 66H14z" fill="#C99A5E" ${O}/><path d="M20 26l8 10h44l8-10" fill="#B5864C" ${O}/><circle cx="50" cy="60" r="12" fill="#FBF9F2" ${O} stroke-width="2"/><path d="M44 60l4 4 8-8" stroke="#A72A14" stroke-width="3" fill="none" stroke-linecap="round"/></symbol>

<symbol id="bike" viewBox="0 0 120 90"><g ${O}><rect x="4" y="22" width="32" height="28" rx="4" fill="#F2B12B"/><path d="M10 30h20" stroke-width="2"/><path d="M24 70L46 54h30l20 16" fill="none" stroke-width="3.5"/><path d="M38 52q16-14 38-8l8 10-40 6z" fill="#C2321C"/><path d="M28 47h26v6H30z" fill="#2B2B2B"/><path d="M84 38l8-4" stroke-width="4"/><path d="M86 40l10 26" fill="none" stroke-width="3"/><circle cx="24" cy="70" r="14" fill="#222"/><circle cx="96" cy="70" r="14" fill="#222"/><circle cx="24" cy="70" r="5" fill="#9AA"/><circle cx="96" cy="70" r="5" fill="#9AA"/><path d="M48 50l16 4-2 14" fill="none" stroke="#2B2B2B" stroke-width="7"/><path d="M46 46q2-20 16-24l8 4q-2 12-10 22z" fill="#1F6F5F"/><path d="M64 30l22 8" stroke="#1F6F5F" stroke-width="7"/><circle cx="66" cy="15" r="10" fill="#F4F1EA"/><path d="M68 12h9v6h-8z" fill="#33495A" stroke-width="1.6"/></g><circle cx="99" cy="44" r="3.6" fill="#FFE08A" class="headlight"/></symbol>

<symbol id="biketop" viewBox="0 0 40 40"><circle cx="20" cy="20" r="18" fill="#C2321C" stroke="#fff" stroke-width="3"/><path d="M20 9l7 18-7-4-7 4z" fill="#fff"/></symbol>

<symbol id="coin" viewBox="0 0 40 40"><circle cx="20" cy="20" r="17" fill="#F2C14E" stroke="${INK}" stroke-width="2.2"/><circle cx="20" cy="20" r="12" fill="none" stroke="#C9942A" stroke-width="2"/><text x="20" y="24.5" text-anchor="middle" font-size="11" font-weight="800" fill="#7A5310" font-family="system-ui">Rs</text></symbol>

<symbol id="note" viewBox="0 0 80 40"><rect x="2" y="2" width="76" height="36" rx="4" fill="#7BAE6A" stroke="#2F5A2A" stroke-width="2"/><rect x="8" y="8" width="64" height="24" rx="3" fill="none" stroke="#2F5A2A" stroke-opacity=".5" stroke-width="1.5"/><circle cx="58" cy="20" r="8" fill="#A9D29A" stroke="#2F5A2A" stroke-width="1.5"/><text x="22" y="25" text-anchor="middle" font-size="12" font-weight="800" fill="#1F3D1C" font-family="system-ui">1000</text></symbol>

<symbol id="house" viewBox="0 0 60 60"><path d="M8 28L30 10l22 18v24H8z" fill="#F2B12B" ${O}/><rect x="24" y="36" width="12" height="16" fill="#7A4A1E" ${O}/></symbol>
<symbol id="office" viewBox="0 0 60 60"><rect x="12" y="8" width="36" height="44" fill="#7FA9B5" ${O}/><g fill="#E8F3F6"><rect x="18" y="14" width="8" height="6"/><rect x="34" y="14" width="8" height="6"/><rect x="18" y="26" width="8" height="6"/><rect x="34" y="26" width="8" height="6"/></g><rect x="25" y="40" width="10" height="12" fill="#33495A"/></symbol>
<symbol id="hostel" viewBox="0 0 60 60"><path d="M6 24h48v28H6z" fill="#E36A4C" ${O}/><path d="M4 24l26-14 26 14z" fill="#A72A14" ${O}/><g fill="#FFF3D8"><rect x="12" y="30" width="8" height="8"/><rect x="26" y="30" width="8" height="8"/><rect x="40" y="30" width="8" height="8"/></g><rect x="26" y="42" width="8" height="10" fill="#5A2A1A"/></symbol>

<symbol id="map" viewBox="0 0 400 400">
  <rect x="-200" y="-200" width="800" height="800" fill="var(--m-land,#EFE6D2)"/>
  <g fill="var(--m-block,#E6DAC1)">
    <rect x="70" y="80" width="54" height="50" rx="4"/><rect x="136" y="80" width="58" height="50" rx="4"/><rect x="210" y="80" width="50" height="50" rx="4"/><rect x="272" y="80" width="52" height="50" rx="4"/>
    <rect x="70" y="141" width="54" height="53" rx="4"/><rect x="136" y="141" width="58" height="53" rx="4"/><rect x="210" y="141" width="50" height="53" rx="4"/><rect x="272" y="141" width="52" height="53" rx="4"/>
    <rect x="210" y="208" width="50" height="46" rx="4"/><rect x="272" y="208" width="52" height="46" rx="4"/><rect x="210" y="266" width="50" height="48" rx="4"/><rect x="272" y="266" width="52" height="48" rx="4"/>
    <rect x="340" y="80" width="30" height="50" rx="4"/><rect x="340" y="141" width="30" height="53" rx="4"/><rect x="340" y="208" width="30" height="106" rx="4"/>
    <rect x="70" y="328" width="54" height="32" rx="4"/><rect x="136" y="328" width="58" height="32" rx="4"/><rect x="210" y="328" width="114" height="32" rx="4"/><rect x="340" y="328" width="30" height="32" rx="4"/>
    <rect x="26" y="80" width="28" height="114" rx="4"/><rect x="26" y="208" width="28" height="106" rx="4"/><rect x="70" y="36" width="124" height="28" rx="4"/><rect x="210" y="36" width="114" height="28" rx="4"/>
  </g>
  <circle cx="130" cy="262" r="44" fill="var(--m-park,#B9D7A0)"/>
  <circle cx="130" cy="262" r="44" fill="none" stroke="var(--m-minor,#FFFFFF)" stroke-width="5"/>
  <circle cx="130" cy="262" r="20" fill="var(--m-park2,#A3CB86)"/>
  <rect x="340" y="80" width="30" height="50" rx="4" fill="var(--m-park,#B9D7A0)"/>
  <g stroke="var(--m-minor,#FFFFFF)" stroke-width="5" fill="none">
    <path d="M-200 30H600M-200 135H600M-200 260H74M186 260H600M-200 365H600M20 -200V600M130 -200V218M130 306V600M265 -200V600M375 -200V600M-200 430H600M-90 -200V600M470 -200V600"/>
  </g>
  <path d="M-20 112C110 138 250 226 420 300" stroke="var(--m-water,#8CC3CF)" stroke-width="13" fill="none"/>
  <path d="M-20 112C110 138 250 226 420 300" stroke="var(--m-tree,#7EAE69)" stroke-width="22" fill="none" stroke-dasharray="2 7" stroke-linecap="round" opacity=".55"/>
  <g stroke="var(--m-road,#FFFFFF)" stroke-width="11" fill="none" stroke-linecap="square">
    <path d="M-200 70H600M-200 200H600M-200 320H600M60 -200V600M200 -200V600M330 -200V600"/>
  </g>
  <circle cx="330" cy="70" r="14" fill="var(--m-road,#FFFFFF)"/><circle cx="330" cy="70" r="7" fill="var(--m-park,#B9D7A0)"/>
  <g font-family="Instrument Sans, system-ui, sans-serif" font-weight="700" font-size="11" letter-spacing="1.5" fill="var(--m-label,#8C7B5E)">
    <text x="272" y="116">GULBERG</text><text x="86" y="296" font-size="9">MODEL TOWN</text><text x="214" y="352">JOHAR TOWN</text><text x="74" y="186" transform="rotate(14 74 186)" font-size="8.5" fill="var(--m-water-label,#5F97A3)">CANAL ROAD</text><text x="214" y="246">FAISAL TOWN</text><text x="30" y="58">SHADMAN</text>
  </g>
</symbol>
`;

const P = `fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"`;
const SPRITE_ICONS = `
<symbol id="i-search" viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.5" ${P}/><path d="M16 16l4.5 4.5" ${P}/></symbol>
<symbol id="i-cart" viewBox="0 0 24 24"><path d="M3 4h2.5l2.2 11h10.6L20.5 7H7" ${P}/><circle cx="9.5" cy="19.5" r="1.4" fill="currentColor"/><circle cx="17" cy="19.5" r="1.4" fill="currentColor"/></symbol>
<symbol id="i-home" viewBox="0 0 24 24"><path d="M4 11l8-6.5 8 6.5V20H4z" ${P}/></symbol>
<symbol id="i-user" viewBox="0 0 24 24"><circle cx="12" cy="8.5" r="3.8" ${P}/><path d="M4.5 20.5c1.2-4 4-5.6 7.5-5.6s6.3 1.6 7.5 5.6" ${P}/></symbol>
<symbol id="i-bell" viewBox="0 0 24 24"><path d="M6 16.5V11a6 6 0 0112 0v5.5l1.5 1.5h-15z" ${P}/><path d="M10 20.5a2 2 0 004 0" ${P}/></symbol>
<symbol id="i-heart" viewBox="0 0 24 24"><path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0112 7.6 4.3 4.3 0 0119.5 10c0 5.4-7.5 10-7.5 10z" ${P}/></symbol>
<symbol id="i-heartf" viewBox="0 0 24 24"><path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0112 7.6 4.3 4.3 0 0119.5 10c0 5.4-7.5 10-7.5 10z" fill="currentColor"/></symbol>
<symbol id="i-star" viewBox="0 0 24 24"><path d="M12 3.2l2.7 5.6 6.1.8-4.5 4.2 1.1 6-5.4-2.9-5.4 2.9 1.1-6-4.5-4.2 6.1-.8z" stroke-linejoin="round" stroke-width="1.6"/></symbol>
<symbol id="i-clock" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8" ${P}/><path d="M12 7.5V12l3 2" ${P}/></symbol>
<symbol id="i-phone" viewBox="0 0 24 24"><path d="M6.5 3.5h3l1.5 4-2 1.3a10 10 0 005.2 5.2l1.3-2 4 1.5v3a2 2 0 01-2.2 2A15.5 15.5 0 014.5 5.7a2 2 0 012-2.2z" ${P}/></symbol>
<symbol id="i-chat" viewBox="0 0 24 24"><path d="M4.5 18.5l1.2-3.6A7.5 7.5 0 1119 15a7.6 7.6 0 01-9.7 2.5z" ${P}/></symbol>
<symbol id="i-gear" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3" ${P}/><path d="M12 2.8v2.4M12 18.8v2.4M2.8 12h2.4M18.8 12h2.4M5.5 5.5l1.7 1.7M16.8 16.8l1.7 1.7M5.5 18.5l1.7-1.7M16.8 7.2l1.7-1.7" ${P}/></symbol>
<symbol id="i-trash" viewBox="0 0 24 24"><path d="M5 7h14M9.5 7V4.5h5V7M6.5 7l1 13h9l1-13" ${P}/></symbol>
<symbol id="i-lock" viewBox="0 0 24 24"><rect x="5" y="10.5" width="14" height="10" rx="2.2" ${P}/><path d="M8 10.5V8a4 4 0 018 0v2.5" ${P}/></symbol>
<symbol id="i-check" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></symbol>
<symbol id="i-x" viewBox="0 0 24 24"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></symbol>
<symbol id="i-plus" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></symbol>
<symbol id="i-minus" viewBox="0 0 24 24"><path d="M5 12h14" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></symbol>
<symbol id="i-arrow" viewBox="0 0 24 24"><path d="M5 12h13M13 6.5l5.5 5.5-5.5 5.5" ${P} stroke-width="2.4"/></symbol>
<symbol id="i-back" viewBox="0 0 24 24"><path d="M19 12H6M11 6.5L5.5 12l5.5 5.5" ${P} stroke-width="2.4"/></symbol>
<symbol id="i-card" viewBox="0 0 24 24"><rect x="3" y="6" width="18" height="12.5" rx="2" ${P}/><path d="M3 10h18M6.5 15h4" ${P}/></symbol>
<symbol id="i-cash" viewBox="0 0 24 24"><rect x="2.5" y="6.5" width="19" height="11" rx="1.8" ${P}/><circle cx="12" cy="12" r="2.6" ${P}/></symbol>
<symbol id="i-wallet" viewBox="0 0 24 24"><path d="M4 7.5h14.5a1.5 1.5 0 011.5 1.5v9.5a1.5 1.5 0 01-1.5 1.5H5.5A1.5 1.5 0 014 18.5z" ${P}/><path d="M4 7.5l11-3 1 3" ${P}/><circle cx="16.5" cy="13.5" r="1.2" fill="currentColor"/></symbol>
<symbol id="i-gift" viewBox="0 0 24 24"><rect x="4" y="9" width="16" height="11" rx="1.5" ${P}/><path d="M3 9h18M12 9v11M12 9S9.5 4 7.5 5.5 9 9 12 9zm0 0s2.5-5 4.5-3.5S15 9 12 9z" ${P}/></symbol>
<symbol id="i-camera" viewBox="0 0 24 24"><path d="M4 8h3.5l1.8-2.5h5.4L16.5 8H20v11H4z" ${P}/><circle cx="12" cy="13.2" r="3.4" ${P}/></symbol>
<symbol id="i-send" viewBox="0 0 24 24"><path d="M4 12l16-7-6 16-3-6.5z" ${P}/></symbol>
<symbol id="i-pin" viewBox="0 0 24 24"><path d="M12 21s-6.5-6.2-6.5-11.2a6.5 6.5 0 0113 0C18.5 14.8 12 21 12 21z" ${P}/><circle cx="12" cy="9.8" r="2.3" ${P}/></symbol>
<symbol id="i-mappin" viewBox="0 0 28 36"><path d="M14 35s-12-11-12-20a12 12 0 0124 0c0 9-12 20-12 20z" fill="var(--pin,#C2321C)" stroke="#fff" stroke-width="2.2"/><circle cx="14" cy="14" r="4.6" fill="#fff"/></symbol>
<symbol id="i-nav" viewBox="0 0 24 24"><path d="M12 3l7 18-7-4.2L5 21z" ${P}/></symbol>
<symbol id="i-cal" viewBox="0 0 24 24"><rect x="3.5" y="5" width="17" height="15" rx="2" ${P}/><path d="M3.5 9.5h17M8 3v4M16 3v4" ${P}/></symbol>
<symbol id="i-chart" viewBox="0 0 24 24"><path d="M4 20V4M4 20h16M8 16v-4M12 16V8M16 16v-6" ${P}/></symbol>
<symbol id="i-print" viewBox="0 0 24 24"><path d="M7 9V3.5h10V9M7 17H4.5V9h15v8H17M7 14h10v6.5H7z" ${P}/></symbol>
<symbol id="i-list" viewBox="0 0 24 24"><path d="M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01" ${P} stroke-width="2.4"/></symbol>
<symbol id="i-menu" viewBox="0 0 24 24"><path d="M5 4h11l3 3v13H5z" ${P}/><path d="M8.5 10h7M8.5 13.5h7M8.5 17h4" ${P}/></symbol>
<symbol id="i-tag" viewBox="0 0 24 24"><path d="M3.5 12.5V4h8.5l8.5 8.5-8.5 8.5z" ${P}/><circle cx="8" cy="8.5" r="1.4" fill="currentColor"/></symbol>
<symbol id="i-bike" viewBox="0 0 24 24"><circle cx="6" cy="16" r="3.4" ${P}/><circle cx="18" cy="16" r="3.4" ${P}/><path d="M6 16l3.5-6h5l3.5 6M12.5 10l-1.5-3.5H8.5M14.5 10L16 6.5h2" ${P}/></symbol>
<symbol id="i-users" viewBox="0 0 24 24"><circle cx="9" cy="8.5" r="3.2" ${P}/><path d="M3 19.5c.8-3.4 3.2-5 6-5s5.2 1.6 6 5M15.5 5.6a3.2 3.2 0 010 6M17.5 14.7c1.8.6 3 2.1 3.5 4.8" ${P}/></symbol>
<symbol id="i-power" viewBox="0 0 24 24"><path d="M12 3.5v8M7 6.5a7 7 0 1010 0" ${P} stroke-width="2.4"/></symbol>
<symbol id="i-finger" viewBox="0 0 24 24"><path d="M7.5 6.5A6 6 0 0118 10.5v3M6 10a6 6 0 01.6-2.2M6 12.5v1.5c0 2.6 1 4.8 2.4 6.3M9 11a3 3 0 016 0v3c0 2.3-.6 4.3-1.6 6M12 11.5V14c0 2.4-.7 4.5-1.8 6.2M18 16.5a12 12 0 01-.9 3.2" ${P} stroke-width="1.6"/></symbol>
<symbol id="i-signal" viewBox="0 0 24 24"><rect x="3" y="15" width="3.2" height="5" rx=".8" fill="currentColor"/><rect x="8" y="11.5" width="3.2" height="8.5" rx=".8" fill="currentColor"/><rect x="13" y="8" width="3.2" height="12" rx=".8" fill="currentColor"/><rect x="18" y="4.5" width="3.2" height="15.5" rx=".8" fill="currentColor"/></symbol>
<symbol id="i-door" viewBox="0 0 24 24"><path d="M5 21V3.5h11V21M3 21h18M13 12.5h.01" ${P} stroke-width="2.2"/></symbol>
<symbol id="i-globe" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5" ${P}/><path d="M3.5 12h17M12 3.5c2.6 2.6 3.6 5.4 3.6 8.5s-1 5.9-3.6 8.5c-2.6-2.6-3.6-5.4-3.6-8.5s1-5.9 3.6-8.5z" ${P}/></symbol>
<symbol id="i-shield" viewBox="0 0 24 24"><path d="M12 3l7.5 3v5.5c0 4.6-3.2 8-7.5 9.5-4.3-1.5-7.5-4.9-7.5-9.5V6z" ${P}/></symbol>
<symbol id="i-sound" viewBox="0 0 24 24"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" ${P}/><path d="M15.5 9a4 4 0 010 6M18 6.5a7.5 7.5 0 010 11" ${P}/></symbol>
<symbol id="i-sun" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4" ${P}/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6" ${P}/></symbol>
<symbol id="i-moon" viewBox="0 0 24 24"><path d="M19.5 14.5A8 8 0 019.5 4.5a8 8 0 1010 10z" ${P}/></symbol>
<symbol id="i-face" viewBox="0 0 24 24"><path d="M4 8V5.5A1.5 1.5 0 015.5 4H8M16 4h2.5A1.5 1.5 0 0120 5.5V8M20 16v2.5a1.5 1.5 0 01-1.5 1.5H16M8 20H5.5A1.5 1.5 0 014 18.5V16M9 9.5v1M15 9.5v1M12 9.5v3.5h-1M9.5 16a3.5 3.5 0 005 0" ${P}/></symbol>
<symbol id="i-image" viewBox="0 0 24 24"><rect x="3.5" y="5" width="17" height="14" rx="2" ${P}/><circle cx="9" cy="10" r="1.6" ${P}/><path d="M4 17.5l5-4.5 3.5 3 3-2.5 4.5 4" ${P}/></symbol>
<symbol id="i-dl" viewBox="0 0 24 24"><path d="M12 4v11M7 10.5l5 5 5-5M5 19.5h14" ${P} stroke-width="2.4"/></symbol>
<symbol id="i-wa" viewBox="0 0 24 24"><path d="M4.5 19.5l1-3.6A8 8 0 1112 20a8.1 8.1 0 01-3.9-1z" ${P}/><path d="M9 9c.3 2.5 2.4 4.8 5 5.5l1.2-1.4-1.9-1-.8.8c-.9-.4-1.6-1.1-2-2l.8-.8-.9-1.9z" fill="currentColor"/></symbol>
`;

const SPRITE_PEOPLE = `
<symbol id="a-1" viewBox="0 0 60 60"><circle cx="30" cy="30" r="30" fill="#F6D9A8"/><path d="M10 58q2-16 20-17t20 17" fill="#2F6E8E"/><circle cx="30" cy="27" r="11" fill="#C68B59"/><path d="M19 25q1-12 11-12t11 11q-4-5-11-5t-11 6z" fill="#1E1A16"/><path d="M22 31q8 10 16 0q-1 7-8 8t-8-8z" fill="#2A221C"/></symbol>
<symbol id="a-2" viewBox="0 0 60 60"><circle cx="30" cy="30" r="30" fill="#D9E9D2"/><path d="M8 60q0-26 22-30t22 30z" fill="#C2321C"/><circle cx="30" cy="28" r="10" fill="#E0AC69"/><path d="M17 30q0-16 13-16t13 16q-2-9-13-9t-13 9z" fill="#C2321C"/><path d="M24 22q6-4 12 0" stroke="#2A1E14" stroke-width="3" fill="none"/></symbol>
<symbol id="a-3" viewBox="0 0 60 60"><circle cx="30" cy="30" r="30" fill="#FCE3D8"/><path d="M10 58q2-16 20-17t20 17" fill="#3B3B3B"/><circle cx="30" cy="28" r="10.5" fill="#A86B3C"/><path d="M18 24q2-10 12-10t12 8l4 1-6 1q-6-4-10-4t-12 4z" fill="#E6A817"/><path d="M19 23h23" stroke="#B58210" stroke-width="2"/></symbol>
<symbol id="a-4" viewBox="0 0 60 60"><circle cx="30" cy="30" r="30" fill="#CFE6E0"/><path d="M10 58q2-16 20-17t20 17" fill="#1F6F5F"/><circle cx="30" cy="29" r="10" fill="#8D5524"/><path d="M18 28q0-14 12-14t12 14v2H18z" fill="#F4F1EA" stroke="#2A1E14" stroke-width="1.6"/><path d="M22 26h16" stroke="#33495A" stroke-width="4"/></symbol>
<symbol id="a-5" viewBox="0 0 60 60"><circle cx="30" cy="30" r="30" fill="#E6DEF6"/><path d="M10 58q2-16 20-17t20 17" fill="#D99540"/><circle cx="30" cy="28" r="10.5" fill="#E8B98A"/><path d="M19 28q-1-15 11-15t11 15q-1-7-5-9-5 4-17 9z" fill="#4A2E1E"/></symbol>
`;

export const SPRITE = `<svg xmlns="http://www.w3.org/2000/svg" style="position:absolute;width:0;height:0;overflow:hidden" aria-hidden="true" focusable="false"><defs>${SPRITE_FOOD}${SPRITE_MISC}${SPRITE_ICONS}${SPRITE_PEOPLE}</defs></svg>`;

export function injectSprite() {
  if (typeof document === "undefined" || document.getElementById("kit-sprite")) return;
  const d = document.createElement("div");
  d.id = "kit-sprite";
  d.innerHTML = SPRITE;
  document.body.prepend(d);
}
