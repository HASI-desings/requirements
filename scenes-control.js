// ════════════════════════════════════════════════════════════
//  Chapter 4: Control System scenes (Windows app, 608 × 342)
// ════════════════════════════════════════════════════════════

import { food, ic, av, mapSvg, qrSvg, EASE, SNAP, INOUT, rs } from "./scene-kit.js";

export const CONTROL = {};
const S = CONTROL;
const INK = "#1C2320", AMB = "#F2C14E", GRN = "#2E8B57", RED = "#C2321C", MUT = "#6B716D";
const head = (t, right = "") => `<div class="wh"><h3>${t}</h3><span class="sp" style="flex:1"></span>${right}</div>`;
const sw = (cls, on) => `<span class="k-switch ${cls} ${on ? "on" : ""}"><i></i></span>`;
const miniPhone = (cls, style, inner) => `<div class="mini-phone ${cls}" style="${style}"><div class="in" style="padding:16px 7px 7px;font-size:9px;color:#1E1910;display:flex;flex-direction:column;gap:5px">${inner}</div></div>`;
const miniBrowser = (cls, style, inner) => `<div class="mini-browser ${cls}" style="${style}"><div style="padding:7px;font-size:9px;color:#1D1715;display:flex;flex-direction:column;gap:5px">${inner}</div></div>`;

// s01 · Live Order Screen ────────────────────────────────────
S.s01 = {
  build(a) {
    a.nav(0, "orders");
    const col = (t, cls, inner = "") => `<div class="pane ${cls}" style="flex:1;padding:8px;display:flex;flex-direction:column;gap:6px;min-height:0"><div class="lbl">${t}</div>${inner}</div>`;
    const card = (id, area, items, extra = "") => `<div class="oc" style="border-radius:8px;background:#fff;box-shadow:0 0 0 1px #E1DFD5;padding:8px;display:flex;flex-direction:column;gap:4px"><div class="row" style="justify-content:space-between"><b>#${id}</b><span style="color:${MUT}">${area}</span></div><div style="color:${MUT}">${items}</div>${extra}</div>`;
    a.html(`
    <div class="k-win">
      ${head("Live orders", `<span class="row" style="gap:6px;color:${GRN};font-weight:700"><span style="width:8px;height:8px;border-radius:50%;background:${GRN}"></span>Taking orders</span>`)}
      <div class="row" style="gap:10px;flex:1;min-height:0;align-items:stretch">
        ${col("New", "cN", `<div class="nw" style="position:relative;opacity:0">
            <span class="wv abs" style="inset:-4px;border-radius:10px;border:2px solid ${AMB}"></span>
            ${card(1058, "Gulberg", "2 × Zinger · 1 × Fries", `<div class="row" style="gap:4px;margin-top:2px">${[10, 15, 20, 25].map((m) => `<span class="tm tm${m}" style="flex:1;height:22px;border-radius:6px;box-shadow:inset 0 0 0 1.5px #DAD8CE;display:grid;place-items:center;font-weight:700">${m}m</span>`).join("")}</div><div class="row" style="gap:4px;margin-top:2px"><span class="wbtn no" style="flex:1;height:26px">Reject</span><span class="wbtn ok acc" style="flex:1.3;height:26px">Accept</span></div>`)}
          </div>
          <div class="snd row" style="gap:4px;color:${AMB};font-weight:800;opacity:0">${ic("sound")} Ding!</div>`)}
        ${col("Cooking", "cC", `${card(1052, "Model Town", "1 × Karahi (half)", `<div class="row" style="justify-content:space-between"><span class="k-tag" style="background:#FFF1CC">Cooking</span><b>08:12</b></div>`)}<div class="slot" style="height:0;transition:height .3s"></div>`)}
        ${col("Ready for rider", "cR", card(1049, "Johar Town", "3 × Biryani", `<span class="k-tag" style="background:#DDF3E5;color:${GRN};align-self:flex-start">Ready</span>`))}
      </div>
      <div class="mv abs" style="left:0;top:0;width:180px;opacity:0;z-index:3">${card(1058, "Gulberg", "2 × Zinger · 1 × Fries", `<div class="row" style="justify-content:space-between"><span class="k-tag" style="background:#FFF1CC">Cooking</span><b class="tmr">20:00</b></div>`)}</div>
    </div>`);
    a.at(300, ".nw", [{ opacity: 0, transform: "translateY(-30px)" }, { opacity: 1, transform: "none" }], { dur: 450, ease: SNAP });
    a.at(500, ".snd", [{ opacity: 0 }, { opacity: 1, offset: .2 }, { opacity: 1, offset: .8 }, { opacity: 0 }], { dur: 1600 });
    a.at(500, ".wv", [{ transform: "scale(1)", opacity: 1 }, { transform: "scale(1.08)", opacity: 0 }], { dur: 700, iter: 3 });
    a.press(1700, ".tm20");
    a.at(1750, ".tm20", [{ background: "transparent" }, { background: AMB }], { dur: 200 });
    a.press(2500, ".acc");
    a.call(2700, () => {
      const from = a.$(".nw").getBoundingClientRect(), to = a.$(".cC .slot").getBoundingClientRect(), host = a.host.getBoundingClientRect();
      const s = host.width / a.host.offsetWidth || 1;
      const mv = a.$(".mv");
      mv.style.width = from.width / s + "px";
      const x0 = (from.left - host.left) / s, y0 = (from.top - host.top) / s, x1 = (to.left - host.left) / s, y1 = (to.top - host.top) / s;
      a.$(".nw").style.opacity = 0;
      a.$(".cC .slot").style.height = "88px";
      if (a.reduced) { mv.style.opacity = 1; mv.style.transform = `translate(${x1}px,${y1}px)`; return; }
      mv.animate([{ opacity: 1, transform: `translate(${x0}px,${y0}px)` }, { opacity: 1, transform: `translate(${x1}px,${y1}px)` }], { duration: 600, easing: INOUT, fill: "forwards" });
    });
    a.count(3400, ".tmr", 1200, 1196, { dur: 3000, fmt: (n) => { const v = Math.ceil(n); return `${String(Math.floor(v / 60)).padStart(2, "0")}:${String(v % 60).padStart(2, "0")}`; } });
  },
};

