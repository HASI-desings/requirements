// ════════════════════════════════════════════════════════════
//  Chapter 1: Customer App scenes (phone frame, 280 × 580)
// ════════════════════════════════════════════════════════════

import { food, ic, av, bike, burgerLayers, mapSvg, pinSvg, ring, stars, qrSvg, ROUTE_MAIN, EASE, SNAP, INOUT, rs } from "./scene-kit.js";

export const CUSTOMER = {};
const S = CUSTOMER;

const DISH = {
  zinger: ["Zinger Burger", 650, "burger"],
  karahi: ["Chicken Karahi", 1450, "karahi"],
  biryani: ["Chicken Biryani", 480, "biryani"],
  fries: ["Masala Fries", 290, "fries"],
  drink: ["Cold Drink", 120, "drink"],
  chai: ["Doodh Patti Chai", 90, "chai"],
  pakora: ["Chicken Pakora", 380, "pakora"],
  soup: ["Hot & Sour Soup", 420, "soup"],
  roll: ["Chicken Tikka Roll", 450, "roll"],
  kheer: ["Kheer", 250, "kheer"],
};

const dishRow = (key, { cls = "", tag = "", add = true, style = "" } = {}) => {
  const [n, p, f] = DISH[key];
  return `<div class="k-card k-dish ${cls}" data-d="${key}" style="${style}"><div class="ph">${food(f)}</div><div><div class="nm">${n}</div>${tag}<div class="pr">${rs(p)}</div></div>${add ? `<div class="add">${ic("plus")}</div>` : "<span></span>"}</div>`;
};

const appHead = (a, title, right = "") =>
  `<div class="k-top"><div class="center" style="width:32px;height:32px;border-radius:10px;background:var(--turmeric)">${food("burger", "", "width:26px;height:26px")}</div><div class="brand">${a.esc(a.restaurant)}</div><span class="sp"></span>${right}</div>${title ? `<div class="disp" style="font-size:24px">${title}</div>` : ""}`;

const slideIn = (a, t, sel, from = "100%") => a.at(t, sel, [{ transform: `translateX(${from})` }, { transform: "translateX(0)" }], { dur: 420, ease: INOUT });
const slideOut = (a, t, sel, to = "-30%") => a.at(t, sel, [{ transform: "translateX(0)", opacity: 1 }, { transform: `translateX(${to})`, opacity: 0.4 }], { dur: 420, ease: INOUT });

// c01 · Phone Login with OTP ─────────────────────────────────
S.c01 = {
  build(a) {
    a.html(`
    <div class="k-app" style="padding:0">
      <div class="v1 abs" style="inset:0;padding:54px 20px 22px;display:flex;flex-direction:column;gap:12px;background:var(--cream)">
        <div class="row"><div class="center" style="width:46px;height:46px;border-radius:14px;background:var(--turmeric)">${food("burger", "", "width:36px;height:36px")}</div><div class="disp" style="font-size:19px;max-width:180px">${a.esc(a.restaurant)}</div></div>
        <div class="disp" style="font-size:30px;margin-top:20px">Sign in<br>to order</div>
        <div class="muted">We'll send a 4-digit code by SMS.</div>
        <div class="k-input" style="margin-top:6px"><span class="muted">+92</span><span style="width:1.5px;height:20px;background:var(--line)"></span><span class="num"></span><span class="caret"></span></div>
        <div class="k-btn send">Send code</div>
        <div class="guest center" style="margin-top:auto;height:46px;border-radius:14px;background:var(--soft);font-weight:750">Browse the menu as guest &rarr;</div>
      </div>
      <div class="v2 abs" style="inset:0;padding:70px 20px;background:var(--cream);transform:translateX(100%)">
        <div class="disp" style="font-size:28px">Enter the code</div>
        <div class="muted" style="margin-top:6px">Sent to +92 300 1234567</div>
        <div class="row" style="gap:10px;margin-top:26px">${[0, 1, 2, 3].map((i) => `<div class="ob ob${i} center" style="width:54px;height:62px;border-radius:14px;background:#fff;box-shadow:inset 0 0 0 2px var(--line);font:800 28px var(--f-display)"><span class="d${i}"></span></div>`).join("")}</div>
        <div class="ok row" style="margin-top:22px;color:var(--green);font-weight:800;font-size:15px;opacity:0">${ic("check")} Verified</div>
      </div>
      <div class="v3 abs" style="inset:0;padding:40px 16px 0;background:var(--cream);transform:translateX(100%);display:flex;flex-direction:column;gap:10px">
        ${appHead(a, "", `<div class="k-iconbtn">${ic("cart")}</div>`)}
        <div class="disp" style="font-size:24px">Salam, Ayesha</div>
        <div class="row" style="gap:6px"><span class="k-chip on">Burgers</span><span class="k-chip">Desi</span><span class="k-chip">Rice</span><span class="k-chip">Sides</span></div>
        ${dishRow("zinger")}${dishRow("karahi")}${dishRow("biryani")}
      </div>
      <div class="sms k-notif" style="top:8px;transform:translateY(-130%)"><div class="ico" style="background:#2E8B57">${ic("chat")}</div><div><div class="t">Messages <small>now</small></div><p>Your ${a.esc(a.restaurant)} code is <b style="font-size:14px;letter-spacing:2px">4827</b></p></div></div>
    </div>`);
    a.loop(700, ".guest", [{ boxShadow: "0 0 0 0 rgba(194,50,28,.0)" }, { boxShadow: "0 0 0 4px rgba(194,50,28,.25)" }, { boxShadow: "0 0 0 0 rgba(194,50,28,0)" }], { dur: 1600, iter: 2 });
    let t = a.type(400, ".num", "300 1234567", { cps: 16 });
    a.press(t + 250, ".send");
    a.at(t + 500, ".sms", [{ transform: "translateY(-130%)" }, { transform: "translateY(0)" }], { dur: 450, ease: SNAP });
    a.at(t + 1900, ".sms", [{ transform: "translateY(0)" }, { transform: "translateY(-130%)" }], { dur: 350 });
    slideOut(a, t + 1500, ".v1");
    slideIn(a, t + 1500, ".v2");
    "4827".split("").forEach((d, i) => {
      a.text(t + 2100 + i * 180, `.d${i}`, d);
      a.at(t + 2100 + i * 180, `.ob${i}`, [{ transform: "scale(.8)", boxShadow: "inset 0 0 0 2px #C2321C" }, { transform: "scale(1)", boxShadow: "inset 0 0 0 2px #2E8B57" }], { dur: 300, ease: SNAP });
    });
    a.show(t + 2950, ".ok");
    slideOut(a, t + 3600, ".v2");
    slideIn(a, t + 3600, ".v3");
    a.show(t + 3900, ".v3 .k-dish", { stagger: 90, n: 3 });
  },
};

// c02 · Digital Menu ─────────────────────────────────────────
S.c02 = {
  build(a) {
    const cats = ["Burgers", "Desi", "Rice", "Sides", "Drinks", "Sweet"];
    a.html(`
    <div class="k-app">
      ${appHead(a, "", `<div class="k-iconbtn">${ic("cart")}</div>`)}
      <div class="k-input search" style="height:42px;font-size:14px">${ic("search")}<span class="q muted">Search the menu</span></div>
      <div class="cats-wrap" style="overflow:hidden;margin:0 -16px;padding:0 16px"><div class="cats row" style="gap:6px">${cats.map((c, i) => `<span class="k-chip c${i} ${i === 0 ? "on" : ""}">${c}</span>`).join("")}</div></div>
      <div class="list col" style="gap:8px;position:relative">
        <div class="all col" style="gap:8px">${dishRow("zinger")}${dishRow("karahi")}${dishRow("biryani")}${dishRow("fries")}</div>
        <div class="res col abs" style="left:0;right:0;top:0;gap:8px;opacity:0">
          <div class="muted r0" style="font-weight:700;font-size:12px">2 results for "Zinger"</div>
          ${dishRow("zinger", { cls: "r1" })}
          <div class="k-card k-dish r2" style="opacity:.55;filter:grayscale(1)"><div class="ph">${food("burger")}</div><div><div class="nm">Zinger Stacker</div><div class="pr" style="color:var(--muted)">${rs(890)}</div></div><span class="k-tag" style="background:#1E1910;color:#fff">Sold out</span></div>
        </div>
      </div>
    </div>`);
    // categories slide like a swipe, highlight moves
    a.at(300, ".cats", [{ transform: "translateX(0)" }, { transform: "translateX(-150px)" }, { transform: "translateX(-150px)" }, { transform: "translateX(0)" }], { dur: 1700, ease: INOUT });
    a.cls(600, ".c0", "on", false); a.cls(600, ".c3", "on");
    a.cls(1300, ".c3", "on", false); a.cls(1300, ".c1", "on");
    a.at(600, ".all", [{ transform: "translateX(0)", opacity: 1 }, { transform: "translateX(-14px)", opacity: .3 }, { transform: "translateX(0)", opacity: 1 }], { dur: 700 });
    a.press(2200, ".search");
    a.text(2300, ".q", "");
    a.attr(2300, ".q", "class", "q");
    let t = a.type(2350, ".q", "Zinger", { cps: 10 });
    a.at(t + 100, ".all", [{ opacity: 1, transform: "none" }, { opacity: 0, transform: "translateY(8px)" }], { dur: 300 });
    a.at(t + 250, ".res", [{ opacity: 0 }, { opacity: 1 }], { dur: 200 });
    a.show(t + 250, ".r0, .r1");
    a.at(t + 500, ".r2", [{ opacity: 0, transform: "translateY(10px)", filter: "grayscale(0)" }, { opacity: 1, transform: "none", filter: "grayscale(0)" }], { dur: 380 });
    a.at(t + 1200, ".r2", [{ opacity: 1, filter: "grayscale(0)" }, { opacity: .55, filter: "grayscale(1)" }], { dur: 600 });
    a.pop(t + 1400, ".r2 .k-tag");
  },
};

// c03 · Customize Your Item (interactive spice slider + size) ─
S.c03 = {
  try: "drag the spice slider",
  build(a) {
    a.hint("drag the spice slider");
    const levels = ["Mild", "Medium", "Spicy", "Extra hot"];
    a.html(`
    <div class="k-app" style="padding-top:34px">
      <div class="hero center" style="position:relative;height:178px;margin:0 -16px;background:radial-gradient(circle at 50% 60%,#FFE3A0,#F2B12B 70%)">
        <div class="bwrap" style="width:150px;height:150px;transition:transform .35s cubic-bezier(.3,1.4,.5,1)">${burgerLayers("bg")}</div>
        <div class="xcheese abs" style="left:50%;top:50%;width:150px;height:150px;margin:-75px 0 0 -75px;opacity:0"><svg viewBox="0 0 100 100" style="width:100%;height:100%;overflow:visible"><g style="transform:translateY(-6px)"><use href="#f-cheese"/></g></svg></div>
        <div class="heat abs" style="inset:0;background:radial-gradient(circle at 50% 70%,rgba(214,40,20,.55),transparent 60%);opacity:0"></div>
        <div class="price abs disp" style="right:14px;top:12px;background:#fff;border-radius:12px;padding:6px 10px;font-size:18px">Rs. <span class="pv">650</span></div>
      </div>
      <div class="disp" style="font-size:21px">Zinger Burger</div>
      <div class="lbl muted" style="font-weight:700;font-size:11px;letter-spacing:.06em">SIZE</div>
      <div class="row" style="gap:8px"><span class="k-chip sz0 on" style="flex:1;justify-content:center;height:34px">Regular</span><span class="k-chip sz1" style="flex:1;justify-content:center;height:34px">Large +Rs. 130</span></div>
      <div class="row" style="justify-content:space-between"><span class="muted" style="font-weight:700;font-size:11px;letter-spacing:.06em">SPICE</span><b class="lv" style="color:var(--chili)">Medium</b></div>
      <div class="track" style="position:relative;height:30px">
        <div class="abs" style="left:0;right:0;top:12px;height:8px;border-radius:4px;background:linear-gradient(90deg,#F6D88E,#F2A33A,#E0552B,#A3170A)"></div>
        <div class="knob abs center" style="left:0;top:0;width:30px;height:30px;margin-left:-15px;border-radius:50%;background:#fff;box-shadow:0 2px 8px rgba(0,0,0,.35);transform:translateX(83px)"><svg viewBox="0 0 24 24" width="18" height="18"><path d="M8 7c4-2 9 1 10 6s-5 9-9 6-4-9-1-12z" fill="#C2321C"/><path d="M8 7l-2-3" stroke="#2E8B57" stroke-width="2.4" stroke-linecap="round"/></svg></div>
      </div>
      <div class="k-card row add1" style="padding:10px 12px;gap:10px"><span class="cb center" style="width:22px;height:22px;border-radius:7px;box-shadow:inset 0 0 0 2px var(--line);color:#fff"></span><b>Extra cheese</b><span class="sp"></span><span class="muted">+Rs. 80</span></div>
      <div class="k-input" style="height:40px;font-size:13px"><span class="muted req">Special request…</span></div>
    </div>`);
    const W = 248; // track width
    const setLevel = (x) => {
      x = Math.max(0, Math.min(W, x));
      a.$(".knob").style.transform = `translateX(${x}px)`;
      const i = Math.min(3, Math.floor((x / W) * 4));
      a.$(".lv").textContent = levels[i];
      a.$(".heat").style.opacity = String(Math.max(0, (x / W) - 0.2));
      return x;
    };
    a.press(700, ".sz1");
    a.cls(700, ".sz0", "on", false); a.cls(700, ".sz1", "on");
    a.call(700, () => (a.$(".bwrap").style.transform = "scale(1.14)"));
    a.count(700, ".pv", 650, 780, { dur: 500 });
    // knob slides to Extra hot
    a.at(1500, ".knob", [{ transform: "translateX(83px)" }, { transform: `translateX(${W - 8}px)` }], { dur: 900, ease: INOUT });
    a.text(1800, ".lv", "Spicy"); a.text(2200, ".lv", "Extra hot");
    a.at(1500, ".heat", [{ opacity: 0 }, { opacity: .75 }], { dur: 900 });
    a.at(2400, ".bg", [{ transform: "none" }, { transform: "translateX(-3px)" }, { transform: "translateX(3px)" }, { transform: "none" }], { dur: 260, iter: 2 });
    a.press(3000, ".add1");
    a.htmlAt(3000, ".cb", `<svg viewBox="0 0 24 24" width="16" height="16"><use href="#i-check"/></svg>`);
    a.at(3000, ".cb", [{ background: "transparent" }, { background: "#2E8B57", boxShadow: "none" }], { dur: 200 });
    a.at(3050, ".xcheese", [{ opacity: 0, transform: "translateY(-60px)" }, { opacity: 1, transform: "translateY(0)" }], { dur: 500, ease: SNAP });
    a.count(3050, ".pv", 780, 860, { dur: 400 });
    a.type(3700, ".req", "No onions please", { cps: 18 });
    a.attr(3700, ".req", "style", "color:var(--ink)");
    let x = W - 8;
    a.drag(".track", {
      start: (p) => { x = setLevel(p.x - 16); },
      move: (p) => { x = setLevel(p.x - 16); },
    });
    a.tapOn(".sz0, .sz1", (el) => {
      const large = el.classList.contains("sz1");
      a.$(".sz0").classList.toggle("on", !large); a.$(".sz1").classList.toggle("on", large);
      a.$(".bwrap").style.transform = large ? "scale(1.14)" : "scale(1)";
      a.$(".pv").textContent = String((large ? 780 : 650) + 80);
    });
  },
};