// s02 · Menu Management ──────────────────────────────────────
S.s02 = {
  build(a) {
    a.nav(0, "menu");
    a.html(`
    <div class="k-win">
      ${head("Menu", `<span class="wbtn amber">${ic("plus")} New dish</span>`)}
      <div class="row" style="gap:12px;flex:1;min-height:0;align-items:stretch">
        <div class="pane" style="width:230px;padding:10px;display:flex;flex-direction:column;gap:7px">
          <div class="drop" style="height:84px;border-radius:8px;border:2px dashed #CFCBBE;display:grid;place-items:center;color:${MUT};position:relative;overflow:hidden"><span class="dt">${ic("image")} Drop a photo</span><span class="ph abs center" style="inset:0;background:#FBEBD5;opacity:0">${food("karahi", "", "width:74px;height:74px")}</span></div>
          <div class="lbl">Name</div><div class="field"><span class="nm"></span></div>
          <div class="row" style="gap:8px"><div style="flex:1"><div class="lbl">Price</div><div class="field">Rs.&nbsp;<span class="pr"></span></div></div><div style="flex:1"><div class="lbl">Category</div><div class="field">Karahi</div></div></div>
          <span class="wbtn ok pub" style="margin-top:auto">Publish</span>
        </div>
        <div style="flex:1;display:grid;grid-template-columns:repeat(3,1fr);gap:8px;align-content:start">
          ${[["burger", "Zinger Burger", 650], ["biryani", "Chicken Biryani", 450], ["fries", "Masala Fries", 290], ["chai", "Doodh Patti", 120], ["roll", "Chicken Roll", 420]].map(([f, n, p]) => `<div class="pane" style="padding:7px;display:flex;flex-direction:column;gap:3px"><div style="height:50px;border-radius:6px;background:#F7F2EA;display:grid;place-items:center">${food(f, "", "width:44px;height:44px")}</div><b>${n}</b><span style="color:${MUT}">${rs(p)}</span></div>`).join("")}
          <div class="pane nd" style="padding:7px;display:flex;flex-direction:column;gap:3px;box-shadow:0 0 0 2px ${GRN};opacity:0;position:relative"><span class="k-tag abs" style="right:6px;top:6px;background:${GRN};color:#fff">New</span><div style="height:50px;border-radius:6px;background:#FBEBD5;display:grid;place-items:center">${food("karahi", "", "width:44px;height:44px")}</div><b>Mutton Karahi</b><span style="color:${MUT}">Rs. 2,400</span></div>
        </div>
      </div>
      <div class="live abs row" style="right:16px;bottom:12px;gap:6px;padding:6px 10px;border-radius:8px;background:${INK};color:#fff;font-weight:700;opacity:0">${ic("check")} Live in the app and on the website</div>
    </div>`);
    a.at(400, ".ph", [{ opacity: 0, transform: "scale(1.3)" }, { opacity: 1, transform: "none" }], { dur: 450, ease: SNAP });
    let t = a.type(1000, ".nm", "Mutton Karahi", { cps: 16 });
    t = a.type(t + 200, ".pr", "2,400", { cps: 10 });
    a.press(t + 400, ".pub");
    a.at(t + 600, ".nd", [{ opacity: 0, transform: "translateY(16px) scale(.9)" }, { opacity: 1, transform: "none" }], { dur: 450, ease: SNAP });
    a.show(t + 900, ".live");
  },
};

// s03 · Sold-Out Switch (interactive) ────────────────────────
S.s03 = {
  try: "flip a switch",
  build(a) {
    a.hint("flip a switch");
    a.nav(0, "menu");
    const D = [["biryani", "Chicken Biryani", 450], ["burger", "Zinger Burger", 650], ["karahi", "Chicken Karahi", 1850], ["kheer", "Kheer", 250]];
    a.html(`
    <div class="k-win">
      ${head("Available today")}
      <div class="row" style="gap:12px;flex:1;min-height:0;align-items:stretch">
        <div class="pane" style="flex:1;padding:4px 10px">${D.map(([f, n, p], i) => `<div class="row" style="gap:10px;padding:7px 0;border-bottom:${i < 3 ? "1px solid #EEECE4" : 0}">${food(f, "", "width:34px;height:34px")}<div style="flex:1"><b>${n}</b><div style="color:${MUT}">${rs(p)}</div></div><span class="st st${i}" style="font-weight:700;color:${GRN};width:62px;text-align:right">In stock</span><span class="tg tg${i}" data-i="${i}" style="display:inline-flex">${sw(`sw${i}`, true)}</span></div>`).join("")}</div>
        <div style="width:250px;position:relative">
          ${miniPhone("", "left:0;top:0;width:112px;height:226px", `<b style="font-size:10px">Menu</b>${D.slice(0, 3).map(([f, n, p], i) => `<div class="pi pi${i}" style="display:flex;gap:4px;align-items:center;padding:3px;border-radius:6px;background:#fff;position:relative">${food(f, "", "width:24px;height:24px")}<span style="flex:1">${n}</span><span class="so abs" style="right:2px;top:2px;padding:1px 4px;border-radius:4px;background:${RED};color:#fff;font-weight:800;font-size:7px;opacity:0">SOLD OUT</span></div>`).join("")}`)}
          ${miniBrowser("", "left:122px;top:24px;width:128px;height:150px", `<b style="color:${RED}">Menu</b>${D.slice(0, 3).map(([f, n], i) => `<div class="bi bi${i}" style="display:flex;gap:4px;align-items:center;position:relative">${food(f, "", "width:22px;height:22px")}<span style="flex:1">${n}</span><span class="so abs" style="right:0;top:3px;padding:1px 4px;border-radius:4px;background:${RED};color:#fff;font-weight:800;font-size:7px;opacity:0">SOLD OUT</span></div>`).join("")}`)}
          <div class="abs" style="left:0;right:0;bottom:6px;text-align:center;color:${MUT};font-weight:600">What customers see</div>
        </div>
      </div>
    </div>`);
    const on = [true, true, true, true];
    const set = (i, v) => {
      on[i] = v;
      a.$(`.sw${i}`).classList.toggle("on", v);
      const st = a.$(`.st${i}`); st.textContent = v ? "In stock" : "Sold out"; st.style.color = v ? GRN : RED;
      [`.pi${i}`, `.bi${i}`].forEach((s) => { const el = a.$(s); if (!el) return; el.style.opacity = v ? 1 : 0.55; el.style.filter = v ? "none" : "grayscale(1)"; const so = el.querySelector(".so"); so.style.transition = "opacity .25s"; so.style.opacity = v ? 0 : 1; });
    };
    a.press(1200, ".sw0");
    a.call(1200, () => set(0, false));
    a.end(2200);
    a.tapOn(".tg", (el) => { const i = +el.dataset.i; set(i, !on[i]); }, { asSeen: true });
  },
};

// s04 · Deals and Promo Codes ────────────────────────────────
S.s04 = {
  build(a) {
    a.nav(0, "deals");
    const days = ["Wed 18", "Thu 19", "Fri 20", "Sat 21", "Sun 22", "Mon 23", "Tue 24"];
    a.html(`
    <div class="k-win">
      ${head("New deal")}
      <div class="row" style="gap:10px">
        <div style="flex:1"><div class="lbl">Promo code</div><div class="field" style="font-family:var(--f-mono);letter-spacing:.08em"><span class="cd"></span></div></div>
        <div style="width:120px"><div class="lbl">Discount</div><div class="field"><span class="pc"></span></div></div>
      </div>
      <div class="pane" style="padding:10px">
        <div class="lbl">When it runs · drag the bar</div>
        <div style="display:grid;grid-template-columns:repeat(7,1fr);margin-top:8px;position:relative">
          ${days.map((d) => `<div style="text-align:center;font-weight:700;padding-bottom:6px;border-bottom:1px solid #EEECE4">${d}</div>`).join("")}
          <div class="bar abs row" style="left:calc(100%/7*2);top:30px;width:0;height:30px;border-radius:8px;background:${AMB};padding:0 10px;font-weight:800;overflow:hidden;white-space:nowrap">EID25 · 25% off</div>
          <div style="grid-column:1/-1;height:40px"></div>
        </div>
      </div>
      <div class="row" style="gap:10px;margin-top:auto"><span class="sched k-tag" style="background:#EEECE4;height:26px;font-size:11px">Draft</span><span class="sp" style="flex:1"></span><span class="wbtn ok sv">Schedule deal</span></div>
    </div>`);
    let t = a.type(300, ".cd", "EID25", { cps: 8 });
    t = a.type(t + 100, ".pc", "25%", { cps: 8 });
    a.at(t + 300, ".bar", [{ width: "0px" }, { width: "calc(100% / 7 * 4)" }], { dur: 1200, ease: INOUT });
    a.press(t + 2000, ".sv");
    a.text(t + 2200, ".sched", "Scheduled · starts Fri 20 Dec, 12:00 · ends Mon 23 Dec, 23:59");
    a.at(t + 2200, ".sched", [{ background: "#EEECE4" }, { background: "#DDF3E5", color: GRN }], { dur: 300 });
  },
};

// s05 · Rider Management (drag an order onto a rider) ────────
S.s05 = {
  try: "drag the order onto a rider",
  build(a) {
    a.hint("drag the order onto a rider");
    a.nav(0, "riders");
    const R = [["Bilal", 4, 210, 150, "Free"], ["Usman", 5, 120, 250, "Free"], ["Kashif", 1, 310, 80, "On trip"]];
    a.html(`
    <div class="k-win" style="padding:0;flex-direction:row;gap:0">
      <div style="width:200px;padding:12px;display:flex;flex-direction:column;gap:8px;background:#F2F1EA;z-index:2">
        <h3 style="font-family:var(--f-display);font-size:17px">Riders</h3>
        ${R.map(([n, av_, , , st], i) => `<div class="row rl rl${i}" style="gap:8px;padding:6px;border-radius:8px;background:#fff;box-shadow:0 0 0 1px #E1DFD5">${av(av_)}<div style="flex:1"><b>${n}</b><div class="rs${i}" style="color:${st === "Free" ? GRN : MUT};font-weight:600">${st}</div></div></div>`).join("")}
        <div class="lbl" style="margin-top:4px">Waiting for a rider</div>
        <div class="ord" style="padding:8px;border-radius:8px;background:${INK};color:#fff;cursor:grab;position:relative;z-index:5"><b>#1058 · Gulberg</b><div style="opacity:.75">Rs. 1,590 · ready</div></div>
      </div>
      <div class="mp" style="flex:1;position:relative;overflow:hidden">
        <div class="abs" style="left:-20px;top:-40px;width:430px;height:430px">${mapSvg("0 0 400 400", `<path class="k-route rt draw" pathLength="1" d="M200 70 V150 H210" style="stroke-width:7"/>
          <g style="transform:translate(200px,70px)"><circle r="12" fill="${RED}" stroke="#fff" stroke-width="3"/></g>
          ${R.map(([n, , x, y], i) => `<g class="rk rk${i}" style="transform:translate(${x}px,${y}px)"><circle class="hl hl${i}" r="22" fill="rgba(242,193,78,.0)"/><use href="#biketop" x="-15" y="-15" width="30" height="30"/><text y="28" text-anchor="middle" font-size="11" font-weight="800" fill="${INK}" font-family="Instrument Sans">${n}</text></g>`).join("")}`)}</div>
        <div class="ok abs row" style="left:12px;bottom:12px;gap:6px;padding:7px 10px;border-radius:8px;background:${GRN};color:#fff;font-weight:700;opacity:0">${ic("check")} <span class="okt">Sent to Bilal's phone</span></div>
      </div>
    </div>`);
    a.$$(".rl .av").forEach((e) => (e.style.cssText = "width:28px;height:28px"));
    let done = false;
    const assign = (i) => {
      if (done) return; done = true;
      a.$(`.rs${i}`).textContent = "On trip"; a.$(`.rs${i}`).style.color = MUT;
      a.$(".okt").textContent = `Sent to ${R[i][0]}'s phone`;
      const ok = a.$(".ok"); ok.style.opacity = 1;
      const rt = a.$(".rt"); rt.setAttribute("d", `M200 70 V${R[i][3]} H${R[i][2]}`);
      if (a.reduced) rt.style.strokeDashoffset = 0; else rt.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: 700, easing: INOUT, fill: "forwards" });
      a.$(".ord").style.display = "none";
      a.$(`.rl${i}`).style.boxShadow = `0 0 0 2px ${GRN}`;
    };
    // the story: the order glides onto Bilal
    a.call(800, () => {
      const o = a.$(".ord"), k = a.$(".rk0"), h = a.host.getBoundingClientRect(), s = h.width / a.host.offsetWidth || 1;
      const or = o.getBoundingClientRect(), kr = k.getBoundingClientRect();
      const dx = (kr.left + kr.width / 2 - (or.left + or.width / 2)) / s, dy = (kr.top + kr.height / 2 - (or.top + or.height / 2)) / s;
      if (a.reduced) return assign(0);
      o.animate([{ transform: "none" }, { transform: `translate(${dx}px,${dy}px) scale(.6)`, opacity: .9 }], { duration: 1100, easing: INOUT, fill: "forwards" }).onfinish = () => assign(0);
    });
    a.end(2600);
    // user drag
    let ox = 0, oy = 0;
    a.drag(".ord", {
      start: () => { ox = 0; oy = 0; a.$(".ord").getAnimations().forEach((x) => x.cancel()); },
      move: (_, d) => { ox += d.dx; oy += d.dy; a.$(".ord").style.transform = `translate(${ox}px,${oy}px)`; const hit = which(); R.forEach((_, i) => a.$(`.hl${i}`).setAttribute("fill", i === hit ? "rgba(242,193,78,.55)" : "rgba(242,193,78,0)")); },
      end: () => { const hit = which(); if (hit >= 0 && R[hit][4] === "Free") assign(hit); else a.$(".ord").style.transform = "none"; R.forEach((_, i) => a.$(`.hl${i}`).setAttribute("fill", "rgba(242,193,78,0)")); },
    });
    function which() {
      const o = a.$(".ord").getBoundingClientRect(); const cx = o.left + o.width / 2, cy = o.top + o.height / 2;
      let best = -1, bd = 60 * (a.host.getBoundingClientRect().width / a.host.offsetWidth || 1);
      R.forEach((_, i) => { const r = a.$(`.rk${i}`).getBoundingClientRect(); const d = Math.hypot(r.left + r.width / 2 - cx, r.top + r.height / 2 - cy); if (d < bd) { bd = d; best = i; } });
      return best;
    }
  },
};