// c04 · Cart and Checkout ────────────────────────────────────
S.c04 = {
  build(a) {
    const items = [["zinger", 2], ["fries", 1], ["drink", 1]];
    const bill = [["Items", rs(1710)], ["Delivery", rs(150)], ["Tax (16%)", rs(274)], ["Discount", "− " + rs(200)]];
    a.html(`
    <div class="k-app">
      <div class="k-top"><div class="k-iconbtn">${ic("back")}</div><div class="ttl">Your cart</div></div>
      <div class="col items" style="gap:8px">${items.map(([k, q], i) => {
        const [n, p, f] = DISH[k];
        return `<div class="k-card it it${i} row" style="padding:8px;gap:10px;opacity:0"><div class="center" style="width:46px;height:46px;border-radius:10px;background:var(--soft)">${food(f, "", "width:38px;height:38px")}</div><div><b>${n}</b><div class="muted">${rs(p)}</div></div><span class="sp"></span><span class="center" style="width:30px;height:30px;border-radius:9px;background:var(--soft);font-weight:800">×${q}</span></div>`;
      }).join("")}</div>
      <div class="k-card bill" style="padding:12px 14px;margin-top:4px">
        ${bill.map(([l, v], i) => `<div class="row bl bl${i}" style="justify-content:space-between;padding:5px 0;opacity:0;${i === 3 ? "color:var(--green);font-weight:700" : ""}"><span>${l}</span><span>${v}</span></div>`).join("")}
        <div class="row" style="justify-content:space-between;border-top:2px dashed var(--line);margin-top:6px;padding-top:10px"><b style="font-size:15px">Total</b><b class="disp tot" style="font-size:24px">Rs. 0</b></div>
      </div>
      <div class="k-btn dark place" style="margin-top:auto;height:50px;font-size:15px">Place order · <span class="tot2">Rs. 1,934</span></div>
    </div>`);
    items.forEach((_, i) =>
      a.at(250 + i * 300, `.it${i}`, [{ opacity: 0, transform: "translateY(-120px) rotate(-6deg)" }, { opacity: 1, transform: "translateY(8px)" }, { opacity: 1, transform: "none" }], { dur: 560, ease: EASE })
    );
    bill.forEach((_, i) => a.show(1400 + i * 320, `.bl${i}`, { from: "translateX(-10px)" }));
    a.count(2700, ".tot", 0, 1934, { dur: 1100, fmt: (n) => rs(n) });
    a.at(3900, ".tot", [{ transform: "scale(1)" }, { transform: "scale(1.15)" }, { transform: "scale(1)" }], { dur: 400, ease: SNAP });
    a.press(4500, ".place");
  },
};

// c05 · GPS Location (interactive pin) ───────────────────────
const MAPZ = 1.5;
const areaAt = (x, y) => {
  if (Math.hypot(x - 130, y - 262) < 50) return "Model Town";
  if (y > 300 && x > 190) return "Johar Town";
  if (x > 265 && y < 200) return "Gulberg III";
  if (y >= 200 && x > 190) return "Faisal Town";
  if (y < 62) return "Shadman";
  if (y < 200 && x < 200) return "Canal View";
  return "Model Town Ext.";
};
const addrAt = (x, y) => `House ${10 + Math.round(Math.abs(x * 7 + y * 3) % 80)}, Block ${"ABCDEFGHJK"[Math.floor((x / 40) % 10)]}, ${areaAt(x, y)}`;

S.c05 = {
  try: "drag the pin",
  build(a) {
    a.hint("drag the pin");
    // map: 400 units * 1.5 = 600px; show the Johar Town corner
    const ox = -257, oy = -30; // map offset in px (Faisal Town in view)
    a.html(`
    <div class="k-app" style="padding:0">
      <div class="mapbox abs" style="inset:0;overflow:hidden">
        <div class="mz abs" style="left:0;top:0;width:600px;height:600px;transform-origin:0 0;transform:translate(${ox}px,${oy}px) scale(${MAPZ / 1.5})">
          ${mapSvg("0 0 400 400", `<circle class="k-pulse pls" cx="265" cy="200" r="20"/><circle class="k-dot" cx="265" cy="200" r="7"/>`)}
        </div>
        <div class="pin abs" style="left:0;top:0;width:34px;height:44px;margin:-44px 0 0 -17px;transform:translate(140px,270px);opacity:0;cursor:grab;filter:drop-shadow(0 6px 4px rgba(0,0,0,.25))"><svg viewBox="0 0 28 36" width="34" height="44"><use href="#i-mappin"/></svg></div>
      </div>
      <div class="k-top abs" style="left:14px;right:14px;top:38px"><div class="k-iconbtn">${ic("back")}</div><div class="k-input" style="flex:1;height:38px;font-size:13px">${ic("search")}<span class="muted">Search area</span></div></div>
      <div class="loc abs k-iconbtn" style="right:16px;bottom:186px;width:42px;height:42px;color:#2F80ED">${ic("nav")}</div>
      <div class="k-sheet sheet" style="transform:translateY(100%)">
        <div class="muted" style="font-weight:700;font-size:11px;letter-spacing:.06em">DELIVER TO</div>
        <div class="row" style="margin:6px 0 12px;gap:8px">${ic("pin")}<b class="addr" style="font-size:14px">Finding you…</b></div>
        <div class="k-btn">Confirm location</div>
      </div>
    </div>`);
    const toMap = (px, py) => ({ x: (px - ox) / 1.5, y: (py - oy) / 1.5 });
    a.loop(0, ".pls", [{ transform: "scale(.6)", opacity: 1 }, { transform: "scale(2.2)", opacity: 0 }], { dur: 1600 });
    a.at(200, ".mz", [{ transform: `translate(-20px,40px) scale(.7)` }, { transform: `translate(${ox}px,${oy}px) scale(1)` }], { dur: 1600, ease: INOUT });
    a.press(150, ".loc");
    a.at(1600, ".sheet", [{ transform: "translateY(100%)" }, { transform: "translateY(0)" }], { dur: 420, ease: EASE });
    a.at(1900, ".pin", [{ opacity: 0, transform: "translate(140px,170px)" }, { opacity: 1, transform: "translate(140px,270px)" }], { dur: 500, ease: SNAP });
    a.text(2200, ".addr", addrAt(265, 200));
    // demo drag: the pin moves to a nearby street, address updates
    a.at(3200, ".pin", [{ transform: "translate(140px,270px)" }, { transform: "translate(90px,200px)" }], { dur: 900, ease: INOUT });
    a.call(4100, () => { const m = toMap(90, 200); a.$(".addr").textContent = addrAt(m.x, m.y); });
    a.at(4100, ".addr", [{ opacity: .3 }, { opacity: 1 }], { dur: 300 });
    let pos = { x: 90, y: 200 };
    a.drag(".pin", {
      start: () => { a.$(".pin").style.opacity = "1"; },
      move: (p, d) => {
        pos = { x: Math.max(20, Math.min(260, pos.x + d.dx)), y: Math.max(90, Math.min(380, pos.y + d.dy)) };
        a.$(".pin").style.transform = `translate(${pos.x}px,${pos.y}px)`;
        const m = toMap(pos.x, pos.y);
        a.$(".addr").textContent = addrAt(m.x, m.y);
      },
    });
  },
};