// s06 · Receipt Printing ─────────────────────────────────────
S.s06 = {
  build(a) {
    a.nav(0, "orders");
    const printer = (cls, label) => `<div style="position:relative;width:170px;display:flex;flex-direction:column;align-items:center"><div class="lbl" style="margin-bottom:6px">${label}</div><div style="width:170px;height:34px;border-radius:10px 10px 4px 4px;background:linear-gradient(#3A4140,#1C2320);position:relative;z-index:2"><span class="abs" style="left:14px;right:14px;bottom:7px;height:4px;border-radius:2px;background:#000"></span><span class="led ${cls}l abs" style="right:10px;top:8px;width:6px;height:6px;border-radius:50%;background:#555"></span></div><div style="height:220px;overflow:hidden;width:150px;margin-top:-4px"><div class="${cls}" style="transform:translateY(-100%)"></div></div></div>`;
    a.html(`
    <div class="k-win">
      ${head("Order #1058", `<span class="wbtn pr">${ic("print")} Print</span>`)}
      <div class="row" style="gap:30px;justify-content:center;flex:1;align-items:flex-start">${printer("bill", "Counter · customer bill")}${printer("kot", "Kitchen ticket")}</div>
    </div>`);
    a.$(".bill").outerHTML = `<div class="bill" style="transform:translateY(-100%);background:#FBF9F2;padding:10px;font:10px/1.45 var(--f-mono);color:${INK}"><div style="text-align:center;font-weight:700">${a.esc(a.restaurant.toUpperCase())}</div><div style="text-align:center">Order #1058 · 8:42 PM</div><hr style="border:0;border-top:1px dashed #999;margin:5px 0">2 Zinger Burger  1,300<br>1 Masala Fries     290<br>Delivery          150<br>Tax (16%)         254<hr style="border:0;border-top:1px dashed #999;margin:5px 0"><b>TOTAL      Rs. 1,994</b><br>Paid: Cash<div style="text-align:center;margin-top:5px">Shukriya!</div></div>`;
    a.$(".kot").outerHTML = `<div class="kot" style="transform:translateY(-100%);background:#FBF9F2;padding:10px;font:12px/1.4 var(--f-mono);color:${INK}"><b style="font-size:14px">KITCHEN #1058</b><br>8:42 PM · DELIVERY<hr style="border:0;border-top:2px solid #000;margin:5px 0"><b style="font-size:17px">2 × ZINGER</b><br>&nbsp;&nbsp;– extra spicy<br>&nbsp;&nbsp;– no mayo<br><b style="font-size:17px">1 × FRIES</b><br>&nbsp;&nbsp;– masala</div>`;
    a.press(700, ".pr");
    a.at(900, ".billl, .kotl", [{ background: "#555" }, { background: "#3DDC97" }], { dur: 200 });
    a.at(1000, ".bill", [{ transform: "translateY(-100%)" }, { transform: "translateY(0)" }], { dur: 1800, ease: "steps(14)" });
    a.at(1300, ".kot", [{ transform: "translateY(-100%)" }, { transform: "translateY(0)" }], { dur: 1800, ease: "steps(14)" });
  },
};

// s07 · Order History and Search ─────────────────────────────
S.s07 = {
  build(a) {
    a.nav(0, "orders");
    const rows = [["#1058", "Ayesha Khan", "18 Dec", 1994], ["#1057", "Hamza Ali", "18 Dec", 890], ["#1041", "Ayesha Khan", "15 Dec", 1450], ["#1033", "Sana Rauf", "14 Dec", 2300], ["#1012", "Bilal Riaz", "11 Dec", 650], ["#0998", "Ayesha Khan", "9 Dec", 1850]];
    a.html(`
    <div class="k-win">
      ${head("Order history")}
      <div class="row" style="gap:8px"><div class="field" style="flex:1;gap:6px">${ic("search")}<span class="q"></span><span class="crt" style="width:1.5px;height:14px;background:${INK}"></span></div><span class="k-tag" style="height:30px;padding:0 10px;background:#fff;box-shadow:inset 0 0 0 1.5px #DAD8CE">December</span></div>
      <div class="pane" style="flex:1;overflow:hidden"><table><thead><tr><th>Order</th><th>Customer</th><th>Date</th><th style="text-align:right">Total</th></tr></thead><tbody>
        ${rows.map(([o, n, d, t], i) => `<tr class="tr tr${i}" data-m="${n.startsWith("Ayesha") ? 1 : 0}"><td><b>${o}</b></td><td class="nm">${n}</td><td>${d}</td><td style="text-align:right">${rs(t)}</td></tr>`).join("")}
      </tbody></table></div>
      <div class="res" style="color:${MUT};font-weight:600">6 orders</div>
    </div>`);
    a.loop(0, ".crt", [{ opacity: 1 }, { opacity: 0 }], { dur: 500, dir: "alternate" });
    const t = a.type(600, ".q", "Ayesha", { cps: 9 });
    a.call(t + 150, () => {
      a.$$(".tr").forEach((tr) => {
        const m = tr.dataset.m === "1";
        tr.style.transition = a.reduced ? "none" : "opacity .3s";
        tr.style.opacity = m ? 1 : 0.18;
        if (m) tr.style.background = "#FFF6D6";
      });
      a.$(".res").textContent = "3 orders match \"Ayesha\" · Rs. 5,294 in total";
    });
  },
};