// c06 · Saved Addresses ──────────────────────────────────────
S.c06 = {
  try: "tap an address",
  build(a) {
    a.hint("tap an address");
    const places = [
      ["house", "Home", "House 12, Block G, Johar Town", 330, 320],
      ["hostel", "Hostel", "Room 214, Canal View Hostel", 60, 200],
      ["office", "Office", "3rd Floor, MM Alam Road, Gulberg", 330, 70],
    ];
    const W = 280, H = 260, Z = 1.25;
    const off = (x, y) => `translate(${W / 2 - x * Z}px, ${H / 2 - y * Z}px)`;
    a.html(`
    <div class="k-app" style="padding:0">
      <div class="abs" style="left:0;right:0;top:0;height:${H}px;overflow:hidden">
        <div class="mz abs" style="left:0;top:0;width:${400 * Z}px;height:${400 * Z}px;transform:${off(330, 320)}">${mapSvg()}</div>
        <div class="pin abs" style="left:${W / 2 - 17}px;top:${H / 2 - 44}px;filter:drop-shadow(0 6px 4px rgba(0,0,0,.25))"><svg viewBox="0 0 28 36" width="34" height="44"><use href="#i-mappin"/></svg></div>
      </div>
      <div class="abs col" style="left:0;right:0;top:${H - 22}px;bottom:0;background:var(--cream);border-radius:22px 22px 0 0;padding:18px 16px;gap:9px">
        <div class="disp" style="font-size:20px">Deliver to</div>
        ${places.map(([k, n, ad], i) => `<div class="k-card row pl pl${i}" data-i="${i}" style="padding:10px;gap:10px;box-shadow:inset 0 0 0 2px ${i === 0 ? "var(--ink)" : "transparent"},0 8px 18px -12px rgba(30,25,16,.35)"><svg viewBox="0 0 60 60" width="40" height="40"><use href="#${k}"/></svg><div style="min-width:0"><b style="font-size:14px">${n}</b><div class="muted" style="font-size:11.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${ad}</div></div></div>`).join("")}
        <div class="k-btn" style="margin-top:auto">Deliver here</div>
      </div>
    </div>`);
    const select = (i, animate = true) => {
      const [, , , x, y] = places[i];
      a.$$(".pl").forEach((el, j) => (el.style.boxShadow = `inset 0 0 0 2px ${j === i ? "var(--ink)" : "transparent"},0 8px 18px -12px rgba(30,25,16,.35)`));
      const mz = a.$(".mz");
      const from = getComputedStyle(mz).transform;
      mz.style.transform = off(x, y);
      if (animate && !a.reduced) {
        mz.animate([{ transform: from }, { transform: off(x, y) }], { duration: 700, easing: INOUT });
        a.$(".pin").animate([{ transform: "translateY(-30px)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 450, delay: 500, easing: SNAP, fill: "backwards" });
      }
    };
    a.press(900, ".pl1"); a.call(900, () => select(1));
    a.press(2600, ".pl2"); a.call(2600, () => select(2));
    a.press(4200, ".pl0"); a.call(4200, () => select(0));
    a.end(5200);
    a.tapOn(".pl", (el) => select(+el.dataset.i));
  },
};

// c07 · Delivery Zone Check (interactive) ────────────────────
const ZONE = [[120, 40], [360, 60], [385, 250], [300, 380], [150, 360], [95, 200]];
const inZone = (x, y) => {
  let c = false;
  for (let i = 0, j = ZONE.length - 1; i < ZONE.length; j = i++) {
    const [xi, yi] = ZONE[i], [xj, yj] = ZONE[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c;
  }
  return c;
};
S.c07 = {
  try: "drag the pin in or out",
  build(a) {
    a.hint("drag the pin in or out");
    const Z = 0.74, ox = -10, oy = 20; // map px = x*Z+ox
    const zp = ZONE.map(([x, y]) => `${x},${y}`).join(" ");
    a.html(`
    <div class="k-app" style="padding:0">
      <div class="abs" style="inset:0;overflow:hidden;background:#EFE6D2">
        <div class="abs" style="left:${ox}px;top:${oy}px;width:${400 * Z}px;height:${400 * Z}px">${mapSvg("0 0 400 400", `<polygon class="zone draw" pathLength="1" points="${zp}" fill="rgba(46,139,87,.0)" stroke="#2E8B57" stroke-width="4" stroke-linejoin="round" stroke-dasharray="1"/>`)}</div>
        <div class="zl abs k-tag" style="left:150px;top:62px;background:#2E8B57;color:#fff;opacity:0">Delivery area</div>
        <div class="p1 abs" style="left:0;top:0;width:34px;height:44px;margin:-44px 0 0 -17px;transform:translate(${210 * Z + ox}px,${220 * Z + oy}px);opacity:0"><svg viewBox="0 0 28 36" width="34" height="44" style="--pin:#2E8B57"><use href="#i-mappin"/></svg></div>
        <div class="p2 abs" style="left:0;top:0;width:34px;height:44px;margin:-44px 0 0 -17px;transform:translate(${40 * Z + ox}px,${380 * Z + oy}px);opacity:0;cursor:grab"><svg class="p2s" viewBox="0 0 28 36" width="34" height="44" style="--pin:#C2321C"><use href="#i-mappin"/></svg></div>
      </div>
      <div class="k-top abs" style="left:14px;right:14px;top:38px"><div class="k-iconbtn">${ic("back")}</div><b style="font-size:15px">Check your area</b></div>
      <div class="k-sheet" style="padding-bottom:20px">
        <div class="ok row" style="gap:10px;opacity:0"><span class="center" style="width:34px;height:34px;border-radius:50%;background:#2E8B57;color:#fff">${ic("check")}</span><div><b style="font-size:15px">We deliver here</b><div class="muted">Faisal Town · about 30 min</div></div></div>
        <div class="no row abs" style="left:16px;right:16px;top:26px;gap:10px;opacity:0"><span class="center" style="width:34px;height:34px;border-radius:50%;background:var(--chili);color:#fff">${ic("x")}</span><div><b class="nt" style="font-size:15px">We don't deliver here yet</b><div class="muted ns">Shadman is outside our area</div></div></div>
      </div>
    </div>`);
    a.draw(300, ".zone", { dur: 1300 });
    a.at(1500, ".zone", [{ fill: "rgba(46,139,87,0)" }, { fill: "rgba(46,139,87,.18)" }], { dur: 500 });
    a.show(1600, ".zl");
    a.at(2100, ".p1", [{ opacity: 0, transform: `translate(${210 * Z + ox}px,${120 * Z + oy}px)` }, { opacity: 1, transform: `translate(${210 * Z + ox}px,${220 * Z + oy}px)` }], { dur: 500, ease: SNAP });
    a.show(2500, ".ok");
    a.at(3600, ".p1", [{ opacity: 1 }, { opacity: .35 }], { dur: 300 });
    a.at(3600, ".ok", [{ opacity: 1 }, { opacity: 0 }], { dur: 250 });
    a.at(3700, ".p2", [{ opacity: 0, transform: `translate(${40 * Z + ox}px,${280 * Z + oy}px)` }, { opacity: 1, transform: `translate(${40 * Z + ox}px,${380 * Z + oy}px)` }], { dur: 500, ease: SNAP });
    a.show(4100, ".no");
    a.at(4100, ".no", [{ transform: "translateX(0)" }, { transform: "translateX(-6px)" }, { transform: "translateX(6px)" }, { transform: "none" }], { dur: 300, delay: 300 });
    let pos = { x: 40 * Z + ox, y: 380 * Z + oy };
    const update = () => {
      const mx = (pos.x - ox) / Z, my = (pos.y - oy) / Z;
      const ins = inZone(mx, my);
      a.$(".p2s").style.setProperty("--pin", ins ? "#2E8B57" : "#C2321C");
      a.$(".no").style.opacity = ins ? 0 : 1;
      a.$(".ok").style.opacity = ins ? 1 : 0;
      a.$(".ok .muted").textContent = `${areaAt(mx, my)} · about ${25 + Math.round(Math.hypot(mx - 200, my - 70) / 12)} min`;
      a.$(".ns").textContent = `${areaAt(mx, my)} is outside our area`;
    };
    a.drag(".p2", {
      start: () => { a.$(".p1").style.opacity = ".35"; },
      move: (p, d) => {
        pos = { x: Math.max(16, Math.min(264, pos.x + d.dx)), y: Math.max(100, Math.min(470, pos.y + d.dy)) };
        a.$(".p2").style.transform = `translate(${pos.x}px,${pos.y}px)`;
        update();
      },
    });
  },
};

// c08 · Payments ─────────────────────────────────────────────
S.c08 = {
  try: "pick a way to pay",
  build(a) {
    a.hint("pick a way to pay");
    const opts = [
      ["Cash on delivery", "Pay the rider", "cash", "#2E8B57"],
      ["JazzCash", "Mobile wallet", "wallet", "#7A2A1A"],
      ["Easypaisa", "Mobile wallet", "wallet", "#1E6F4A"],
      ["Debit or credit card", "Visa, Mastercard", "card", "#33495A"],
    ];
    a.html(`
    <div class="k-app">
      <div class="k-top"><div class="k-iconbtn">${ic("back")}</div><div class="ttl">Payment</div></div>
      <div class="k-card row" style="padding:12px 14px;justify-content:space-between"><span class="muted">Order total</span><b class="disp" style="font-size:22px">Rs. 1,934</b></div>
      <div class="col" style="gap:8px">${opts.map(([n, s, i, c], k) => `<div class="k-card row op op${k}" data-k="${k}" style="padding:11px 12px;gap:11px"><span class="center" style="width:38px;height:38px;border-radius:11px;background:${c};color:#fff">${ic(i)}</span><div><b style="font-size:14px">${n}</b><div class="muted" style="font-size:11.5px">${s}</div></div><span class="sp"></span><span class="rad" style="width:22px;height:22px;border-radius:50%;box-shadow:inset 0 0 0 2px var(--line)"></span></div>`).join("")}</div>
      <div class="k-btn dark pay" style="margin-top:auto;height:50px;font-size:15px">Pay Rs. 1,934</div>
      <div class="done abs center" style="inset:0;background:var(--cream);opacity:0;pointer-events:none">
        <div class="center" style="gap:12px">
          <div style="position:relative;width:76px;height:76px"><div class="proc abs" style="inset:4px">${ring("", 30, 6)}</div>
          <div class="tick abs center" style="inset:0;border-radius:50%;background:#2E8B57;color:#fff;opacity:0"><svg viewBox="0 0 24 24" width="40" height="40"><use href="#i-check"/></svg></div></div>
          <b class="dt disp" style="font-size:22px;margin-top:6px">Processing…</b>
          <div class="muted ds">Please wait</div>
        </div>
      </div>
    </div>`);
    const pick = (k) => a.$$(".op").forEach((el, i) => {
      el.style.boxShadow = i === k ? "inset 0 0 0 2px var(--ink),0 8px 18px -12px rgba(30,25,16,.35)" : "";
      el.querySelector(".rad").style.boxShadow = i === k ? "inset 0 0 0 7px var(--chili)" : "inset 0 0 0 2px var(--line)";
    });
    a.press(700, ".op0"); a.call(700, () => pick(0));
    a.press(1500, ".op1"); a.call(1500, () => pick(1));
    a.press(2400, ".pay");
    a.at(2600, ".done", [{ opacity: 0 }, { opacity: 1 }], { dur: 250 });
    a.at(2600, ".proc .fg", [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { dur: 1300, ease: INOUT });
    a.at(3900, ".proc", [{ opacity: 1 }, { opacity: 0, transform: "scale(.6)" }], { dur: 200 });
    a.pop(3950, ".tick");
    a.text(3950, ".dt", "Paid");
    a.text(3950, ".ds", "JazzCash · Ref 884120");
    a.tapOn(".op", (el) => { a.$(".done").style.opacity = 0; pick(+el.dataset.k); a.$(".pay").textContent = `Pay Rs. 1,934 with ${opts[+el.dataset.k][0].split(" ")[0]}`; });
  },
};

// c09 · Order Status ─────────────────────────────────────────
S.c09 = {
  build(a) {
    const steps = [
      ["Order received", "8:42 PM", `<svg viewBox="0 0 40 40"><rect x="10" y="6" width="20" height="28" rx="2" fill="#fff" stroke="currentColor" stroke-width="2.4"/><path d="M14 14h12M14 19h12M14 24h7" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>`],
      ["Cooking", "8:45 PM", `<svg viewBox="0 0 40 40"><path class="flame" d="M20 32c-5 0-7-4-5-8 1 2 3 2 3 0 0-4 3-6 4-9 2 4 6 7 6 11s-3 6-8 6z" fill="#F2A33A" style="transform-origin:20px 32px"/><path d="M6 30h28" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>`],
      ["On the way", "9:03 PM", `<svg viewBox="0 0 120 90" class="bk"><use href="#bike"/></svg>`],
      ["Delivered", "9:18 PM", `<svg viewBox="0 0 60 60"><use href="#house"/></svg>`],
    ];
    const titles = ["We got your order", "Cooking your food", "On the way to you", "Delivered. Enjoy!"];
    a.html(`
    <div class="k-app">
      <div class="k-top"><div class="k-iconbtn">${ic("back")}</div><div class="ttl">Order #1042</div></div>
      <div class="k-card" style="padding:14px;background:var(--ink);color:#FFF6E2">
        <div style="font-size:11px;font-weight:700;letter-spacing:.06em;opacity:.7">STATUS</div>
        <div class="disp hd" style="font-size:24px;margin-top:4px;color:var(--turmeric)">${titles[0]}</div>
      </div>
      <div class="track" style="position:relative;padding:6px 4px 0 4px">
        <div class="abs" style="left:31px;top:34px;width:4px;height:270px;border-radius:2px;background:var(--line)"></div>
        <div class="fill abs" style="left:31px;top:34px;width:4px;height:270px;border-radius:2px;background:var(--green);transform-origin:top;transform:scaleY(0)"></div>
        ${steps.map(([n, tm, svg], i) => `<div class="row st st${i}" style="gap:14px;height:90px;align-items:center;position:relative">
          <div class="dot center" style="width:58px;height:58px;border-radius:50%;background:#fff;color:var(--muted);box-shadow:0 0 0 3px var(--line);flex:none;opacity:.6;transform:scale(.86)"><div style="width:40px;height:40px">${svg}</div></div>
          <div class="lb" style="opacity:.45"><b style="font-size:15px">${n}</b><div class="muted tm" style="opacity:0">${tm}</div></div>
        </div>`).join("")}
      </div>
    </div>`);
    steps.forEach((_, i) => {
      const t = 300 + i * 1150;
      a.at(t, `.st${i} .dot`, [{ opacity: .6, transform: "scale(.86)", boxShadow: "0 0 0 3px #EADFC8" }, { opacity: 1, transform: "scale(1)", boxShadow: "0 0 0 3px #2E8B57" }], { dur: 420, ease: SNAP });
      a.at(t, `.st${i} .dot`, [{ color: "#7A6E5A" }, { color: "#1E1910" }], { dur: 300 });
      a.at(t, `.st${i} .lb`, [{ opacity: .45 }, { opacity: 1 }], { dur: 300 });
      a.at(t + 100, `.st${i} .tm`, [{ opacity: 0 }, { opacity: 1 }], { dur: 300 });
      a.text(t, ".hd", titles[i]);
      a.at(t, ".hd", [{ opacity: 0, transform: "translateY(6px)" }, { opacity: 1, transform: "none" }], { dur: 300 });
      if (i > 0) a.at(t - 700, ".fill", [{ transform: `scaleY(${(i - 1) / 3})` }, { transform: `scaleY(${i / 3})` }], { dur: 700, ease: INOUT });
    });
    a.loop(1450, ".flame", [{ transform: "scaleY(1)" }, { transform: "scaleY(1.18) skewX(-4deg)" }, { transform: "scaleY(.95)" }], { dur: 500, dir: "alternate" });
    a.loop(2600, ".bk", [{ transform: "translateX(-2px)" }, { transform: "translateX(2px) translateY(-1px)" }], { dur: 180, dir: "alternate" });
    a.at(3900, ".st3 .dot", [{ background: "#fff" }, { background: "#E7F4EC" }], { dur: 400 });
  },
};

// c10 · Live Rider Tracking ──────────────────────────────────
S.c10 = {
  build(a) {
    const Z = 1.25, ox = -110, oy = -40;
    a.html(`
    <div class="k-app" style="padding:0">
      <div class="abs" style="left:0;right:0;top:0;height:420px;overflow:hidden">
        <div class="abs" style="left:${ox}px;top:${oy}px;width:${400 * Z}px;height:${400 * Z}px">
          ${mapSvg("0 0 400 400", `
            <path class="k-route ghost" d="${ROUTE_MAIN}"/>
            <path class="k-route rt draw" pathLength="1" d="${ROUTE_MAIN}"/>
            <g style="transform:translate(200px,70px)"><circle r="14" fill="#1E1910"/><use href="#f-burger" x="-10" y="-10" width="20" height="20"/></g>
            <g style="transform:translate(330px,320px)"><use href="#house" x="-16" y="-30" width="32" height="32"/></g>
            <g class="bk" style="transform:translate(200px,70px)"><use href="#biketop" x="-15" y="-15" width="30" height="30"/></g>`)}
        </div>
      </div>
      <div class="k-top abs" style="left:14px;right:14px;top:38px"><div class="k-iconbtn">${ic("back")}</div><div class="k-card row" style="padding:6px 12px;font-weight:750">Order #1042</div></div>
      <div class="k-sheet" style="padding-bottom:22px">
        <div class="row" style="justify-content:space-between;align-items:flex-end">
          <div><div class="muted" style="font-weight:700;font-size:11px;letter-spacing:.06em">ARRIVING IN</div><div class="disp" style="font-size:40px"><span class="eta">12</span> <span style="font-size:20px">min</span></div></div>
          <div class="k-tag" style="background:#E7F4EC;color:#2E8B57;height:24px">On the way</div>
        </div>
        <div class="row" style="margin-top:12px;gap:10px;padding:10px;border-radius:14px;background:var(--soft)">${av(4)}<div><b>Bilal</b><div class="muted" style="font-size:11.5px">Honda 125 · LEC 4417</div></div><span class="sp"></span><span class="k-iconbtn">${ic("phone")}</span></div>
      </div>
    </div>`);
    a.draw(200, ".rt", { dur: 900 });
    a.follow(900, ".bk", "path.rt", { dur: 4200, rotate: false });
    a.count(900, ".eta", 12, 1, { dur: 4200 });
    a.text(5200, ".k-tag", "Arriving now");
    a.at(5200, ".k-tag", [{ transform: "scale(.8)" }, { transform: "scale(1)" }], { dur: 300, ease: SNAP });
  },
};

// c11 · Push Notifications ───────────────────────────────────
S.c11 = {
  build(a) {
    a.tone(0, "light");
    a.html(`
    <div class="abs" style="inset:0;background:linear-gradient(160deg,#3C2A5A,#C25A3A 60%,#F2B12B)">
      <div class="abs center" style="left:0;right:0;top:70px;color:#fff;text-align:center">
        <div style="font-weight:600;font-size:14px;opacity:.9">Friday, 18 December</div>
        <div class="disp" style="font-size:78px;font-weight:600;letter-spacing:-.03em">8:42</div>
      </div>
      <div class="n1 k-notif" style="top:230px;opacity:0"><div class="ico">${a.esc(a.restaurant).slice(0, 1)}</div><div><div class="t">${a.esc(a.restaurant)} <small>now</small></div><p><b>Your order is on the way.</b> Bilal will reach you in about 12 minutes.</p></div></div>
      <div class="n2 k-notif" style="top:316px;opacity:0"><div class="ico" style="background:#F2B12B;color:#1E1910">%</div><div><div class="t">${a.esc(a.restaurant)} <small>now</small></div><p><b>Friday Family Deal: Rs. 2,499</b><br>2 Zingers, half karahi and 4 drinks. Tonight only.</p></div></div>
      <div class="abs" style="left:50%;bottom:14px;width:110px;height:5px;margin-left:-55px;border-radius:3px;background:rgba(255,255,255,.7)"></div>
      <div class="dark abs" style="inset:0;background:#000"></div>
    </div>`);
    a.at(400, ".dark", [{ opacity: 1 }, { opacity: 0 }], { dur: 500 });
    a.at(900, ".n1", [{ opacity: 0, transform: "translateY(-30px) scale(.94)" }, { opacity: 1, transform: "none" }], { dur: 500, ease: SNAP });
    a.at(2700, ".n2", [{ opacity: 0, transform: "translateY(-30px) scale(.94)" }, { opacity: 1, transform: "none" }], { dur: 500, ease: SNAP });
    a.at(2700, ".n1", [{ transform: "none" }, { transform: "scale(.98)" }], { dur: 300 });
  },
};

// c12 · Deals and Promo Codes ────────────────────────────────
S.c12 = {
  build(a) {
    a.html(`
    <div class="k-app">
      <div class="k-top"><div class="k-iconbtn">${ic("back")}</div><div class="ttl">Deals</div></div>
      <div class="deals row" style="gap:10px;margin-right:-16px">
        <div class="k-card" style="flex:none;width:176px;padding:12px;background:var(--ink);color:#FFF6E2;position:relative;overflow:hidden"><b style="color:var(--turmeric);font-size:11px;letter-spacing:.06em">FRIDAY ONLY</b><div class="disp" style="font-size:19px;margin-top:4px">Family Deal<br>Rs. 2,499</div>${food("burger", "abs", "right:-12px;bottom:-14px;width:70px;height:70px")}</div>
        <div class="k-card" style="flex:none;width:150px;padding:12px;background:var(--turmeric)"><b style="font-size:11px;letter-spacing:.06em">STUDENTS</b><div class="disp" style="font-size:19px;margin-top:4px">15% off<br>with ID</div></div>
      </div>
      <div class="k-input code" style="margin-top:4px">${ic("tag")}<span class="cv" style="letter-spacing:1px"></span><span class="caret"></span><span class="sp"></span><span class="k-btn sm apply">Apply</span></div>
      <div class="k-card" style="padding:12px 14px;position:relative">
        <div class="row" style="justify-content:space-between;padding:4px 0"><span>Subtotal</span><span>Rs. 1,934</span></div>
        <div class="row disc" style="justify-content:space-between;padding:4px 0;color:var(--green);font-weight:700;opacity:0"><span>LAHORE20 (20% off)</span><span>− Rs. 387</span></div>
        <div class="row" style="justify-content:space-between;border-top:2px dashed var(--line);margin-top:6px;padding-top:10px"><b>Total</b><span><s class="old muted" style="opacity:0;margin-right:6px">Rs. 1,934</s><b class="disp tot" style="font-size:24px">Rs. 1,934</b></span></div>
        <div class="stamp abs center" style="right:14px;top:-6px;width:86px;height:86px;border-radius:50%;border:4px solid var(--chili);color:var(--chili);font:800 18px/1 var(--f-display);text-align:center;transform:rotate(-14deg);opacity:0;background:rgba(255,248,236,.85)">20%<br>OFF</div>
      </div>
      <div class="ok row" style="gap:6px;color:var(--green);font-weight:800;opacity:0">${ic("check")} Code applied. You save Rs. 387</div>
    </div>`);
    a.at(200, ".deals", [{ transform: "translateX(0)" }, { transform: "translateX(-60px)" }, { transform: "translateX(0)" }], { dur: 1400, ease: INOUT });
    let t = a.type(1200, ".cv", "LAHORE20", { cps: 11 });
    a.press(t + 300, ".apply");
    a.at(t + 500, ".stamp", [{ opacity: 0, transform: "rotate(-14deg) scale(2.4)" }, { opacity: 1, transform: "rotate(-14deg) scale(1)" }], { dur: 380, ease: "cubic-bezier(.5,0,.7,.4)" });
    a.at(t + 880, ".stamp", [{ transform: "rotate(-14deg) scale(1)" }, { transform: "rotate(-14deg) scale(1.06)" }, { transform: "rotate(-14deg) scale(1)" }], { dur: 250 });
    a.show(t + 900, ".disc");
    a.show(t + 1000, ".old");
    a.count(t + 1000, ".tot", 1934, 1547, { dur: 900, fmt: (n) => rs(n) });
    a.show(t + 1800, ".ok");
    a.at(t + 500, ".code", [{ boxShadow: "inset 0 0 0 1.5px #EADFC8" }, { boxShadow: "inset 0 0 0 2px #2E8B57" }], { dur: 300 });
  },
};

// c13 · Order History and Reorder ────────────────────────────
S.c13 = {
  build(a) {
    const past = [
      ["12 Dec", "Zinger Burger ×2, Masala Fries", "Rs. 1,590", ["burger", "burger", "fries"]],
      ["5 Dec", "Chicken Karahi, Naan ×4", "Rs. 1,690", ["karahi"]],
      ["28 Nov", "Chicken Biryani ×3", "Rs. 1,440", ["biryani"]],
    ];
    a.html(`
    <div class="k-app">
      <div class="k-top"><div class="k-iconbtn">${ic("back")}</div><div class="ttl">Your orders</div><span class="sp"></span><div class="k-iconbtn cart" style="position:relative">${ic("cart")}<span class="k-badge bd abs" style="right:-4px;top:-4px;transform:scale(0)">3</span></div></div>
      ${past.map(([d, it, p, fs], i) => `<div class="k-card po po${i}" style="padding:12px">
        <div class="row" style="justify-content:space-between"><b class="muted" style="font-size:12px">${d} · Delivered</b><b>${p}</b></div>
        <div class="row" style="margin:8px 0 10px;gap:4px">${fs.map((f, j) => `<span class="fly f${j} center" style="width:40px;height:40px;border-radius:10px;background:var(--soft)">${food(f, "", "width:32px;height:32px")}</span>`).join("")}<span style="margin-left:6px;font-weight:650;font-size:12.5px">${it}</span></div>
        <div class="k-btn ${i === 0 ? "dark" : "ghost"} sm re" style="width:100%">${ic("arrow")} Reorder</div>
      </div>`).join("")}
      <div class="toast abs k-card row" style="left:16px;right:16px;bottom:18px;padding:12px;gap:8px;background:var(--ink);color:#fff;opacity:0">${ic("check")}<b>3 items added to your cart</b></div>
    </div>`);
    a.show(200, ".po", { stagger: 120, n: 3 });
    a.press(1500, ".po0 .re");
    [0, 1, 2].forEach((j) => {
      a.at(1700 + j * 130, `.po0 .f${j}`, [{ transform: "none", opacity: 1 }, { transform: `translate(${200 - j * 44}px,-110px) scale(.5)`, opacity: 1, offset: .8 }, { transform: `translate(${206 - j * 44}px,-118px) scale(.2)`, opacity: 0 }], { dur: 700, ease: "cubic-bezier(.5,0,.3,1)" });
      a.at(2300 + j * 130, `.po0 .f${j}`, [{ opacity: 0 }, { opacity: 1, transform: "none" }], { dur: 300, delay: 600 });
    });
    a.pop(2350, ".bd");
    a.at(2400, ".cart", [{ transform: "scale(1)" }, { transform: "scale(1.2)" }, { transform: "scale(1)" }], { dur: 350, ease: SNAP });
    a.show(2700, ".toast", { from: "translateY(20px)" });
  },
};

// c14 · Cancel Order ─────────────────────────────────────────
S.c14 = {
  build(a) {
    a.html(`
    <div class="k-app">
      <div class="k-top"><div class="k-iconbtn">${ic("back")}</div><div class="ttl">Order #1042</div></div>
      <div class="k-card center" style="padding:20px;gap:6px;text-align:center">
        <div class="center" style="width:64px;height:64px;border-radius:50%;background:#E7F4EC;color:var(--green)"><svg viewBox="0 0 24 24" width="34" height="34"><use href="#i-check"/></svg></div>
        <div class="disp" style="font-size:22px;margin-top:6px">Order placed</div>
        <div class="muted">Zinger Burger ×2, Masala Fries</div>
      </div>
      <div class="k-card center" style="padding:20px;gap:12px;margin-top:6px">
        <div class="muted msg" style="font-weight:650;text-align:center">Changed your mind? You can cancel for</div>
        <div class="rw" style="position:relative;width:124px;height:124px">
          <svg viewBox="0 0 150 150" width="124" height="124" style="position:absolute;inset:0"><circle cx="75" cy="75" r="66" fill="none" stroke="#EADFC8" stroke-width="10"/><circle class="arc" cx="75" cy="75" r="66" fill="none" stroke="#C2321C" stroke-width="10" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="0" transform="rotate(-90 75 75)"/></svg>
          <div class="abs center" style="inset:0"><div class="disp tm" style="font-size:36px">2:00</div></div>
        </div>
        <div class="k-btn cbtn" style="width:100%;background:#fff;color:var(--chili);box-shadow:inset 0 0 0 2px var(--chili)">${ic("x")} <span class="cl">Cancel order</span></div>
      </div>
      <div class="lockmsg row" style="gap:8px;padding:10px 12px;border-radius:12px;background:var(--soft);font-weight:650;opacity:0">${ic("lock")} The kitchen has started cooking.</div>
    </div>`);
    a.at(400, ".arc", [{ strokeDashoffset: 0 }, { strokeDashoffset: 1 }], { dur: 3600, ease: "linear" });
    a.count(400, ".tm", 120, 0, { dur: 3600, fmt: (n) => { const s = Math.ceil(n); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; } });
    a.loop(400, ".cbtn", [{ transform: "scale(1)" }, { transform: "scale(1.02)" }], { dur: 600, dir: "alternate" });
    a.call(4000, () => { const b = a.$(".cbtn"); b.getAnimations().forEach((x) => x.cancel()); b.style.background = "#E8E1D3"; b.style.color = "#8A7F6B"; b.style.boxShadow = "none"; b.innerHTML = `${ic("lock")} <span>Can't cancel now</span>`; });
    a.at(4000, ".cbtn", [{ transform: "translateX(0)" }, { transform: "translateX(-5px)" }, { transform: "translateX(5px)" }, { transform: "none" }], { dur: 300 });
    a.text(4000, ".msg", "Cancel time is over");
    a.show(4200, ".lockmsg");
  },
};

// c15 · Ratings and Reviews ──────────────────────────────────
S.c15 = {
  build(a) {
    a.html(`
    <div class="k-app">
      <div class="disp" style="font-size:24px;margin-top:8px">How was your order?</div>
      <div class="k-card row" style="padding:12px;gap:12px"><span class="center" style="width:62px;height:62px;border-radius:14px;background:var(--soft)">${food("burger", "", "width:52px;height:52px")}</span><div><b style="font-size:14px">The food</b><div class="muted" style="font-size:12px;margin-bottom:4px">Zinger Burger ×2</div><span class="sf">${stars()}</span></div></div>
      <div class="k-card row" style="padding:12px;gap:12px">${av(4, "", "")}<div><b style="font-size:14px">Your rider, Bilal</b><div class="muted" style="font-size:12px;margin-bottom:4px">Delivered in 26 min</div><span class="sr">${stars()}</span></div></div>
      <div class="k-card" style="padding:12px;min-height:86px"><div class="muted" style="font-size:11px;font-weight:700;letter-spacing:.06em">YOUR REVIEW</div><div class="rv" style="font-weight:600;margin-top:6px;font-size:14px"></div></div>
      <div class="k-btn dark sub" style="margin-top:auto">Submit review</div>
      <div class="ty abs center" style="left:16px;right:16px;bottom:16px;height:44px;border-radius:22px;background:var(--green);color:#fff;font-weight:800;opacity:0">Thank you for the feedback!</div>
    </div>`);
    a.$$(".k-card .av").forEach((el) => (el.style.cssText = "width:62px;height:62px"));
    for (let i = 0; i < 5; i++) {
      a.cls(400 + i * 180, `.sf .s${i}`, "on");
      a.at(400 + i * 180, `.sf .s${i}`, [{ transform: "scale(.4)" }, { transform: "scale(1.3)" }, { transform: "scale(1)" }], { dur: 350, ease: SNAP });
    }
    for (let i = 0; i < 5; i++) {
      a.cls(1700 + i * 180, `.sr .s${i}`, "on");
      a.at(1700 + i * 180, `.sr .s${i}`, [{ transform: "scale(.4)" }, { transform: "scale(1.3)" }, { transform: "scale(1)" }], { dur: 350, ease: SNAP });
    }
    const t = a.type(2800, ".rv", "Hot and crispy. Bilal was very polite.", { cps: 22 });
    a.press(t + 300, ".sub");
    a.show(t + 450, ".ty", { from: "scale(.9)" });
  },
};

// c16 · Contact Options ──────────────────────────────────────
S.c16 = {
  build(a) {
    const opts = [["phone", "Call the restaurant", "#33495A"], ["wa", "WhatsApp the restaurant", "#2E8B57"], ["phone", "Call your rider", "#33495A"], ["wa", "WhatsApp your rider", "#2E8B57"]];
    a.html(`
    <div class="k-app">
      <div class="k-top"><div class="k-iconbtn">${ic("back")}</div><div class="ttl">Order #1042</div></div>
      <div class="k-card" style="padding:14px"><b>On the way</b><div class="muted">Bilal · about 9 min away</div></div>
      <div class="k-btn ghost help">${ic("chat")} Need help?</div>
      <div class="dim abs" style="inset:0;background:rgba(30,25,16,.4);opacity:0"></div>
      <div class="k-sheet sh" style="transform:translateY(100%)">
        <b style="font-size:16px">Contact</b>
        <div class="col" style="gap:8px;margin-top:10px">${opts.map(([i, n, c], k) => `<div class="row o o${k}" style="gap:12px;padding:10px;border-radius:14px;background:var(--soft)"><span class="center" style="width:36px;height:36px;border-radius:50%;background:${c};color:#fff">${ic(i)}</span><b>${n}</b></div>`).join("")}</div>
      </div>
      <div class="call abs center" style="inset:0;background:linear-gradient(180deg,#1F3B38,#0D2221);color:#fff;opacity:0;pointer-events:none">
        <div class="center" style="gap:10px;margin-top:-60px">
          <div style="position:relative">${av(4, "rav")}<span class="ringw abs" style="inset:-10px;border-radius:50%;border:3px solid rgba(255,255,255,.4)"></span></div>
          <div class="disp" style="font-size:26px">Bilal (Rider)</div><div class="ct" style="opacity:.8">Calling…</div>
        </div>
        <div class="abs center" style="bottom:60px;left:50%;margin-left:-30px;width:60px;height:60px;border-radius:50%;background:#E0483B">${ic("phone")}</div>
      </div>
      <div class="chat abs" style="inset:0;background:#EFE6D2;opacity:0;pointer-events:none;padding:38px 14px 14px;display:flex;flex-direction:column;gap:10px">
        <div class="row" style="gap:10px;padding-bottom:10px;border-bottom:1px solid var(--line)">${ic("back")}<div class="center" style="width:34px;height:34px;border-radius:50%;background:var(--turmeric)">${food("burger", "", "width:26px;height:26px")}</div><div><b>${a.esc(a.restaurant)}</b><div class="muted" style="font-size:11px">WhatsApp</div></div></div>
        <div class="k-bubble me b1" style="opacity:0">Hi, can you add extra ketchup to order 1042?</div>
        <div class="k-bubble them b2" style="opacity:0">Assalam o Alaikum! Yes, done. Anything else?</div>
      </div>
    </div>`);
    a.$(".rav").style.cssText = "width:96px;height:96px";
    a.press(500, ".help");
    a.at(700, ".dim", [{ opacity: 0 }, { opacity: 1 }], { dur: 300 });
    a.at(700, ".sh", [{ transform: "translateY(100%)" }, { transform: "none" }], { dur: 420, ease: EASE });
    a.press(1500, ".o2");
    a.at(1700, ".call", [{ opacity: 0 }, { opacity: 1 }], { dur: 300 });
    a.loop(1700, ".ringw", [{ transform: "scale(.9)", opacity: 1 }, { transform: "scale(1.4)", opacity: 0 }], { dur: 1000 });
    a.text(2600, ".ct", "00:01"); a.text(3000, ".ct", "00:02");
    a.at(3300, ".call", [{ opacity: 1 }, { opacity: 0 }], { dur: 250 });
    a.press(3800, ".o1");
    a.at(4000, ".chat", [{ opacity: 0, transform: "translateX(30px)" }, { opacity: 1, transform: "none" }], { dur: 350 });
    a.show(4300, ".b1");
    a.show(5000, ".b2");
  },
};

// c17 · Account Deletion ─────────────────────────────────────
S.c17 = {
  build(a) {
    const rows = [["user", "Profile"], ["pin", "Saved addresses"], ["bell", "Notifications"], ["globe", "Language"]];
    a.html(`
    <div class="k-app">
      <div class="k-top"><div class="k-iconbtn">${ic("back")}</div><div class="ttl">Settings</div></div>
      <div class="prof k-card row" style="padding:12px;gap:12px">${av(2)}<div><b style="font-size:15px">Ayesha Khan</b><div class="muted">0300 1234567 · 23 orders</div></div></div>
      <div class="k-card" style="padding:4px 12px">${rows.map(([i, n]) => `<div class="row" style="gap:10px;padding:11px 0;border-bottom:1px solid var(--line)">${ic(i)}<b style="font-weight:650">${n}</b></div>`).join("")}
        <div class="row del" style="gap:10px;padding:11px 0;color:var(--chili)">${ic("trash")}<b>Delete my account</b></div></div>
      <div class="dim abs" style="inset:0;background:rgba(30,25,16,.45);opacity:0"></div>
      <div class="dlg abs k-card" style="left:22px;right:22px;top:170px;padding:18px;opacity:0;transform:scale(.9)">
        <div class="disp" style="font-size:20px">Delete your account?</div>
        <p class="muted" style="margin:8px 0 14px">Your profile, addresses and order history will be removed.</p>
        <div class="row" style="gap:8px"><span class="k-btn ghost sm" style="flex:1">Cancel</span><span class="k-btn sm yes" style="flex:1">Delete</span></div>
      </div>
      <div class="dust abs" style="left:16px;top:84px;width:248px;height:66px;pointer-events:none">${Array.from({ length: 18 }, (_, i) => `<i class="p p${i}" style="position:absolute;left:${(i * 37) % 240}px;top:${(i * 23) % 60}px;width:${4 + (i % 3) * 2}px;height:${4 + (i % 3) * 2}px;border-radius:2px;background:${i % 2 ? "#C2321C" : "#B9AE98"};opacity:0"></i>`).join("")}</div>
      <div class="gone abs center" style="left:16px;right:16px;top:240px;gap:8px;opacity:0"><div class="center" style="width:70px;height:70px;border-radius:50%;background:var(--ink);color:#fff"><svg viewBox="0 0 24 24" width="36" height="36"><use href="#i-check"/></svg></div><div class="disp" style="font-size:22px">Account deleted</div><div class="muted">Sorry to see you go.</div></div>
    </div>`);
    a.press(700, ".del");
    a.at(900, ".dim", [{ opacity: 0 }, { opacity: 1 }], { dur: 250 });
    a.at(900, ".dlg", [{ opacity: 0, transform: "scale(.9)" }, { opacity: 1, transform: "scale(1)" }], { dur: 300, ease: SNAP });
    a.press(2000, ".yes");
    a.at(2200, ".dlg, .dim", [{ opacity: 1 }, { opacity: 0 }], { dur: 200 });
    a.at(2400, ".prof", [{ opacity: 1, filter: "blur(0)", transform: "none" }, { opacity: 0, filter: "blur(6px)", transform: "scale(1.06) translateX(14px)" }], { dur: 900 });
    for (let i = 0; i < 18; i++) a.at(2400 + (i % 6) * 60, `.p${i}`, [{ opacity: 1, transform: "none" }, { opacity: 0, transform: `translate(${30 + (i * 13) % 50}px, ${-20 - (i * 7) % 40}px) rotate(${i * 40}deg)` }], { dur: 900 });
    a.at(2600, ".k-card:not(.prof):not(.dlg)", [{ opacity: 1 }, { opacity: 0, transform: "translateY(10px)" }], { dur: 500 });
    a.show(3300, ".gone", { from: "scale(.9)" });
  },
};

// c18 · Pickup and Dine-in (interactive switch) ──────────────
S.c18 = {
  try: "tap Delivery, Pickup or Dine-in",
  build(a) {
    a.hint("tap Delivery, Pickup or Dine-in");
    const modes = [
      ["Delivery", "To your door in about 35 min", "Delivery fee Rs. 150"],
      ["Pickup", "Ready at the counter in 15 min", "No delivery fee"],
      ["Dine-in", "Table for 2, tonight at 8:30 PM", "We'll keep it warm"],
    ];
    const table = `<svg viewBox="0 0 160 120" width="200" height="150"><ellipse cx="80" cy="96" rx="70" ry="14" fill="rgba(0,0,0,.08)"/><rect x="20" y="40" width="120" height="14" rx="4" fill="#A85A1E"/><rect x="34" y="54" width="8" height="44" fill="#7A3E12"/><rect x="118" y="54" width="8" height="44" fill="#7A3E12"/><ellipse cx="56" cy="38" rx="20" ry="6" fill="#fff" stroke="#2A1E14" stroke-width="2"/><ellipse cx="104" cy="38" rx="20" ry="6" fill="#fff" stroke="#2A1E14" stroke-width="2"/><use href="#f-karahi" x="38" y="6" width="36" height="36"/><use href="#f-biryani" x="86" y="8" width="36" height="34"/><path d="M8 20v40M152 20v40" stroke="#2A1E14" stroke-width="4"/><path d="M0 60h24M136 60h24" stroke="#2A1E14" stroke-width="4"/></svg>`;
    a.html(`
    <div class="k-app">
      ${appHead(a, "How do you want it?")}
      <div class="sw" style="position:relative;display:grid;grid-template-columns:repeat(3,1fr);height:48px;border-radius:24px;background:#fff;box-shadow:inset 0 0 0 1.5px var(--line);padding:4px">
        <div class="thumb abs" style="left:4px;top:4px;width:calc((100% - 8px)/3);height:40px;border-radius:20px;background:var(--ink)"></div>
        ${modes.map(([m], i) => `<div class="m m${i} center" data-i="${i}" style="position:relative;font-weight:800;font-size:13px;color:${i === 0 ? "#FFF6E2" : "var(--ink)"}">${m}</div>`).join("")}
      </div>
      <div class="pic k-card" style="position:relative;height:230px;overflow:hidden;background:radial-gradient(circle at 50% 70%,#FFE9B8,#FFF8EC)">
        <div class="pv pv0 abs center" style="inset:0">${bike("", "width:210px;height:158px")}</div>
        <div class="pv pv1 abs center" style="inset:0;opacity:0"><svg viewBox="0 0 100 100" width="150" height="150"><use href="#bag"/></svg></div>
        <div class="pv pv2 abs center" style="inset:0;opacity:0">${table}</div>
      </div>
      <div class="k-card" style="padding:14px"><b class="t1" style="font-size:16px">${modes[0][1]}</b><div class="muted t2">${modes[0][2]}</div></div>
      <div class="k-btn dark" style="margin-top:auto">Continue</div>
    </div>`);
    let cur = 0;
    const set = (i, anim = true) => {
      const prev = cur; cur = i;
      a.$(".thumb").style.transform = `translateX(${i * 100}%)`;
      a.$(".thumb").style.transition = a.reduced ? "none" : "transform .35s cubic-bezier(.65,0,.35,1)";
      a.$$(".m").forEach((el, j) => (el.style.color = j === i ? "#FFF6E2" : "var(--ink)"));
      a.$$(".pv").forEach((el, j) => {
        el.style.opacity = j === i ? 1 : 0;
        if (anim && !a.reduced && (j === i || j === prev)) el.animate(j === i ? [{ opacity: 0, transform: "translateX(40px) scale(.9)" }, { opacity: 1, transform: "none" }] : [{ opacity: 1 }, { opacity: 0, transform: "translateX(-40px)" }], { duration: 380, easing: EASE });
      });
      a.$(".t1").textContent = modes[i][1];
      a.$(".t2").textContent = modes[i][2];
    };
    a.loop(0, ".pv0 .bike", [{ transform: "translateY(0)" }, { transform: "translateY(-2px)" }], { dur: 160, dir: "alternate" });
    a.press(1300, ".m1"); a.call(1300, () => set(1));
    a.press(3000, ".m2"); a.call(3000, () => set(2));
    a.end(4000);
    a.tapOn(".m", (el) => set(+el.dataset.i));
  },
};

// c19 · Scheduled Orders ─────────────────────────────────────
S.c19 = {
  build(a) {
    const times = ["7:00 PM", "7:30 PM", "8:00 PM", "8:30 PM", "9:00 PM", "9:30 PM", "10:00 PM"];
    a.html(`
    <div class="k-app" style="padding-top:0">
      <div class="sky abs" style="left:0;right:0;top:0;height:200px;background:linear-gradient(180deg,#F59E4C,#FBD38D);overflow:hidden">
        <div class="sun abs" style="left:190px;top:80px;width:54px;height:54px;border-radius:50%;background:#FFF1BF;box-shadow:0 0 40px #FFE08A"></div>
        <div class="night abs" style="inset:0;background:linear-gradient(180deg,#0B2928,#1C4A47);opacity:0">
          <div class="abs" style="left:58px;top:58px;width:40px;height:40px;border-radius:50%;box-shadow:-10px 6px 0 0 #F4E9C8"></div>
          ${[[150, 50], [210, 90], [240, 40], [110, 120], [30, 100]].map(([x, y]) => `<i class="abs" style="left:${x}px;top:${y}px;width:3px;height:3px;border-radius:50%;background:#fff"></i>`).join("")}
        </div>
        <svg class="abs" viewBox="0 0 280 60" style="left:0;bottom:0;width:280px;height:60px"><path d="M0 60V34h20V18h26v16h14V8h30v26h18V22h24v12h20V14h34v20h16V26h22v8h56v26z" fill="#1E1910" opacity=".85"/></svg>
      </div>
      <div class="abs col" style="left:0;right:0;top:184px;bottom:0;background:var(--cream);border-radius:22px 22px 0 0;padding:18px 16px 16px;gap:12px">
        <div class="disp" style="font-size:22px">When should it arrive?</div>
        <div class="row" style="gap:8px"><span class="k-chip now" style="flex:1;justify-content:center;height:36px">As soon as possible</span><span class="k-chip later" style="flex:1;justify-content:center;height:36px">Later today</span></div>
        <div class="wheel k-card" style="position:relative;height:150px;overflow:hidden">
          <div class="abs" style="left:10px;right:10px;top:55px;height:40px;border-radius:10px;background:var(--soft)"></div>
          <div class="list abs" style="left:0;right:0;top:55px">${times.map((t) => `<div class="center" style="height:40px;font:750 20px var(--f-display)">${t}</div>`).join("")}</div>
          <div class="abs" style="inset:0;background:linear-gradient(180deg,#fff,rgba(255,255,255,0) 35%,rgba(255,255,255,0) 65%,#fff);pointer-events:none"></div>
        </div>
        <div class="lock row" style="gap:10px;padding:12px;border-radius:14px;background:var(--ink);color:#FFF6E2;opacity:0"><span class="center" style="width:30px;height:30px;border-radius:50%;background:var(--turmeric);color:var(--ink)">${ic("lock")}</span><b>Locked in for 9:00 PM tonight</b></div>
      </div>
    </div>`);
    a.press(600, ".later");
    a.cls(600, ".later", "on");
    a.at(900, ".list", [{ transform: "translateY(0)" }, { transform: "translateY(-220px)" }, { transform: "translateY(-160px)" }], { dur: 1800, ease: "cubic-bezier(.2,.7,.3,1)" });
    a.at(900, ".sun", [{ transform: "translateY(0)" }, { transform: "translateY(110px)" }], { dur: 1600, ease: INOUT });
    a.at(1500, ".night", [{ opacity: 0 }, { opacity: 1 }], { dur: 1200 });
    a.pop(3000, ".lock");
  },
};

// c20 · Loyalty Points ───────────────────────────────────────
S.c20 = {
  build(a) {
    a.html(`
    <div class="k-app">
      ${appHead(a, "Your points")}
      <div class="rcpt k-card" style="padding:10px 12px;font-family:var(--f-mono);font-size:11px;position:relative;z-index:2"><div class="row" style="justify-content:space-between"><b>Order #1042</b><b>Rs. 1,934</b></div><div class="muted">You earned 120 points</div></div>
      <div class="coins abs" style="left:0;right:0;top:150px;height:10px;z-index:3">${Array.from({ length: 7 }, (_, i) => `<svg class="cn cn${i} abs" viewBox="0 0 40 40" style="left:${70 + (i * 23) % 130}px;top:0;width:26px;height:26px;opacity:0"><use href="#coin"/></svg>`).join("")}</div>
      <div class="k-card center" style="padding:16px;gap:10px;margin-top:22px">
        <div style="position:relative;width:190px;height:190px">
          <svg viewBox="0 0 190 190" width="190" height="190"><circle cx="95" cy="95" r="80" fill="none" stroke="#F4ECDC" stroke-width="18"/><circle class="arc" cx="95" cy="95" r="80" fill="none" stroke="#F2B12B" stroke-width="18" stroke-linecap="round" pathLength="100" stroke-dasharray="100" stroke-dashoffset="24" transform="rotate(-90 95 95)"/></svg>
          <div class="abs center" style="inset:0"><div class="center"><div class="disp pts" style="font-size:44px">380</div><div class="muted" style="font-weight:700">of 500 points</div></div></div>
        </div>
        <div class="unl row" style="gap:10px;padding:10px 14px;border-radius:14px;background:var(--ink);color:#FFF6E2;opacity:0;position:relative">${food("fries", "fr", "width:44px;height:44px")}<div><b style="color:var(--turmeric)">Unlocked!</b><div>Free Masala Fries</div></div></div>
      </div>
    </div>`);
    for (let i = 0; i < 7; i++) a.at(400 + i * 170, `.cn${i}`, [{ opacity: 0, transform: "translateY(-20px) rotate(0)" }, { opacity: 1, transform: "translateY(60px) rotate(180deg)", offset: .6 }, { opacity: 0, transform: "translateY(120px) rotate(300deg)" }], { dur: 800, ease: "cubic-bezier(.5,0,.8,.5)" });
    a.at(800, ".arc", [{ strokeDashoffset: 24 }, { strokeDashoffset: 0 }], { dur: 1400, ease: INOUT });
    a.count(800, ".pts", 380, 500, { dur: 1400 });
    a.at(2300, ".arc", [{ stroke: "#F2B12B" }, { stroke: "#2E8B57" }], { dur: 300 });
    a.pop(2400, ".unl");
    a.at(2600, ".fr", [{ transform: "rotate(0)" }, { transform: "rotate(-12deg) scale(1.2)" }, { transform: "none" }], { dur: 500, ease: SNAP });
  },
};

// c21 · Referral Rewards ─────────────────────────────────────
S.c21 = {
  build(a) {
    const mini = (cls, who, body) => `<div class="mini-phone ${cls}" style="width:104px;height:200px;border-radius:20px;padding:5px"><div class="in" style="padding:22px 8px 8px;display:flex;flex-direction:column;gap:6px;align-items:center;text-align:center;font-size:10px">${av(who, "")}${body}</div></div>`;
    a.html(`
    <div class="k-app">
      ${appHead(a, "Invite a friend")}
      <div class="muted" style="margin-top:-4px">You both get Rs. 200 off your next order.</div>
      <div class="stage2 k-card" style="position:relative;height:250px;background:linear-gradient(180deg,#FFE9B8,#FFF8EC);overflow:hidden">
        ${mini("pa", 3, `<b style="font-size:11px">Ali (you)</b><span class="k-btn sm shr" style="height:24px;font-size:10px;padding:0 10px">Share invite</span><span class="cpa k-tag" style="background:#C2321C;color:#fff;opacity:0">Rs. 200 OFF</span>`).replace('class="mini-phone pa"', 'class="mini-phone pa" style="left:14px;top:22px;width:104px;height:200px;border-radius:20px;padding:5px"')}
        ${mini("pb", 2, `<b style="font-size:11px">Sara</b><span class="msg" style="opacity:0;font-weight:700">Ali invited you!</span><span class="cpb k-tag" style="background:#C2321C;color:#fff;opacity:0">Rs. 200 OFF</span>`).replace('class="mini-phone pb"', 'class="mini-phone pb" style="right:14px;top:22px;width:104px;height:200px;border-radius:20px;padding:5px"')}
        <svg class="abs" viewBox="0 0 248 250" style="inset:0;width:100%;height:100%;pointer-events:none"><path class="arcp draw" pathLength="1" d="M80 110 Q124 20 168 110" fill="none" stroke="#C2321C" stroke-width="3" stroke-dasharray="1" /></svg>
        <div class="env abs center" style="left:66px;top:96px;width:32px;height:24px;border-radius:4px;background:#fff;box-shadow:0 0 0 2px #C2321C;opacity:0">${ic("send")}</div>
      </div>
      <div class="k-card row" style="padding:12px;gap:10px"><div class="mono" style="flex:1;font-weight:700;font-size:15px;letter-spacing:1px">ALI-4427</div><span class="k-btn sm dark">Copy code</span></div>
      <div class="both row" style="gap:8px;color:var(--green);font-weight:800;opacity:0">${ic("gift")} Sara joined. You both got Rs. 200 off.</div>
    </div>`);
    a.$$(".mini-phone .av").forEach((el) => (el.style.cssText = "width:38px;height:38px"));
    a.press(500, ".shr");
    a.draw(800, ".arcp", { dur: 700 });
    a.at(800, ".env", [{ opacity: 1, transform: "translate(0,0) rotate(0)" }, { opacity: 1, transform: "translate(44px,-70px) rotate(10deg)", offset: .5 }, { opacity: 1, transform: "translate(90px,0) rotate(0)" }], { dur: 900, ease: INOUT });
    a.at(1700, ".env", [{ opacity: 1 }, { opacity: 0, transform: "translate(90px,0) scale(.4)" }], { dur: 200 });
    a.show(1800, ".msg");
    a.pop(2400, ".cpb");
    a.pop(2700, ".cpa");
    a.show(3100, ".both");
  },
};

// c22 · In-App Wallet ────────────────────────────────────────
S.c22 = {
  build(a) {
    const tx = [["+ Rs. 150", "Cashback · Order #1042", "#2E8B57"], ["+ Rs. 320", "Refund · Late delivery", "#2E8B57"], ["− Rs. 90", "Paid · Doodh Patti Chai", "#C2321C"]];
    a.html(`
    <div class="k-app">
      ${appHead(a, "Wallet")}
      <div class="card k-card" style="padding:18px;background:linear-gradient(135deg,#1E1910,#3A2C1A);color:#FFF6E2;position:relative;overflow:hidden">
        <div class="abs" style="right:-30px;top:-30px;width:120px;height:120px;border-radius:50%;background:rgba(242,177,43,.2)"></div>
        <div style="font-size:11px;font-weight:700;letter-spacing:.08em;opacity:.7">BALANCE</div>
        <div class="disp" style="font-size:38px;margin-top:6px;color:var(--turmeric)">Rs. <span class="bal">0</span></div>
        <div style="opacity:.7;margin-top:4px">Use it on any order</div>
      </div>
      <div class="muted" style="font-weight:700;font-size:11px;letter-spacing:.06em;margin-top:6px">HISTORY</div>
      ${tx.map(([v, d, c], i) => `<div class="k-card row tx tx${i}" style="padding:12px;gap:10px;opacity:0"><span class="center" style="width:34px;height:34px;border-radius:50%;background:${c}1f;color:${c}">${ic(i < 2 ? "plus" : "minus")}</span><div style="flex:1;font-weight:650">${d}</div><b style="color:${c}">${v}</b></div>`).join("")}
    </div>`);
    a.at(500, ".tx0", [{ opacity: 0, transform: "translateX(120px)" }, { opacity: 1, transform: "none" }], { dur: 450, ease: SNAP });
    a.count(800, ".bal", 0, 150, { dur: 600 });
    a.at(1700, ".tx1", [{ opacity: 0, transform: "translateX(120px)" }, { opacity: 1, transform: "none" }], { dur: 450, ease: SNAP });
    a.count(2000, ".bal", 150, 470, { dur: 700 });
    a.at(2000, ".card", [{ transform: "scale(1)" }, { transform: "scale(1.03)" }, { transform: "scale(1)" }], { dur: 400 });
    a.at(3100, ".tx2", [{ opacity: 0, transform: "translateX(120px)" }, { opacity: 1, transform: "none" }], { dur: 450, ease: SNAP });
    a.count(3400, ".bal", 470, 380, { dur: 500 });
  },
};

// c23 · Favourites ───────────────────────────────────────────
S.c23 = {
  build(a) {
    const ds = ["zinger", "karahi", "biryani", "fries"];
    a.html(`
    <div class="k-app">
      ${appHead(a, "Menu")}
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">${ds.map((k, i) => `<div class="k-card g g${i}" style="padding:10px;position:relative"><div class="center" style="height:86px;border-radius:10px;background:var(--soft)">${food(DISH[k][2], "fd", "width:72px;height:72px")}</div><b style="display:block;margin-top:6px;font-size:13px">${DISH[k][0]}</b><span class="muted">${rs(DISH[k][1])}</span><span class="ht abs center" style="right:14px;top:14px;width:30px;height:30px;border-radius:50%;background:#fff;color:var(--muted)">${ic("heart")}</span></div>`).join("")}</div>
      <div class="shelf k-card" style="margin-top:auto;padding:12px;background:var(--ink);color:#FFF6E2">
        <div class="row" style="justify-content:space-between"><b>Your favourites</b><span class="cnt" style="color:var(--turmeric);font-weight:800">0</span></div>
        <div class="row slots" style="gap:8px;margin-top:10px;height:56px">${[0, 1].map((i) => `<span class="sl sl${i} center" style="width:56px;height:56px;border-radius:12px;background:rgba(255,255,255,.08);border:1.5px dashed rgba(255,255,255,.25)"></span>`).join("")}</div>
      </div>
    </div>`);
    const fav = (i, slot, t) => {
      a.press(t, `.g${i} .ht`);
      a.htmlAt(t, `.g${i} .ht`, ic("heartf"));
      a.at(t, `.g${i} .ht`, [{ color: "#7A6E5A", transform: "scale(1)" }, { color: "#C2321C", transform: "scale(1.4)" }, { color: "#C2321C", transform: "scale(1)" }], { dur: 400, ease: SNAP });
      a.call(t + 300, () => {
        const src = a.$(`.g${i} .fd`), dst = a.$(`.sl${slot}`);
        const r1 = src.getBoundingClientRect(), r2 = dst.getBoundingClientRect(), s = r1.width / src.offsetWidth || 1;
        const clone = src.cloneNode(true);
        clone.style.cssText = `position:absolute;width:72px;height:72px;left:${(r1.left - a.host.getBoundingClientRect().left) / s}px;top:${(r1.top - a.host.getBoundingClientRect().top) / s}px;z-index:5`;
        a.host.appendChild(clone);
        const dx = (r2.left - r1.left) / s - 8, dy = (r2.top - r1.top) / s - 8;
        const done = () => { clone.remove(); dst.innerHTML = food(DISH[ds[i]][2], "", "width:44px;height:44px"); dst.style.background = "#FFF8EC"; dst.style.border = "0"; a.$(".cnt").textContent = String(slot + 1); };
        if (a.reduced) return done();
        clone.animate([{ transform: "none" }, { transform: `translate(${dx * 0.5}px,${dy * 0.5 - 60}px) scale(.8)` }, { transform: `translate(${dx}px,${dy}px) scale(.6)` }], { duration: 750, easing: INOUT, fill: "forwards" }).onfinish = done;
      });
    };
    fav(0, 0, 700);
    fav(1, 1, 2300);
    a.end(3600);
  },
};

// c24 · Rider Tips ───────────────────────────────────────────
S.c24 = {
  build(a) {
    a.html(`
    <div class="k-app">
      <div class="center" style="margin-top:14px;gap:8px">
        <div class="face" style="position:relative;width:120px;height:120px">
          <svg viewBox="0 0 120 120" width="120" height="120"><circle cx="60" cy="60" r="60" fill="#CFE6E0"/><path d="M18 120q4-34 42-36t42 36" fill="#1F6F5F"/><circle cx="60" cy="56" r="25" fill="#8D5524"/><path d="M33 52q0-28 27-28t27 28v4H33z" fill="#F4F1EA" stroke="#2A1E14" stroke-width="2"/><path d="M40 48h40" stroke="#33495A" stroke-width="8"/><circle cx="51" cy="62" r="2.6" fill="#1E1910"/><circle cx="69" cy="62" r="2.6" fill="#1E1910"/>
          <path class="m0" d="M51 73h18" stroke="#1E1910" stroke-width="3" stroke-linecap="round" fill="none"/><path class="m1" d="M49 71q11 11 22 0" stroke="#1E1910" stroke-width="3" stroke-linecap="round" fill="#fff" opacity="0"/></svg>
          <div class="bub abs" style="right:-74px;top:2px;padding:6px 10px;border-radius:12px 12px 12px 2px;background:var(--ink);color:#fff;font-weight:800;opacity:0">Shukriya!</div>
        </div>
        <div class="disp" style="font-size:22px">Add a tip for Bilal?</div>
        <div class="muted" style="text-align:center">He delivered your order in 26 minutes. 100% of the tip goes to him.</div>
      </div>
      <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-top:8px">${["Rs. 50", "Rs. 100", "Rs. 150", "Other"].map((t, i) => `<span class="k-chip tp tp${i}" style="justify-content:center;height:44px;font-size:13px">${t}</span>`).join("")}</div>
      <svg class="coin abs" viewBox="0 0 40 40" style="left:100px;top:380px;width:30px;height:30px;opacity:0"><use href="#coin"/></svg>
      <div class="k-btn dark give" style="margin-top:auto">Give tip</div>
      <div class="sent abs center" style="left:16px;right:16px;bottom:16px;height:44px;border-radius:22px;background:var(--green);color:#fff;font-weight:800;opacity:0">Rs. 100 sent to Bilal</div>
    </div>`);
    a.press(700, ".tp1"); a.cls(700, ".tp1", "on");
    a.press(1500, ".give");
    a.at(1700, ".coin", [{ opacity: 1, transform: "translate(0,0) rotate(0)" }, { opacity: 1, transform: "translate(-6px,-200px) rotate(360deg)", offset: .55 }, { opacity: 0, transform: "translate(0px,-280px) scale(.4) rotate(540deg)" }], { dur: 900, ease: INOUT });
    a.at(2600, ".m0", [{ opacity: 1 }, { opacity: 0 }], { dur: 150 });
    a.at(2600, ".m1", [{ opacity: 0 }, { opacity: 1 }], { dur: 200 });
    a.at(2600, ".face", [{ transform: "scale(1)" }, { transform: "scale(1.08) rotate(-3deg)" }, { transform: "none" }], { dur: 400, ease: SNAP });
    a.pop(2700, ".bub");
    a.show(2900, ".sent");
  },
};

// c25 · In-App Chat ──────────────────────────────────────────
S.c25 = {
  build(a) {
    a.html(`
    <div class="k-app" style="background:#F3EBDC">
      <div class="row" style="gap:10px">${ic("back")}${av(4)}<div><b style="font-size:14px">Bilal</b><div style="font-size:11px;color:var(--green);font-weight:700">Your rider · online</div></div></div>
      <div class="row" style="gap:6px"><span class="k-chip on">Rider</span><span class="k-chip">Support</span></div>
      <div class="col msgs" style="gap:8px;flex:1;justify-content:flex-end;padding-bottom:6px">
        <div class="k-bubble them m1" style="opacity:0">I'm at the gate. House 12, black gate?</div>
        <div class="k-bubble me m2" style="opacity:0">Yes! Coming down in 1 minute.</div>
        <div class="k-typing ty" style="opacity:0"><i></i><i></i><i></i></div>
        <div class="k-bubble them m3" style="opacity:0;display:none">Okay, I'll wait here.</div>
      </div>
      <div class="row" style="gap:8px"><div class="k-input" style="flex:1;height:42px;font-size:13px"><span class="in"></span><span class="caret"></span></div><span class="center snd" style="width:42px;height:42px;border-radius:50%;background:var(--chili);color:#fff">${ic("send")}</span></div>
    </div>`);
    a.show(400, ".m1", { from: "translateY(10px) scale(.96)" });
    let t = a.type(1300, ".in", "Yes! Coming down in 1 minute.", { cps: 22 });
    a.press(t + 200, ".snd");
    a.text(t + 300, ".in", "");
    a.show(t + 300, ".m2", { from: "translateY(10px) scale(.96)" });
    a.show(t + 800, ".ty");
    a.call(t + 2000, () => { a.$(".ty").style.display = "none"; a.$(".m3").style.display = ""; });
    a.show(t + 2000, ".m3", { from: "translateY(10px) scale(.96)" });
  },
};

// c26 · Urdu and English (interactive toggle) ────────────────
S.c26 = {
  try: "tap the language switch",
  build(a) {
    a.hint("tap the language switch");
    const en = { title: "Our Menu", cats: ["Burgers", "Desi"], items: [["Zinger Burger", "Rs. 650", "burger"], ["Chicken Karahi", "Rs. 1,450", "karahi"], ["Chicken Biryani", "Rs. 480", "biryani"]], add: "Add" };
    const ur = { title: "ہمارا مینو", cats: ["برگر", "دیسی"], items: [["زنگر برگر", "۶۵۰ روپے", "burger"], ["چکن کڑاہی", "۱۴۵۰ روپے", "karahi"], ["چکن بریانی", "۴۸۰ روپے", "biryani"]], add: "شامل کریں" };
    a.html(`
    <div class="k-app lang">
      <div class="k-top"><div class="center" style="width:32px;height:32px;border-radius:10px;background:var(--turmeric)">${food("burger", "", "width:26px;height:26px")}</div><span class="sp"></span>
        <div class="tg" data-nodrag style="position:relative;display:flex;height:34px;border-radius:17px;background:#fff;box-shadow:inset 0 0 0 1.5px var(--line);padding:3px;cursor:pointer;direction:ltr">
          <span class="th abs" style="left:3px;top:3px;width:52px;height:28px;border-radius:14px;background:var(--ink);transition:transform .35s cubic-bezier(.65,0,.35,1)"></span>
          <span class="center l0" style="position:relative;width:52px;font-weight:800;color:#fff">EN</span><span class="center l1 urdu" style="position:relative;width:52px;font-size:13px;line-height:1">اردو</span>
        </div>
      </div>
      <div class="body col" style="gap:10px"></div>
    </div>`);
    const render = (L, rtl) => {
      const b = a.$(".body");
      b.style.direction = rtl ? "rtl" : "ltr";
      b.innerHTML = `<div class="disp ${rtl ? "urdu" : ""}" style="font-size:${rtl ? 26 : 26}px;${rtl ? "font-family:var(--f-urdu);font-weight:700;line-height:1.9" : ""}">${L.title}</div>
        <div class="row" style="gap:6px">${L.cats.map((c, i) => `<span class="k-chip ${i ? "" : "on"} ${rtl ? "urdu" : ""}" style="${rtl ? "font-size:13px;line-height:1;height:32px;padding:0 14px" : ""}">${c}</span>`).join("")}</div>
        ${L.items.map(([n, p, f]) => `<div class="k-card k-dish"><div class="ph">${food(f)}</div><div><div class="nm ${rtl ? "urdu" : ""}" style="${rtl ? "font-size:15px;line-height:1.9" : ""}">${n}</div><div class="pr ${rtl ? "urdu" : ""}" style="${rtl ? "line-height:1.9" : ""}">${p}</div></div><span class="k-btn sm dark ${rtl ? "urdu" : ""}" style="${rtl ? "font-size:12px;line-height:1" : ""}">${L.add}</span></div>`).join("")}`;
      a.$(".th").style.transform = rtl ? "translateX(52px)" : "none";
      a.$(".l0").style.color = rtl ? "var(--ink)" : "#fff";
      a.$(".l1").style.color = rtl ? "#fff" : "var(--ink)";
    };
    let rtl = false;
    const flip = () => {
      rtl = !rtl;
      if (a.reduced) return render(rtl ? ur : en, rtl);
      const b = a.$(".body");
      b.animate([{ opacity: 1, transform: "none" }, { opacity: 0, transform: `translateX(${rtl ? -20 : 20}px)` }], { duration: 160, easing: "ease-in" }).onfinish = () => {
        render(rtl ? ur : en, rtl);
        b.animate([{ opacity: 0, transform: `translateX(${rtl ? 20 : -20}px)` }, { opacity: 1, transform: "none" }], { duration: 260, easing: EASE });
      };
    };
    render(en, false);
    a.press(1500, ".tg");
    a.call(1500, flip);
    a.end(2600);
    a.tapOn(".tg", flip);
  },
};

// c27 · Smart Upsell ─────────────────────────────────────────
S.c27 = {
  build(a) {
    a.html(`
    <div class="k-app">
      <div class="k-top"><div class="k-iconbtn">${ic("back")}</div><div class="ttl">Your meal</div></div>
      <div class="tray k-card" style="position:relative;height:200px;background:#A85A1E;box-shadow:inset 0 0 0 8px #7A3E12;border-radius:18px">
        <div class="abs" style="inset:14px;border-radius:10px;background:repeating-linear-gradient(45deg,#FFF6E2 0 10px,#F7EBD0 10px 20px)"></div>
        ${food("burger", "abs", "left:30px;top:36px;width:120px;height:120px")}
        ${food("fries", "abs", "left:132px;top:46px;width:90px;height:100px")}
        <svg class="dr abs" viewBox="0 0 100 100" style="left:186px;top:42px;width:70px;height:110px;opacity:0"><use href="#f-drink"/></svg>
      </div>
      <div class="k-card row" style="padding:12px 14px;justify-content:space-between"><b>Total</b><b class="disp tot" style="font-size:24px">Rs. 940</b></div>
      <div class="k-btn dark" style="margin-top:auto">Go to checkout</div>
      <div class="dim abs" style="inset:0;background:rgba(30,25,16,.4);opacity:0"></div>
      <div class="up k-sheet" style="transform:translateY(110%)">
        <div class="row" style="gap:12px"><span class="ph center" style="width:76px;height:86px;border-radius:14px;background:var(--soft)"><svg class="drs" viewBox="0 0 100 100" width="60" height="76"><use href="#f-drink"/></svg></span><div><b class="muted" style="font-size:11px;letter-spacing:.06em">GOES WELL WITH IT</b><div class="disp" style="font-size:20px;margin-top:4px">Add a cold drink for Rs. 100?</div></div></div>
        <div class="row" style="gap:8px;margin-top:14px"><span class="k-btn ghost" style="flex:1">No thanks</span><span class="k-btn add" style="flex:1">${ic("plus")} Add</span></div>
      </div>
    </div>`);
    a.at(900, ".dim", [{ opacity: 0 }, { opacity: 1 }], { dur: 300 });
    a.at(900, ".up", [{ transform: "translateY(110%)" }, { transform: "none" }], { dur: 450, ease: SNAP });
    a.press(2300, ".add");
    a.at(2500, ".up", [{ transform: "none" }, { transform: "translateY(110%)" }], { dur: 350 });
    a.at(2500, ".dim", [{ opacity: 1 }, { opacity: 0 }], { dur: 300 });
    a.at(2600, ".dr", [{ opacity: 1, transform: "translate(-80px,340px) scale(.8)" }, { opacity: 1, transform: "translate(0,-20px) scale(1.05)", offset: .8 }, { opacity: 1, transform: "none" }], { dur: 700, ease: INOUT });
    a.count(3000, ".tot", 940, 1040, { dur: 500, fmt: (n) => rs(n) });
  },
};

// c28 · Table Booking (interactive) ──────────────────────────
S.c28 = {
  try: "tap a free table",
  build(a) {
    a.hint("tap a free table");
    const tables = [[60, 70, 4, 0], [180, 70, 2, 1], [60, 190, 2, 0], [180, 190, 4, 0], [120, 300, 6, 1]];
    const tbl = ([x, y, n, busy], i) => {
      const r = n === 6 ? 34 : n === 4 ? 28 : 22;
      const ch = Array.from({ length: n }, (_, k) => { const ang = (k / n) * Math.PI * 2 - Math.PI / 2; return `<circle class="ch ch${i}_${k}" cx="${x + Math.cos(ang) * (r + 13)}" cy="${y + Math.sin(ang) * (r + 13)}" r="8" fill="${busy ? "#B9AE98" : "#fff"}" stroke="#1E1910" stroke-width="2"/>`; }).join("");
      return `<g class="t t${i}" data-i="${i}" style="cursor:${busy ? "default" : "pointer"}">${ch}<circle cx="${x}" cy="${y}" r="${r}" fill="${busy ? "#D8CDB6" : "#A85A1E"}" stroke="#1E1910" stroke-width="2.4" class="tt"/><text x="${x}" y="${y + 4}" text-anchor="middle" font-size="11" font-weight="800" fill="${busy ? "#7A6E5A" : "#fff"}" font-family="Instrument Sans">${busy ? "Taken" : "T" + (i + 1)}</text></g>`;
    };
    a.html(`
    <div class="k-app">
      <div class="k-top"><div class="k-iconbtn">${ic("back")}</div><div class="ttl">Book a table</div></div>
      <div class="row" style="gap:6px"><span class="k-chip on">${ic("cal")} Sat 19 Dec</span><span class="k-chip on">8:30 PM</span><span class="k-chip on">4 guests</span></div>
      <div class="k-card" style="position:relative;height:350px;background:#F4ECDC;overflow:hidden">
        <svg viewBox="0 0 240 360" width="248" height="350" style="display:block;margin:0 auto">
          <rect x="0" y="0" width="240" height="14" fill="#1E1910"/><text x="120" y="10" text-anchor="middle" font-size="8" fill="#F2B12B" font-weight="800" letter-spacing="2" font-family="Instrument Sans">WINDOW</text>
          ${tables.map(tbl).join("")}
        </svg>
        <div class="res abs disp" style="left:0;top:0;padding:4px 10px;border:3px solid #2E8B57;border-radius:8px;color:#2E8B57;font-size:16px;background:rgba(255,248,236,.9);opacity:0;transform:rotate(-10deg)">RESERVED</div>
      </div>
      <div class="k-btn dark conf" style="margin-top:auto">Confirm booking</div>
    </div>`);
    const pick = (i) => {
      const [x, y, n, busy] = tables[i];
      if (busy) return;
      a.$$(".tt").forEach((c, j) => !tables[j][3] && c.setAttribute("fill", j === i ? "#C2321C" : "#A85A1E"));
      for (let j = 0; j < tables.length; j++) if (!tables[j][3]) for (let k = 0; k < tables[j][2]; k++) a.$(`.ch${j}_${k}`).setAttribute("fill", "#fff");
      for (let k = 0; k < Math.min(4, n); k++) {
        const c = a.$(`.ch${i}_${k}`);
        setTimeout(() => c.setAttribute("fill", "#F2B12B"), a.reduced ? 0 : 120 * k);
      }
      const res = a.$(".res");
      const s = 248 / 240;
      res.style.left = `${x * s - 48}px`; res.style.top = `${y * s - 16}px`;
      res.style.opacity = 1;
      if (!a.reduced) res.animate([{ opacity: 0, transform: "rotate(-10deg) scale(2)" }, { opacity: 1, transform: "rotate(-10deg) scale(1)" }], { duration: 350, delay: 500, easing: SNAP, fill: "backwards" });
    };
    a.press(900, ".t3");
    a.call(900, () => pick(3));
    a.press(2600, ".conf");
    a.end(3400);
    a.tapOn(".t", (el) => pick(+el.dataset.i));
  },
};

// c29 · Complaints and Refunds ───────────────────────────────
S.c29 = {
  build(a) {
    const st = ["Complaint sent", "Under review", "Refund approved"];
    a.html(`
    <div class="k-app">
      <div class="k-top"><div class="k-iconbtn">${ic("back")}</div><div class="ttl">Report a problem</div></div>
      <div class="row" style="gap:6px"><span class="k-chip on">Item missing</span><span class="k-chip">Cold food</span><span class="k-chip">Wrong item</span></div>
      <div class="camv k-card" style="position:relative;height:190px;background:#2A2520;overflow:hidden">
        <svg viewBox="0 0 248 190" width="248" height="190" style="display:block"><rect width="248" height="190" fill="#5B4632"/><path d="M40 70h170l-14 100H54z" fill="#E9D7B8" stroke="#2A1E14" stroke-width="3"/><path d="M40 70l30-34h110l30 34" fill="#D8C29C" stroke="#2A1E14" stroke-width="3"/><use href="#f-burger" x="62" y="62" width="90" height="90"/><rect x="150" y="92" width="44" height="58" rx="6" fill="none" stroke="#fff" stroke-width="2.5" stroke-dasharray="6 5"/><text x="172" y="126" text-anchor="middle" font-size="10" fill="#fff" font-weight="800" font-family="Instrument Sans">fries?</text></svg>
        <div class="vf abs" style="inset:12px;border:2px solid rgba(255,255,255,.6);border-radius:8px"></div>
        <div class="flash abs" style="inset:0;background:#fff;opacity:0"></div>
        <div class="shut abs center" style="left:50%;bottom:10px;margin-left:-22px;width:44px;height:44px;border-radius:50%;background:#fff;box-shadow:0 0 0 4px rgba(255,255,255,.4)"></div>
      </div>
      <div class="row thumbrow" style="gap:10px;opacity:0"><span style="width:46px;height:46px;border-radius:10px;background:#5B4632;overflow:hidden;display:grid;place-items:center">${food("burger", "", "width:34px;height:34px")}</span><b style="flex:1">1 photo added</b><span class="k-btn sm send">Send</span></div>
      <div class="k-card" style="padding:12px">${st.map((s, i) => `<div class="row s s${i}" style="gap:10px;padding:5px 0;opacity:.35"><span class="dot" style="width:12px;height:12px;border-radius:50%;background:var(--line)"></span><b class="${i === 2 ? "big" : ""}">${s}</b>${i === 2 ? '<span class="sp"></span><b class="amt" style="color:var(--green)">Rs. 290 to wallet</b>' : ""}</div>`).join("")}</div>
    </div>`);
    a.press(700, ".shut");
    a.at(800, ".flash", [{ opacity: .9 }, { opacity: 0 }], { dur: 400 });
    a.show(1100, ".thumbrow");
    a.press(1900, ".send");
    [0, 1, 2].forEach((i) => {
      a.at(2200 + i * 800, `.s${i}`, [{ opacity: .35 }, { opacity: 1 }], { dur: 300 });
      a.at(2200 + i * 800, `.s${i} .dot`, [{ background: "#EADFC8" }, { background: i === 2 ? "#2E8B57" : "#F2B12B" }], { dur: 300 });
    });
    a.at(3800, ".s2", [{ transform: "scale(1)" }, { transform: "scale(1.05)" }, { transform: "scale(1)" }], { dur: 400, ease: SNAP });
  },
};

// c30 · AI Suggestions ───────────────────────────────────────
S.c30 = {
  build(a) {
    const order = ["zinger", "biryani", "fries", "soup", "pakora"];
    const H = 72;
    a.html(`
    <div class="k-app">
      ${appHead(a, "")}
      <div class="wx k-card" style="position:relative;height:92px;overflow:hidden;background:linear-gradient(180deg,#8EC5E8,#CFE6F2)">
        <div class="sunw abs" style="left:20px;top:18px;width:44px;height:44px;border-radius:50%;background:#FFD45E;box-shadow:0 0 24px #FFE08A"></div>
        <div class="cloud abs" style="left:-80px;top:14px;width:120px;height:46px;border-radius:30px;background:#9AA7B3;box-shadow:30px -14px 0 -4px #9AA7B3"></div>
        <div class="rain abs" style="inset:0;opacity:0;background:repeating-linear-gradient(105deg,transparent 0 10px,rgba(255,255,255,.7) 10px 11px,transparent 11px 22px)"></div>
        <div class="abs" style="right:14px;top:16px;text-align:right"><b class="wt" style="font-size:15px">Sunny · 24°C</b><div class="ws muted" style="font-size:11px;color:#2A3A44">Lahore, 7:40 PM</div></div>
      </div>
      <div class="row" style="justify-content:space-between"><b class="disp" style="font-size:18px">Picked for you</b><span class="tagr k-tag" style="background:#33495A;color:#fff;opacity:0">Rainy evening</span></div>
      <div class="list" style="position:relative;height:${H * 5}px">${order.map((k, i) => {
        const [n, p, f] = DISH[k];
        return `<div class="k-card k-dish it it-${k} abs" style="left:0;right:0;top:${i * H}px;height:${H - 8}px;grid-template-columns:52px 1fr auto;padding:6px 8px"><div class="ph" style="width:52px;height:52px">${food(f, "", "width:44px;height:44px")}</div><div><div class="nm">${n}</div><div class="pr">${rs(p)}</div></div>${k === "soup" || k === "pakora" ? `<span class="k-tag hot" style="background:#E7F0F7;color:#33495A;opacity:0">For the rain</span>` : "<span></span>"}</div>`;
      }).join("")}</div>
    </div>`);
    a.at(500, ".cloud", [{ transform: "none" }, { transform: "translateX(170px)" }], { dur: 1200, ease: INOUT });
    a.at(900, ".sunw", [{ opacity: 1 }, { opacity: 0 }], { dur: 600 });
    a.at(900, ".wx", [{ background: "linear-gradient(180deg,#8EC5E8,#CFE6F2)" }, { background: "linear-gradient(180deg,#5D6B78,#8A98A4)" }], { dur: 800 });
    a.at(1300, ".rain", [{ opacity: 0 }, { opacity: 1 }], { dur: 400 });
    a.loop(1300, ".rain", [{ backgroundPosition: "0 0" }, { backgroundPosition: "-12px 44px" }], { dur: 400, ease: "linear" });
    a.text(1400, ".wt", "Rainy · 18°C");
    a.show(1600, ".tagr");
    const newOrder = ["soup", "pakora", "zinger", "biryani", "fries"];
    newOrder.forEach((k, i) => {
      const from = order.indexOf(k) * H, to = i * H;
      a.at(2200, `.it-${k}`, [{ transform: "translateY(0)" }, { transform: `translateY(${to - from}px)` }], { dur: 800, ease: INOUT, delay: k === "soup" || k === "pakora" ? 0 : 80 });
    });
    a.at(2200, ".it-soup, .it-pakora", [{ zIndex: 2, boxShadow: "0 1px 0 rgba(30,25,16,.06)" }, { zIndex: 2, boxShadow: "0 16px 28px -14px rgba(30,25,16,.5)" }], { dur: 800 });
    a.show(3100, ".hot");
  },
};

// c31 · AI Chat Ordering ─────────────────────────────────────
S.c31 = {
  build(a) {
    const res = [["Spicy Zinger", 650, "burger", 3], ["Chicken Tikka Roll", 450, "roll", 2], ["Chicken Karahi (quarter)", 780, "karahi", 3]];
    const chili = (n) => Array.from({ length: 3 }, (_, i) => `<svg viewBox="0 0 24 24" width="12" height="12"><path d="M8 7c4-2 9 1 10 6s-5 9-9 6-4-9-1-12z" fill="${i < n ? "#C2321C" : "#E6DCC8"}"/></svg>`).join("");
    a.html(`
    <div class="k-app">
      <div class="k-top"><div class="center" style="width:32px;height:32px;border-radius:10px;background:var(--ink);color:var(--turmeric)">${ic("chat")}</div><div class="ttl">Ask for anything</div><span class="sp"></span><div class="k-iconbtn" style="position:relative">${ic("cart")}<span class="k-badge bd abs" style="right:-4px;top:-4px;transform:scale(0)">1</span></div></div>
      <div class="col" style="gap:8px;flex:1">
        <div class="k-bubble me q" style="opacity:0">Something spicy under Rs. 800</div>
        <div class="k-typing ty" style="opacity:0"><i></i><i></i><i></i></div>
        <div class="k-bubble them ans" style="opacity:0;display:none">Here are 3 spicy picks under Rs. 800:</div>
        ${res.map(([n, p, f, h], i) => `<div class="k-card k-dish r r${i}" style="opacity:0;grid-template-columns:50px 1fr auto;padding:6px 8px"><div class="ph" style="width:50px;height:50px">${food(f, "", "width:42px;height:42px")}</div><div><div class="nm" style="font-size:13px">${n}</div><div class="row" style="gap:6px"><span class="pr">${rs(p)}</span><span>${chili(h)}</span></div></div><div class="add">${ic("plus")}</div></div>`).join("")}
      </div>
      <div class="row" style="gap:8px"><div class="k-input" style="flex:1;height:42px;font-size:13px"><span class="in"></span><span class="caret"></span></div><span class="center snd" style="width:42px;height:42px;border-radius:50%;background:var(--chili);color:#fff">${ic("send")}</span></div>
    </div>`);
    let t = a.type(300, ".in", "Something spicy under Rs. 800", { cps: 20 });
    a.press(t + 150, ".snd");
    a.text(t + 250, ".in", "");
    a.show(t + 250, ".q");
    a.show(t + 600, ".ty");
    a.call(t + 1500, () => { a.$(".ty").style.display = "none"; a.$(".ans").style.display = ""; });
    a.show(t + 1500, ".ans");
    a.show(t + 1700, ".r", { stagger: 150, n: 3 });
    a.press(t + 2700, ".r0 .add");
    a.htmlAt(t + 2700, ".r0 .add", ic("check"));
    a.at(t + 2700, ".r0 .add", [{ background: "#1E1910" }, { background: "#2E8B57" }], { dur: 200 });
    a.pop(t + 2900, ".bd");
  },
};

// c32 · iPhone Special Features ──────────────────────────────
S.c32 = {
  frame: "iphone",
  build(a) {
    a.tone(0, "light");
    a.html(`
    <div class="abs" style="inset:0;background:linear-gradient(170deg,#1E2A4A,#53406A 55%,#C25A3A)">
      <div class="lockui abs center" style="left:0;right:0;top:74px;color:#fff;text-align:center">
        <div style="font-weight:600;font-size:14px;opacity:.9">Friday, 18 December</div>
        <div class="disp" style="font-size:76px;font-weight:600;letter-spacing:-.03em">8:42</div>
      </div>
      <div class="fid abs center" style="left:50%;top:250px;margin-left:-45px;width:90px;height:90px;border-radius:24px;background:rgba(255,255,255,.12);color:#fff">
        <svg viewBox="0 0 24 24" width="56" height="56"><use href="#i-face"/></svg>
        <div class="scan abs" style="left:10px;right:10px;top:10px;height:3px;border-radius:2px;background:#7CF0B5;box-shadow:0 0 10px #7CF0B5"></div>
      </div>
      <div class="fidt abs" style="left:0;right:0;top:350px;text-align:center;color:#fff;font-weight:700">Face ID</div>
      <div class="island abs" style="left:50%;top:9px;width:88px;height:26px;margin-left:-44px;border-radius:14px;background:#000;color:#fff;overflow:hidden;z-index:30">
        <div class="ic2 abs row" style="inset:0;padding:0 14px;gap:10px;opacity:0;justify-content:space-between">
          <div class="row" style="gap:8px"><svg viewBox="0 0 120 90" width="40" height="30"><use href="#bike"/></svg><div><div style="font-size:10px;opacity:.7">Bilal is on the way</div><b style="font-size:13px">Order #1042</b></div></div>
          <b class="disp" style="font-size:24px;color:#F2B12B">8<small style="font-size:12px"> min</small></b>
        </div>
      </div>
      <div class="live abs" style="left:12px;right:12px;bottom:40px;padding:12px 14px;border-radius:20px;background:rgba(255,255,255,.88);opacity:0">
        <div class="row" style="justify-content:space-between"><b>${a.esc(a.restaurant)}</b><b style="color:var(--chili)">8 min</b></div>
        <div class="muted" style="font-size:12px">Bilal is on the way with your order</div>
        <div style="position:relative;height:8px;border-radius:4px;background:#EADFC8;margin-top:12px"><div class="pb abs" style="left:0;top:0;bottom:0;width:30%;border-radius:4px;background:var(--chili)"></div><svg class="bkp abs" viewBox="0 0 120 90" style="left:calc(30% - 14px);top:-22px;width:30px;height:24px"><use href="#bike"/></svg></div>
      </div>
      <div class="ok abs center" style="left:0;right:0;top:250px;opacity:0"><div class="center" style="width:90px;height:90px;border-radius:24px;background:rgba(46,139,87,.9);color:#fff"><svg viewBox="0 0 24 24" width="48" height="48"><use href="#i-check"/></svg></div><b style="color:#fff;margin-top:10px">Signed in</b></div>
    </div>`);
    a.at(300, ".scan", [{ transform: "translateY(0)" }, { transform: "translateY(66px)" }, { transform: "translateY(0)" }], { dur: 1100, ease: INOUT });
    a.at(1500, ".fid, .fidt", [{ opacity: 1 }, { opacity: 0, transform: "scale(.8)" }], { dur: 250 });
    a.pop(1600, ".ok");
    a.at(2600, ".ok", [{ opacity: 1 }, { opacity: 0 }], { dur: 300 });
    a.at(2900, ".island", [{ width: "88px", height: "26px", marginLeft: "-44px", borderRadius: "14px" }, { width: "264px", height: "58px", marginLeft: "-132px", borderRadius: "28px" }], { dur: 600, ease: SNAP });
    a.at(3300, ".ic2", [{ opacity: 0 }, { opacity: 1 }], { dur: 300 });
    a.show(3400, ".live", { from: "translateY(30px)" });
    a.at(3800, ".pb", [{ width: "30%" }, { width: "72%" }], { dur: 1600, ease: INOUT });
    a.at(3800, ".bkp", [{ left: "calc(30% - 14px)" }, { left: "calc(72% - 14px)" }], { dur: 1600, ease: INOUT });
  },
};

// c33 · Android Special Features ─────────────────────────────
S.c33 = {
  frame: "android",
  build(a) {
    a.tone(0, "light");
    const apps = ["#2F80ED", "#2E8B57", "#E0483B", "#F2B12B", "#6B4FA0", "#33495A", "#C25A3A", "#1E1910"];
    a.html(`
    <div class="abs" style="inset:0;background:linear-gradient(180deg,#1F3B38,#2E5E57 60%,#E2B26A)">
      <div class="home abs" style="inset:0;padding:44px 16px 16px;opacity:0">
        <div class="disp" style="color:#fff;font-size:46px;font-weight:500">8:42</div>
        <div style="color:#fff;opacity:.85;font-weight:600;margin-bottom:16px">Fri, 18 Dec · 18°C</div>
        <div class="wid" style="border-radius:24px;background:#FFF8EC;padding:14px;display:grid;gap:10px">
          <div class="row" style="gap:8px"><span class="center" style="width:26px;height:26px;border-radius:8px;background:var(--turmeric)">${food("burger", "", "width:20px;height:20px")}</span><b style="font-size:12px">${a.esc(a.restaurant)}</b><span class="sp"></span><span class="muted" style="font-size:11px">Widget</span></div>
          <div class="row" style="gap:10px"><span class="center" style="width:58px;height:58px;border-radius:14px;background:var(--soft)">${food("burger", "", "width:48px;height:48px")}</span><div><div class="muted" style="font-size:11px">Your usual</div><b style="font-size:14px">Zinger meal</b><div style="color:var(--chili);font-weight:700">Rs. 1,040</div></div></div>
          <div class="k-btn reo" style="height:40px">${ic("arrow")} <span class="rl">Reorder in one tap</span></div>
        </div>
        <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:16px 0;margin-top:22px;justify-items:center">${apps.map((c) => `<span style="width:46px;height:46px;border-radius:50%;background:${c};opacity:.9"></span>`).join("")}</div>
      </div>
      <div class="lock abs" style="inset:0">
        <div class="abs center" style="left:0;right:0;top:90px;color:#fff"><div class="disp" style="font-size:70px;font-weight:500">8:42</div><div style="opacity:.85;font-weight:600">Friday, 18 December</div></div>
        <div class="fp abs center" style="left:50%;bottom:90px;margin-left:-36px;width:72px;height:72px;border-radius:50%;color:#fff;background:rgba(255,255,255,.1)"><svg viewBox="0 0 24 24" width="46" height="46"><use href="#i-finger"/></svg></div>
      </div>
    </div>`);
    a.loop(200, ".fp", [{ boxShadow: "0 0 0 0 rgba(124,240,181,.6)" }, { boxShadow: "0 0 0 16px rgba(124,240,181,0)" }], { dur: 1000 });
    a.press(1000, ".fp", { noPress: true });
    a.at(1000, ".fp", [{ color: "#fff", background: "rgba(255,255,255,.1)" }, { color: "#7CF0B5", background: "rgba(124,240,181,.25)" }], { dur: 400 });
    a.at(1700, ".lock", [{ opacity: 1, transform: "none" }, { opacity: 0, transform: "scale(1.08)" }], { dur: 400 });
    a.at(1800, ".home", [{ opacity: 0, transform: "scale(.94)" }, { opacity: 1, transform: "none" }], { dur: 400 });
    a.press(3000, ".reo");
    a.text(3100, ".rl", "Order placed. 35 min");
    a.at(3100, ".reo", [{ background: "#C2321C" }, { background: "#2E8B57" }], { dur: 300 });
    a.htmlAt(3100, ".reo svg", '<use href="#i-check"/>');
  },
};