// s08 · Payment Records ──────────────────────────────────────
S.s08 = {
  build(a) {
    a.nav(0, "reports");
    const C = [["Cash", "cash", GRN, 42000], ["JazzCash · Easypaisa", "wallet", "#C2328A", 18500], ["Card", "card", "#2F6FD6", 12600], ["Refunds", "back", RED, 900]];
    const items = [[0, 1850], [1, 1440], [2, 2300], [0, 990], [1, 650], [3, 450], [0, 1200], [2, 1590]];
    a.html(`
    <div class="k-win">
      ${head("Payments · today")}
      <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;flex:1;min-height:0">
        ${C.map(([n, i, c, v], k) => `<div class="pane col${k}" style="padding:8px;display:flex;flex-direction:column;gap:5px;box-shadow:inset 0 3px 0 ${c},0 0 0 1px #E1DFD5"><div class="row" style="gap:6px;color:${c};font-weight:800">${ic(i)}<span style="font-size:11px">${n}</span></div><b class="disp tot${k}" style="font-size:18px">Rs. 0</b><div class="bin${k}" style="display:flex;flex-direction:column;gap:4px"></div></div>`).join("")}
      </div>
      <div class="pool row" style="gap:6px;flex-wrap:wrap">${items.map(([k, v], j) => `<span class="ch ch${j}" data-k="${k}" style="padding:4px 8px;border-radius:6px;background:#fff;box-shadow:0 0 0 1px #E1DFD5;font-weight:700">${k === 3 ? "−" : ""}${rs(v)}</span>`).join("")}</div>
    </div>`);
    items.forEach(([k], j) => a.call(400 + j * 260, () => {
      const ch = a.$(`.ch${j}`);
      const first = ch.getBoundingClientRect();
      a.$(`.bin${k}`).appendChild(ch);
      ch.style.boxShadow = `inset 3px 0 0 ${C[k][2]},0 0 0 1px #E1DFD5`;
      if (a.reduced) return;
      const last = ch.getBoundingClientRect(), s = a.host.getBoundingClientRect().width / a.host.offsetWidth || 1;
      ch.animate([{ transform: `translate(${(first.left - last.left) / s}px,${(first.top - last.top) / s}px)` }, { transform: "none" }], { duration: 450, easing: INOUT });
    }));
    C.forEach(([, , , v], k) => a.count(2600, `.tot${k}`, 0, v, { dur: 900, fmt: (n) => (k === 3 ? "− " : "") + rs(n) }));
  },
};

// s09 · Sales Reports (interactive tabs) ─────────────────────
S.s09 = {
  try: "switch Day, Week and Month",
  build(a) {
    a.hint("switch Day, Week and Month");
    a.nav(0, "reports");
    const DATA = {
      Day: { total: 48200, lab: ["12p", "2p", "4p", "6p", "8p", "10p", "12a"], v: [12, 18, 10, 30, 80, 100, 44] },
      Week: { total: 318000, lab: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"], v: [40, 38, 45, 52, 90, 100, 76] },
      Month: { total: 1240000, lab: ["W1", "W2", "W3", "W4", "", "", ""], v: [70, 78, 85, 100, 0, 0, 0] },
    };
    const best = [["Zinger Burger", 100], ["Chicken Karahi", 72], ["Biryani", 58], ["Masala Fries", 41]];
    a.html(`
    <div class="k-win">
      ${head("Sales", `<span class="row tabs" style="gap:2px;padding:3px;border-radius:9px;background:#E6E4DA">${Object.keys(DATA).map((k) => `<span class="tab" data-k="${k}" style="height:24px;padding:0 12px;border-radius:7px;display:grid;place-items:center;font-weight:700">${k}</span>`).join("")}</span>`)}
      <div class="row" style="gap:10px;flex:1;min-height:0;align-items:stretch">
        <div class="pane" style="flex:1.5;padding:10px;display:flex;flex-direction:column">
          <div class="lbl">Total sales</div><b class="disp tot" style="font-size:26px">Rs. 0</b>
          <div class="row" style="gap:8px;align-items:flex-end;flex:1;margin-top:6px">${Array.from({ length: 7 }, (_, i) => `<div style="flex:1;height:100%;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;gap:4px"><span class="b b${i}" style="width:100%;height:0%;border-radius:5px 5px 2px 2px;background:${i === 5 ? AMB : "#2F3A36"};transition:height .6s cubic-bezier(.3,1.3,.5,1)"></span><span class="l l${i}" style="font-size:10px;color:${MUT};font-weight:700;height:12px"></span></div>`).join("")}</div>
        </div>
        <div class="pane" style="flex:1;padding:10px;display:flex;flex-direction:column;gap:8px"><div class="lbl">Best sellers</div>${best.map(([n, v], i) => `<div><div class="row" style="justify-content:space-between;font-weight:700"><span>${i + 1}. ${n}</span></div><div style="height:7px;border-radius:4px;background:#EEECE4;margin-top:3px"><div class="bb bb${i}" style="height:100%;width:0;border-radius:4px;background:${i === 0 ? AMB : "#93A099"};transition:width .8s"></div></div></div>`).join("")}</div>
      </div>
    </div>`);
    let cur = null;
    const set = (k) => {
      cur = k;
      const d = DATA[k];
      a.$$(".tab").forEach((t) => { t.style.background = t.dataset.k === k ? "#fff" : "transparent"; t.style.boxShadow = t.dataset.k === k ? "0 1px 3px rgba(0,0,0,.15)" : "none"; });
      d.v.forEach((v, i) => { const b = a.$(`.b${i}`); if (a.reduced) b.style.transition = "none"; b.style.height = v + "%"; b.style.background = v === 100 ? AMB : "#2F3A36"; a.$(`.l${i}`).textContent = d.lab[i]; });
      a.$(".tot").textContent = rs(d.total);
    };
    a.call(200, () => { set("Day"); best.forEach(([, v], i) => (a.$(`.bb${i}`).style.width = v + "%")); });
    a.press(2000, '.tab[data-k="Week"]'); a.call(2000, () => set("Week"));
    a.press(3600, '.tab[data-k="Month"]'); a.call(3600, () => set("Month"));
    a.end(4400);
    a.tapOn(".tab", (el) => set(el.dataset.k));
  },
};

// s10 · Staff Roles (interactive) ────────────────────────────
S.s10 = {
  try: "tap a permission",
  build(a) {
    a.hint("tap a permission");
    a.nav(0, "settings");
    const P = ["Take orders", "Edit menu", "See sales reports", "Manage riders", "Change settings"];
    const ROLES = [["Owner", [1, 1, 1, 1, 1]], ["Manager", [1, 1, 1, 1, 0]], ["Cashier", [1, 0, 1, 0, 0]]];
    a.html(`
    <div class="k-win">
      ${head("Staff roles")}
      <div class="row" style="gap:12px;flex:1;min-height:0;align-items:stretch">
        <div class="pane" style="flex:1;padding:6px 10px"><table><thead><tr><th>Permission</th>${ROLES.map(([r]) => `<th style="text-align:center">${r}</th>`).join("")}</tr></thead><tbody>
          ${P.map((p, i) => `<tr><td style="font-weight:650">${p}</td>${ROLES.map(([, v], r) => `<td style="text-align:center"><span class="pm pm${r}-${i}" data-r="${r}" data-i="${i}" style="display:inline-grid;place-items:center;width:26px;height:26px;border-radius:7px;${r === 0 ? "opacity:.5" : ""}"></span></td>`).join("")}</tr>`).join("")}
        </tbody></table></div>
        <div style="width:150px;display:flex;flex-direction:column;gap:6px"><div class="lbl">Cashier's screen</div>
          <div class="pane" style="padding:8px;display:flex;flex-direction:column;gap:5px">${P.map((p, i) => `<div class="cv cv${i} row" style="gap:6px;padding:5px 6px;border-radius:6px;background:#F7F6F0;font-weight:650;font-size:11px"><span class="ci${i}" style="display:grid">${ic("check")}</span>${p}</div>`).join("")}</div>
        </div>
      </div>
    </div>`);
    const st = ROLES.map(([, v]) => [...v]);
    const paint = () => {
      st.forEach((row, r) => row.forEach((on, i) => {
        const el = a.$(`.pm${r}-${i}`);
        el.innerHTML = on ? ic("check") : ic("lock");
        el.style.background = on ? "#DDF3E5" : "#F1E3E0";
        el.style.color = on ? GRN : RED;
      }));
      st[2].forEach((on, i) => { const c = a.$(`.cv${i}`); c.style.opacity = on ? 1 : 0.45; a.$(`.ci${i}`).innerHTML = on ? ic("check") : ic("lock"); a.$(`.ci${i}`).style.color = on ? GRN : RED; });
    };
    paint();
    a.press(1300, ".pm2-2");
    a.call(1300, () => { st[2][2] = 0; paint(); });
    a.at(1350, ".pm2-2, .cv2", [{ transform: "scale(1)" }, { transform: "scale(1.15)" }, { transform: "scale(1)" }], { dur: 350, ease: SNAP });
    a.end(2200);
    a.tapOn('.pm:not([data-r="0"])', (el) => { const r = +el.dataset.r, i = +el.dataset.i; st[r][i] = st[r][i] ? 0 : 1; paint(); }, { asSeen: true });
  },
};

// s11 · Restaurant Settings ──────────────────────────────────
S.s11 = {
  build(a) {
    a.nav(0, "settings");
    a.html(`
    <div class="k-win">
      ${head("Restaurant settings", `<span class="wbtn ok sv">Save</span>`)}
      <div class="row" style="gap:12px;flex:1;min-height:0;align-items:stretch">
        <div style="flex:1;display:flex;flex-direction:column;gap:8px">
          <div class="pane" style="padding:9px"><div class="lbl">Opening hours</div><div style="position:relative;height:26px;margin-top:6px"><div class="abs" style="left:0;right:0;top:11px;height:4px;border-radius:2px;background:#E6E4DA"></div><div class="hr abs" style="left:50%;right:8%;top:11px;height:4px;border-radius:2px;background:${AMB}"></div><span class="hk abs" style="left:50%;top:5px;width:16px;height:16px;margin-left:-8px;border-radius:50%;background:#fff;box-shadow:0 0 0 2.5px ${INK}"></span><span class="hk2 abs" style="right:8%;top:5px;width:16px;height:16px;margin-right:-8px;border-radius:50%;background:#fff;box-shadow:0 0 0 2.5px ${INK}"></span></div><div class="row" style="justify-content:space-between;font-weight:700"><span>12:00 PM</span><span class="cl">1:00 AM</span></div></div>
          <div class="row" style="gap:8px">
            <div class="pane" style="flex:1;padding:9px"><div class="lbl">Delivery fee</div><div class="row" style="gap:8px;margin-top:6px"><span class="center mn" style="width:26px;height:26px;border-radius:7px;background:#EEECE4">${ic("minus")}</span><b class="fee" style="flex:1;text-align:center">Rs. 150</b><span class="center pl" style="width:26px;height:26px;border-radius:7px;background:#EEECE4">${ic("plus")}</span></div></div>
            <div class="pane" style="flex:1;padding:9px"><div class="lbl">Sales tax 16%</div><div class="row" style="gap:8px;margin-top:8px;justify-content:space-between"><b class="tx">Off</b>${sw("tsw", false)}</div></div>
          </div>
          <div class="pane" style="padding:9px"><div class="lbl">Delivery area radius</div><b class="disp rk" style="font-size:20px">5 km</b></div>
        </div>
        <div class="pane" style="width:220px;overflow:hidden;position:relative">${mapSvg("40 40 320 320", `<circle class="zone" cx="200" cy="200" r="70" fill="rgba(242,193,78,.25)" stroke="${AMB}" stroke-width="3" stroke-dasharray="8 6"/><circle cx="200" cy="200" r="9" fill="${RED}" stroke="#fff" stroke-width="3"/>`)}</div>
      </div>
      <div class="sv2 abs row" style="right:16px;bottom:12px;gap:6px;padding:6px 10px;border-radius:8px;background:${INK};color:#fff;font-weight:700;opacity:0">${ic("check")} Saved. The app and website use the new settings.</div>
    </div>`);
    a.at(400, ".hk2", [{ right: "8%" }, { right: "0%" }], { dur: 700, ease: INOUT });
    a.at(400, ".hr", [{ right: "8%" }, { right: "0%" }], { dur: 700, ease: INOUT });
    a.text(1100, ".cl", "3:00 AM");
    a.press(1500, ".pl"); a.text(1550, ".fee", "Rs. 200");
    a.press(2100, ".tsw"); a.cls(2150, ".tsw", "on"); a.text(2150, ".tx", "On");
    a.at(2600, ".zone", [{ r: 70 }, { r: 112 }], { dur: 900, ease: SNAP });
    a.count(2600, ".rk", 5, 8, { dur: 900, fmt: (n) => Math.round(n) + " km" });
    a.press(3800, ".sv");
    a.show(4000, ".sv2");
  },
};

// s12 · Emergency Close Button (interactive) ─────────────────
S.s12 = {
  try: "press the button",
  build(a) {
    a.hint("press the button");
    a.nav(0, "orders");
    a.html(`
    <div class="k-win" style="align-items:center;justify-content:center;gap:12px;text-align:center">
      <div class="stt row" style="gap:8px;font-weight:800;font-size:14px;color:${GRN}"><span class="sd" style="width:10px;height:10px;border-radius:50%;background:${GRN}"></span><span class="stx">Taking orders</span></div>
      <div class="bt" data-nodrag style="position:relative;width:150px;height:150px;cursor:pointer">
        <svg viewBox="0 0 150 150" width="150" height="150" class="abs" style="left:0;top:0"><circle cx="75" cy="75" r="70" fill="none" stroke="#E6E4DA" stroke-width="8"/><circle class="hold" cx="75" cy="75" r="70" fill="none" stroke="${RED}" stroke-width="8" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1" stroke-linecap="round" transform="rotate(-90 75 75)"/></svg>
        <div class="cap abs center" style="inset:14px;border-radius:50%;background:radial-gradient(circle at 40% 35%,#E5523A,${RED} 60%,#8E2010);color:#fff;font:800 17px/1.1 var(--f-display);box-shadow:0 8px 0 #7A1C0E,0 14px 24px -8px rgba(0,0,0,.5);flex-direction:column;gap:4px">${ic("power")}<span class="bl">PAUSE<br>ORDERS</span></div>
      </div>
      <div class="sub" style="color:${MUT};font-weight:600">Stops new orders in the app and on the website</div>
      <div class="incoming abs" style="right:16px;top:16px;width:150px;display:flex;flex-direction:column;gap:6px"></div>
      ${miniPhone("cp", "left:16px;top:40px;width:104px;height:200px", `<b style="font-size:10px">${a.esc(a.restaurant)}</b><div class="cpm" style="padding:6px;border-radius:6px;background:#DDF3E5;color:${GRN};font-weight:700">Open · order now</div>${food("burger", "", "width:50px;height:50px;align-self:center")}`)}
    </div>`);
    let paused = false;
    const set = (v) => {
      paused = v;
      a.$(".stx").textContent = v ? "Paused for 30 minutes" : "Taking orders";
      a.$(".stt").style.color = v ? RED : GRN;
      a.$(".sd").style.background = v ? RED : GRN;
      a.$(".bl").innerHTML = v ? "RESUME<br>ORDERS" : "PAUSE<br>ORDERS";
      a.$(".cap").style.background = v ? `radial-gradient(circle at 40% 35%,#4FB47E,${GRN} 60%,#1D5E3A)` : `radial-gradient(circle at 40% 35%,#E5523A,${RED} 60%,#8E2010)`;
      a.$(".cap").style.boxShadow = v ? "0 8px 0 #1D5E3A,0 14px 24px -8px rgba(0,0,0,.5)" : "0 8px 0 #7A1C0E,0 14px 24px -8px rgba(0,0,0,.5)";
      a.$(".hold").style.strokeDashoffset = 1;
      a.$(".cap").style.transform = "";
      const m = a.$(".cpm");
      m.textContent = v ? "Busy right now. Back in 30 min." : "Open · order now";
      m.style.background = v ? "#F6DCD6" : "#DDF3E5"; m.style.color = v ? RED : GRN;
    };
    const ping = (t, txt, blocked) => a.call(t, () => {
      const el = document.createElement("div");
      el.style.cssText = `padding:6px 8px;border-radius:7px;background:#fff;box-shadow:0 0 0 1px #E1DFD5;font-weight:700;font-size:11px;${blocked ? `color:${MUT};text-decoration:line-through` : ""}`;
      el.textContent = txt;
      a.$(".incoming").appendChild(el);
      if (!a.reduced) el.animate([{ opacity: 0, transform: "translateX(20px)" }, { opacity: 1, transform: "none" }], { duration: 300 });
    });
    ping(500, "New order #1061", false);
    ping(1100, "New order #1062", false);
    a.at(1800, ".hold", [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { dur: 900, ease: "linear" });
    a.at(1800, ".cap", [{ transform: "translateY(0)" }, { transform: "translateY(5px)" }], { dur: 200, fill: "forwards" });
    a.call(2700, () => set(true));
    a.at(2700, ".cap", [{ transform: "translateY(5px)" }, { transform: "translateY(0)" }], { dur: 200, ease: SNAP });
    ping(3300, "Blocked · Johar Town", true);
    a.end(4000);
    a.tapOn(".bt", () => set(!paused), { asSeen: true });
  },
};
