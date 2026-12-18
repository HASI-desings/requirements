// ════════════════════════════════════════════════════════════
//  Chapter 2: Rider App scenes (Android phone, night theme)
// ════════════════════════════════════════════════════════════

import { food, ic, av, bike, mapSvg, ring, stars, EASE, SNAP, INOUT, rs } from "./scene-kit.js";

export const RIDER = {};
const S = RIDER;

const head = (title, right = "") => `<div class="k-top"><div class="center" style="width:32px;height:32px;border-radius:10px;background:#FFC24B;color:#1A1408">${ic("bike")}</div><div class="ttl">${title}</div><span class="sp"></span>${right}</div>`;
const card = (inner, style = "", cls = "") => `<div class="k-card ${cls}" style="padding:12px;${style}">${inner}</div>`;
const miniCustomer = (cls, style, inner) => `<div class="mini-phone ${cls}" style="${style}"><div class="in" style="padding:18px 8px 8px;font-size:10px;color:#1E1910">${inner}</div></div>`;

// r01 · Secure Rider Login ───────────────────────────────────
S.r01 = {
  build(a) {
    a.html(`
    <div class="k-app rider">
      ${head("Rider login", `<span class="amber">${ic("shield")}</span>`)}
      ${card(`<div class="muted" style="font-size:10px;font-weight:800;letter-spacing:.08em">ADDED BY YOUR MANAGER</div>
        <div class="row" style="gap:10px;margin-top:8px">${av(4)}<div><b class="nm" style="font-size:14px"></b><div class="muted id" style="font-size:11.5px"></div></div><span class="sp"></span><span class="k-tag add" style="background:#3DDC97;color:#0D2221;opacity:0">Added</span></div>`, "", "mgr")}
      <div class="col" style="gap:8px;margin-top:4px">
        <div class="k-input" style="background:#163432;color:#ECF3EC;box-shadow:inset 0 0 0 1.5px #2D5753"><span class="muted">Rider ID</span><span class="rid"></span></div>
        <div class="k-input" style="background:#163432;color:#ECF3EC;box-shadow:inset 0 0 0 1.5px #2D5753"><span class="muted">PIN</span><span class="pin" style="letter-spacing:4px"></span></div>
        <div class="k-btn amber sg" style="color:#1A1408">Sign in</div>
      </div>
      <div class="muted" style="font-size:10px;font-weight:800;letter-spacing:.08em;margin-top:6px">SIGN-IN ATTEMPTS</div>
      <div class="row l1" style="gap:10px;padding:10px;border-radius:12px;background:rgba(61,220,151,.12);opacity:0"><span class="center" style="width:28px;height:28px;border-radius:50%;background:#3DDC97;color:#0D2221">${ic("check")}</span><div><b>Bilal Ahmed · 0417</b><div class="muted" style="font-size:11px">Signed in</div></div></div>
      <div class="row l2" style="gap:10px;padding:10px;border-radius:12px;background:rgba(255,107,91,.14);opacity:0"><span class="center" style="width:28px;height:28px;border-radius:50%;background:#FF6B5B;color:#fff">${ic("x")}</span><div><b>Unknown · 0999</b><div style="font-size:11px;color:#FFB4A9">Not on your rider list. Refused.</div></div></div>
    </div>`);
    a.$(".mgr .av").style.cssText = "width:42px;height:42px";
    let t = a.type(300, ".nm", "Bilal Ahmed", { cps: 18 });
    t = a.type(t, ".id", "Rider ID 0417 · PIN set", { cps: 30 });
    a.pop(t + 100, ".add");
    t = a.type(t + 500, ".rid", "0417", { cps: 10 });
    t = a.type(t + 100, ".pin", "••••", { cps: 10 });
    a.press(t + 200, ".sg");
    a.show(t + 400, ".l1", { from: "translateX(-14px)" });
    a.text(t + 1000, ".rid", ""); a.text(t + 1000, ".pin", "");
    let t2 = a.type(t + 1100, ".rid", "0999", { cps: 10 });
    t2 = a.type(t2 + 100, ".pin", "••••", { cps: 10 });
    a.press(t2 + 200, ".sg");
    a.show(t2 + 400, ".l2", { from: "translateX(-14px)" });
    a.at(t2 + 500, ".l2", [{ transform: "translateX(0)" }, { transform: "translateX(-6px)" }, { transform: "translateX(6px)" }, { transform: "none" }], { dur: 300 });
  },
};

// r02 · Online and Offline Switch (interactive) ──────────────
S.r02 = {
  try: "tap the switch",
  build(a) {
    a.hint("tap the switch");
    a.html(`
    <div class="k-app rider" style="padding:0">
      <div class="street abs" style="left:0;right:0;top:0;height:300px;background:#071918;overflow:hidden">
        ${[[20, 110, 60], [90, 80, 80], [180, 120, 50], [222, 90, 70]].map(([x, y, w], i) => `<div class="abs" style="left:${x}px;top:${y}px;width:${w}px;height:${300 - y}px;background:#0F2B2A"><div class="win w${i}" style="position:absolute;inset:14px 10px auto;height:50px;background:repeating-linear-gradient(90deg,#FFC24B 0 10px,transparent 10px 18px);opacity:.08"></div></div>`).join("")}
        ${[50, 160, 250].map((x, i) => `<div class="abs" style="left:${x}px;top:120px;width:4px;height:180px;background:#2C4A47"></div><div class="lamp lp${i} abs" style="left:${x - 8}px;top:116px;width:20px;height:8px;border-radius:4px;background:#2C4A47"></div><div class="cone cn${i} abs" style="left:${x - 50}px;top:124px;width:104px;height:176px;background:linear-gradient(180deg,rgba(255,194,75,.45),rgba(255,194,75,0));clip-path:polygon(40% 0,60% 0,100% 100%,0 100%);opacity:0"></div>`).join("")}
        <div class="abs" style="left:0;right:0;bottom:0;height:30px;background:#05100F"></div>
        ${[[60, 220], [200, 200], [140, 250]].map(([x, y], i) => `<div class="op op${i} abs" style="left:${x}px;top:${y}px;opacity:0"><svg viewBox="0 0 28 36" width="24" height="31" style="--pin:#FFC24B"><use href="#i-mappin"/></svg></div>`).join("")}
      </div>
      <div class="abs col" style="left:0;right:0;top:280px;bottom:0;background:#0D2221;border-radius:22px 22px 0 0;padding:22px 18px;gap:14px;align-items:center;text-align:center">
        <div class="disp st" style="font-size:26px">You're offline</div>
        <div class="muted sub">Go online to get orders</div>
        <div class="sw" data-nodrag style="width:150px;height:72px;border-radius:36px;background:#24423F;position:relative;cursor:pointer;transition:background-color .3s">
          <div class="kn abs center" style="left:6px;top:6px;width:60px;height:60px;border-radius:50%;background:#ECF3EC;color:#0D2221;transition:transform .35s cubic-bezier(.3,1.4,.5,1)">${ic("power")}</div>
        </div>
        <div class="near k-tag" style="background:#FFC24B;color:#1A1408;height:26px;font-size:11px;opacity:0">3 orders near you</div>
      </div>
    </div>`);
    let on = false;
    const set = (v) => {
      on = v;
      a.$(".sw").style.background = on ? "#3DDC97" : "#24423F";
      a.$(".kn").style.transform = on ? "translateX(78px)" : "none";
      a.$(".st").textContent = on ? "You're online" : "You're offline";
      a.$(".sub").textContent = on ? "Orders will ring on this phone" : "Go online to get orders";
      a.$$(".cone, .op, .near").forEach((el, i) => { el.style.transition = a.reduced ? "none" : `opacity .4s ${i * 0.08}s`; el.style.opacity = on ? 1 : 0; });
      a.$$(".win").forEach((el) => { el.style.transition = "opacity .5s"; el.style.opacity = on ? 1 : 0.08; });
      a.$$(".lamp").forEach((el) => (el.style.background = on ? "#FFC24B" : "#2C4A47"));
    };
    a.press(1000, ".sw");
    a.call(1000, () => set(true));
    a.end(2200);
    a.tapOn(".sw", () => set(!on), { asSeen: true });
  },
};

// r03 · New Order Alert ──────────────────────────────────────
S.r03 = {
  build(a) {
    a.html(`
    <div class="k-app rider shake" style="padding-top:40px;align-items:center;text-align:center;gap:12px">
      <div style="position:relative;width:110px;height:110px;margin-top:20px" class="center">
        ${[0, 1, 2].map((i) => `<span class="wv wv${i} abs" style="inset:0;border-radius:50%;border:3px solid #FFC24B"></span>`).join("")}
        <span class="bell center" style="width:84px;height:84px;border-radius:50%;background:#FFC24B;color:#1A1408"><svg viewBox="0 0 24 24" width="44" height="44"><use href="#i-bell"/></svg></span>
      </div>
      <div class="disp" style="font-size:28px">New order!</div>
      ${card(`<div class="row" style="justify-content:space-between"><b style="font-size:13px">Order #1042</b><b class="amber">Rs. 1,850 cash</b></div><div class="row" style="gap:8px;margin-top:8px;text-align:left">${ic("pin")}<div><b>Johar Town, Block G</b><div class="muted" style="font-size:11.5px">2.4 km · 3 items</div></div></div>`, "width:100%;text-align:left")}
      <div style="position:relative;width:70px;height:70px"><svg viewBox="0 0 70 70" width="70" height="70"><circle cx="35" cy="35" r="30" fill="none" stroke="#24423F" stroke-width="6"/><circle class="cd" cx="35" cy="35" r="30" fill="none" stroke="#FFC24B" stroke-width="6" pathLength="1" stroke-dasharray="1" stroke-dashoffset="0" stroke-linecap="round" transform="rotate(-90 35 35)"/></svg><b class="abs center sec disp" style="inset:0;font-size:22px">15</b></div>
      <div class="row" style="gap:10px;width:100%;margin-top:auto"><span class="k-btn ghost" style="flex:1">Reject</span><span class="k-btn acc" style="flex:1.4;background:#3DDC97;color:#0D2221">Accept</span></div>
      <div class="okv abs center" style="inset:0;background:#0D2221;opacity:0;gap:12px"><span class="center" style="width:84px;height:84px;border-radius:50%;background:#3DDC97;color:#0D2221"><svg viewBox="0 0 24 24" width="44" height="44"><use href="#i-check"/></svg></span><div class="disp" style="font-size:26px">Accepted</div><div class="muted">Head to the restaurant</div></div>
    </div>`);
    [0, 1, 2].forEach((i) => a.loop(i * 330, `.wv${i}`, [{ transform: "scale(.8)", opacity: .9 }, { transform: "scale(1.6)", opacity: 0 }], { dur: 1000 }));
    a.at(100, ".shake", [{ transform: "none" }, { transform: "translateX(-4px) rotate(-.6deg)" }, { transform: "translateX(4px) rotate(.6deg)" }, { transform: "none" }], { dur: 180, iter: 8 });
    a.loop(100, ".bell", [{ transform: "rotate(-12deg)" }, { transform: "rotate(12deg)" }], { dur: 120, dir: "alternate" });
    a.at(200, ".cd", [{ strokeDashoffset: 0 }, { strokeDashoffset: 0.6 }], { dur: 2800, ease: "linear" });
    a.count(200, ".sec", 15, 9, { dur: 2800 });
    a.press(3200, ".acc");
    a.at(3400, ".okv", [{ opacity: 0 }, { opacity: 1 }], { dur: 300 });
  },
};

// r04 · Order Details ────────────────────────────────────────
S.r04 = {
  build(a) {
    const sec = (cls, inner) => `<div class="fold ${cls}" style="padding:12px 14px;border-bottom:1.5px dashed #CFC5B4;transform-origin:top;opacity:0">${inner}</div>`;
    a.html(`
    <div class="k-app rider">
      ${head("Order #1042")}
      <div class="slip" style="background:#FBF9F2;color:#24211C;font-family:var(--f-mono);font-size:12px;border-radius:4px;position:relative">
        ${sec("f0", `<b style="font-size:11px;letter-spacing:.08em">ITEMS</b><div style="margin-top:6px">2 × Zinger Burger</div><div>1 × Masala Fries</div><div>2 × Cold Drink</div>`)}
        ${sec("f1", `<b style="font-size:11px;letter-spacing:.08em">DELIVER TO</b><div style="margin-top:6px;font-family:var(--f-body);font-weight:700;font-size:14px">Ayesha Khan</div><div style="font-family:var(--f-body)">House 12, Block G, Johar Town</div><div style="font-family:var(--f-body);color:#A72A14;font-weight:700;margin-top:4px">"Black gate. Call when outside."</div>`)}
        ${sec("f2", `<b style="font-size:11px;letter-spacing:.08em">COLLECT FROM CUSTOMER</b><div class="amt" style="margin-top:6px;position:relative;display:inline-block"><span class="mk abs" style="left:-4px;right:-4px;top:6px;bottom:2px;background:#FFC24B;transform-origin:left;transform:scaleX(0)"></span><b style="position:relative;font-family:var(--f-display);font-size:30px">Rs. 1,850</b></div><div style="margin-top:2px">Cash on delivery</div>`)}
      </div>
      <div class="row" style="gap:8px;margin-top:auto"><span class="k-btn ghost" style="flex:1">${ic("phone")} Call</span><span class="k-btn amber" style="flex:1.4;color:#1A1408">${ic("nav")} Navigate</span></div>
    </div>`);
    ["f0", "f1", "f2"].forEach((c, i) => a.at(300 + i * 600, `.${c}`, [{ opacity: 0, transform: "perspective(400px) rotateX(-80deg)" }, { opacity: 1, transform: "none" }], { dur: 550, ease: EASE }));
    a.at(2200, ".mk", [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], { dur: 500, ease: INOUT });
    a.at(2700, ".amt", [{ transform: "scale(1)" }, { transform: "scale(1.08)" }, { transform: "scale(1)" }], { dur: 400, ease: SNAP });
  },
};

// r05 · Map Navigation ───────────────────────────────────────
S.r05 = {
  build(a) {
    const R = "M60 320 H200 V200 H330 V120";
    a.html(`
    <div class="k-app rider">
      ${head("Order #1042")}
      ${card(`<b>Ayesha Khan</b><div class="muted">House 12, Block G, Johar Town · 2.4 km</div>`)}
      <div class="k-btn amber nav" style="color:#1A1408;height:50px">${ic("nav")} Navigate</div>
      <div class="mapv abs" style="inset:0;opacity:0;overflow:hidden;background:#0F2B2A">
        <div class="abs" style="left:-60px;top:60px;width:400px;height:400px">${mapSvg("0 0 400 400", `<path class="k-route rt draw" pathLength="1" d="${R}" style="stroke:#4EA8FF;stroke-width:8"/><circle cx="60" cy="320" r="9" fill="#FFC24B" stroke="#0D2221" stroke-width="3"/><g style="transform:translate(330px,120px)"><use href="#i-mappin" x="-14" y="-34" width="28" height="36"/></g>`, "night")}</div>
        <div class="turn abs row" style="left:12px;right:12px;top:40px;padding:12px;gap:12px;border-radius:16px;background:#1E6F4A;color:#fff;opacity:0"><svg viewBox="0 0 24 24" width="40" height="40"><path d="M7 20V11h9M12 6l5 5-5 5" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg><div><b class="disp" style="font-size:20px">300 m</b><div style="font-weight:600">Turn right onto Canal Road</div></div></div>
        <div class="abs row" style="left:12px;right:12px;bottom:14px;padding:10px 12px;border-radius:14px;background:#163432;justify-content:space-between"><b>9 min · 2.4 km</b><span class="muted" style="font-size:11px">Google Maps</span></div>
      </div>
    </div>`);
    a.press(700, ".nav");
    a.at(900, ".mapv", [{ opacity: 0, transform: "scale(1.04)" }, { opacity: 1, transform: "none" }], { dur: 350 });
    a.draw(1300, ".rt", { dur: 1400 });
    a.at(2600, ".turn", [{ opacity: 0, transform: "translateY(-20px)" }, { opacity: 1, transform: "none" }], { dur: 400, ease: SNAP });
    a.at(3000, ".turn svg", [{ transform: "translateX(0)" }, { transform: "translateX(4px)" }], { dur: 500, iter: 4, dir: "alternate" });
  },
};

// r06 · Background GPS ───────────────────────────────────────
S.r06 = {
  build(a) {
    const R = "M60 320 H200 V200 H330 V120";
    a.html(`
    <div class="k-app rider" style="padding:0">
      <div class="abs" style="left:-60px;top:0;width:400px;height:400px">${mapSvg("0 0 400 400", `<path class="k-route" d="${R}" style="stroke:#4EA8FF;opacity:.5"/><path class="rp" d="${R}" fill="none"/><g class="me" style="transform:translate(60px,320px)"><circle r="16" fill="rgba(78,168,255,.25)"/><circle r="8" fill="#4EA8FF" stroke="#fff" stroke-width="3"/></g>`, "night")}</div>
      <div class="lockv abs" style="inset:0;background:#000;opacity:0">
        <div class="abs center" style="left:0;right:0;top:100px;color:#ECF3EC;opacity:.85"><svg viewBox="0 0 24 24" width="30" height="30"><use href="#i-lock"/></svg><div class="disp" style="font-size:58px;font-weight:500;margin-top:6px">9:04</div><div class="muted">Screen locked</div></div>
        <div class="abs row" style="left:20px;right:20px;top:280px;gap:8px;padding:10px;border-radius:14px;background:#122;color:#ECF3EC;font-size:12px"><span class="liv" style="width:10px;height:10px;border-radius:50%;background:#3DDC97"></span>Sharing location with ${a.esc(a.restaurant)}</div>
      </div>
      <div class="ctrl abs" style="left:12px;right:12px;bottom:14px;height:170px;border-radius:14px;overflow:hidden;box-shadow:0 0 0 3px #F2C14E;opacity:0">
        <div class="abs" style="left:0;right:0;top:0;height:22px;background:#1C2320;color:#F2C14E;font-size:10px;font-weight:800;letter-spacing:.06em;display:flex;align-items:center;padding:0 8px;z-index:2">YOUR CONTROL SYSTEM · LIVE</div>
        <div class="abs" style="left:-30px;top:-80px;width:330px;height:330px">${mapSvg("0 0 400 400", `<path class="k-route" d="${R}" style="opacity:.5"/><path class="rp2" d="${R}" fill="none"/><g class="me2" style="transform:translate(60px,320px)"><use href="#biketop" x="-14" y="-14" width="28" height="28"/></g>`)}</div>
      </div>
    </div>`);
    a.follow(200, ".me", ".rp", { dur: 1400, to: 0.3, linear: true });
    a.at(1500, ".lockv", [{ opacity: 0 }, { opacity: 1 }], { dur: 500 });
    a.show(2100, ".ctrl", { from: "translateY(30px)" });
    a.loop(2000, ".liv", [{ opacity: 1 }, { opacity: .3 }], { dur: 600, dir: "alternate" });
    a.follow(2300, ".me2", ".rp2", { dur: 3600, from: 0.3, to: 1, linear: true });
  },
};

// r07 · Delivery Status Buttons ──────────────────────────────
S.r07 = {
  build(a) {
    const b = [["Picked up", "bag"], ["Arrived", "pin"], ["Delivered", "check"]];
    const msgs = ["Your rider picked up your order", "Your rider has arrived", "Delivered. Enjoy your meal!"];
    a.html(`
    <div class="k-app rider">
      ${head("Order #1042")}
      <div class="col" style="gap:10px">${b.map(([n, i], k) => `<div class="k-btn ghost bt bt${k}" style="height:60px;font-size:17px;justify-content:flex-start;padding:0 16px;gap:12px"><span class="num center" style="width:32px;height:32px;border-radius:50%;background:#24423F;font-weight:800">${k + 1}</span>${n}</div>`).join("")}</div>
      <div class="muted" style="font-size:10px;font-weight:800;letter-spacing:.08em;margin-top:8px">THE CUSTOMER SEES</div>
      <div class="k-notif cn" style="position:relative;left:auto;right:auto;background:#FFF8EC;color:#1E1910"><div class="ico">${a.esc(a.restaurant).slice(0, 1)}</div><div><div class="t">${a.esc(a.restaurant)} <small>now</small></div><p class="cm">Your order is being prepared</p></div></div>
    </div>`);
    b.forEach((_, k) => {
      const t = 700 + k * 1300;
      a.press(t, `.bt${k}`);
      a.at(t, `.bt${k}`, [{ background: "#163432", color: "#ECF3EC" }, { background: "#3DDC97", color: "#0D2221" }], { dur: 250 });
      a.htmlAt(t, `.bt${k} .num`, ic("check"));
      a.text(t + 300, ".cm", msgs[k]);
      a.at(t + 300, ".cn", [{ transform: "scale(.96)", opacity: .6 }, { transform: "scale(1)", opacity: 1 }], { dur: 350, ease: SNAP });
    });
  },
};

// r08 · Call Customer ────────────────────────────────────────
S.r08 = {
  build(a) {
    a.html(`
    <div class="k-app rider" style="padding:0">
      <svg class="abs" viewBox="0 0 280 300" style="left:0;top:0;width:280px;height:300px">
        <rect width="280" height="300" fill="#071918"/><rect x="0" y="60" width="280" height="200" fill="#163432"/>
        <rect x="70" y="110" width="140" height="150" fill="#0F2B2A"/>${Array.from({ length: 9 }, (_, i) => `<rect x="${78 + i * 15}" y="118" width="6" height="142" fill="#2D5753"/>`).join("")}<rect x="70" y="104" width="140" height="10" fill="#2D5753"/>
        <text x="140" y="96" text-anchor="middle" font-size="12" font-weight="800" fill="#FFC24B" font-family="Instrument Sans">HOUSE 12</text>
        <rect x="0" y="260" width="280" height="40" fill="#05100F"/><use href="#bike" x="166" y="196" width="110" height="82"/>
      </svg>
      <div class="abs col" style="left:0;right:0;top:280px;bottom:0;background:#0D2221;border-radius:22px 22px 0 0;padding:18px 16px;gap:10px">
        ${card(`<div class="row" style="gap:10px">${av(2)}<div><b style="font-size:15px">Ayesha Khan</b><div class="muted">House 12, Block G</div></div></div>`)}
        <div class="k-btn call" style="background:#3DDC97;color:#0D2221;height:52px;font-size:16px">${ic("phone")} Call customer</div>
      </div>
      ${miniCustomer("cust", "right:8px;top:56px;opacity:0;width:96px;height:176px", `<div class="center" style="gap:6px;height:100%;text-align:center"><div class="rg" style="position:relative">${av(4)}<span class="rw abs" style="inset:-6px;border-radius:50%;border:2px solid #2E8B57"></span></div><b style="font-size:11px">Your rider</b><span class="muted">calling…</span><span class="center" style="width:30px;height:30px;border-radius:50%;background:#2E8B57;color:#fff;margin-top:10px">${ic("phone")}</span></div>`)}
    </div>`);
    a.press(1000, ".call");
    a.at(1200, ".cust", [{ opacity: 0, transform: "translateY(20px) scale(.9)" }, { opacity: 1, transform: "none" }], { dur: 400, ease: SNAP });
    a.at(1600, ".cust", [{ transform: "rotate(0)" }, { transform: "rotate(-4deg)" }, { transform: "rotate(4deg)" }, { transform: "rotate(0)" }], { dur: 200, iter: 8 });
    a.loop(1600, ".rw", [{ transform: "scale(1)", opacity: 1 }, { transform: "scale(1.5)", opacity: 0 }], { dur: 900 });
  },
};

// r09 · Cash Collection Record ───────────────────────────────
S.r09 = {
  build(a) {
    const orders = [["#1042", 1850], ["#1047", 1440], ["#1051", 1850]];
    a.html(`
    <div class="k-app rider">
      ${head("Cash in hand")}
      <div class="center" style="position:relative;height:190px">
        ${[0, 1, 2].map((i) => `<svg class="nt nt${i} abs" viewBox="0 0 80 40" style="left:${50 + i * 50}px;top:-10px;width:72px;height:36px;opacity:0"><use href="#note"/></svg>`).join("")}
        <svg viewBox="0 0 160 140" width="170" height="150" class="pouch"><path d="M30 40q50-24 100 0l12 80q-62 26-124 0z" fill="#7A4A1E" stroke="#2A1E14" stroke-width="3"/><path d="M30 40q50 16 100 0" fill="none" stroke="#2A1E14" stroke-width="3"/><path d="M40 48q40 12 80 0" stroke="#C99A5E" stroke-width="4" fill="none"/><circle cx="80" cy="84" r="16" fill="#FFC24B" stroke="#2A1E14" stroke-width="3"/><text x="80" y="89" text-anchor="middle" font-size="12" font-weight="900" fill="#2A1E14" font-family="Instrument Sans">Rs</text></svg>
      </div>
      ${card(`<div class="muted" style="font-size:10px;font-weight:800;letter-spacing:.08em">CASH YOU ARE HOLDING</div><div class="disp" style="font-size:38px;margin-top:4px;color:#FFC24B">Rs. <span class="tot">0</span></div>`)}
      ${orders.map(([id, v], i) => `<div class="row o o${i}" style="justify-content:space-between;padding:8px 4px;border-bottom:1px solid #24423F;opacity:0"><span>${id} · Cash collected</span><b>${rs(v)}</b></div>`).join("")}
    </div>`);
    let tot = 0;
    orders.forEach(([, v], i) => {
      const t = 400 + i * 1300;
      a.at(t, `.nt${i}`, [{ opacity: 1, transform: "translateY(0) rotate(-10deg)" }, { opacity: 1, transform: `translate(${30 - i * 50}px,110px) rotate(20deg) scale(.6)`, offset: .85 }, { opacity: 0, transform: `translate(${30 - i * 50}px,120px) scale(.4)` }], { dur: 700, ease: "cubic-bezier(.5,0,.6,1)" });
      a.at(t + 650, ".pouch", [{ transform: "scale(1)" }, { transform: "scale(1.08,.94)" }, { transform: "scale(1)" }], { dur: 300, ease: SNAP });
      a.count(t + 650, ".tot", tot, tot + v, { dur: 500 });
      a.show(t + 650, `.o${i}`);
      tot += v;
    });
  },
};

// r10 · Delivery History and Earnings ────────────────────────
S.r10 = {
  build(a) {
    const rows = [["9:18 PM", "Johar Town", 180], ["8:40 PM", "Faisal Town", 150], ["8:05 PM", "Model Town", 200], ["7:31 PM", "Gulberg III", 220], ["6:52 PM", "Johar Town", 180], ["6:20 PM", "Canal View", 150]];
    const week = [40, 62, 55, 80, 70, 95, 60];
    a.html(`
    <div class="k-app rider">
      ${head("Today")}
      ${card(`<div class="row" style="align-items:flex-end;justify-content:space-between"><div><div class="muted" style="font-size:10px;font-weight:800;letter-spacing:.08em">YOU EARNED</div><div class="disp" style="font-size:30px;color:#FFC24B;white-space:nowrap">Rs. <span class="earn">0</span></div><div class="muted"><span class="cnt">0</span> deliveries</div></div>
        <div class="row" style="align-items:flex-end;gap:4px;height:60px">${week.map((h, i) => `<span class="wb wb${i}" style="width:9px;height:${h * 0.6}px;border-radius:3px;background:${i === 5 ? "#FFC24B" : "#2D5753"};transform-origin:bottom;transform:scaleY(0)"></span>`).join("")}</div></div>`)}
      <div class="col" style="gap:0">${rows.map(([tm, ar, v], i) => `<div class="row r r${i}" style="gap:10px;padding:9px 2px;border-bottom:1px solid #24423F;opacity:0"><span class="center" style="width:26px;height:26px;border-radius:50%;background:rgba(61,220,151,.15);color:#3DDC97">${ic("check")}</span><div style="flex:1"><b>${ar}</b><div class="muted" style="font-size:11px">${tm}</div></div><b>+ ${rs(v)}</b></div>`).join("")}</div>
    </div>`);
    a.show(300, ".r", { stagger: 220, n: 6, from: "translateX(-12px)" });
    a.count(300, ".earn", 0, 1080, { dur: 1600 });
    a.count(300, ".cnt", 0, 6, { dur: 1600 });
    a.at(400, ".wb", [{ transform: "scaleY(0)" }, { transform: "scaleY(1)" }], { dur: 500, stagger: 90, n: 7, ease: SNAP });
  },
};

// r11 · Proof of Delivery ────────────────────────────────────
S.r11 = {
  build(a) {
    a.html(`
    <div class="k-app rider">
      ${head("Confirm delivery")}
      <div class="row" style="gap:10px;align-items:flex-start">${av(2)}<div class="k-bubble them say" style="background:#FFF8EC;color:#1E1910;opacity:0">My code is 4 8 2 7</div></div>
      <div class="row" style="gap:8px;justify-content:center">${[0, 1, 2, 3].map((i) => `<div class="ob ob${i} center disp" style="width:52px;height:58px;border-radius:12px;background:#163432;box-shadow:inset 0 0 0 2px #2D5753;font-size:26px"><span class="d${i}"></span></div>`).join("")}</div>
      <div class="match row" style="gap:8px;justify-content:center;color:#3DDC97;font-weight:800;opacity:0">${ic("check")} Code matches</div>
      <div class="camv k-card" style="position:relative;height:200px;padding:0;overflow:hidden;background:#3A2C1E">
        <svg viewBox="0 0 248 200" width="100%" height="200" style="display:block"><rect width="248" height="200" fill="#4A3A28"/><rect x="74" y="20" width="100" height="160" fill="#6B3A1E" stroke="#2A1E14" stroke-width="3"/><circle cx="160" cy="104" r="4" fill="#F2C14E"/><rect x="40" y="176" width="168" height="24" fill="#8A7A66"/><use href="#bag" x="92" y="118" width="64" height="64"/></svg>
        <div class="flash abs" style="inset:0;background:#fff;opacity:0"></div>
        <div class="rstamp abs" style="right:12px;top:12px;padding:6px 10px;border:3px solid #3DDC97;border-radius:8px;color:#3DDC97;font:800 14px var(--f-display);background:rgba(13,34,33,.85);transform:rotate(-8deg);opacity:0">DELIVERED 9:18 PM</div>
        <span class="shut abs" style="left:50%;bottom:10px;margin-left:-20px;width:40px;height:40px;border-radius:50%;background:#fff;box-shadow:0 0 0 4px rgba(255,255,255,.35)"></span>
      </div>
    </div>`);
    a.$(".k-app .av").style.cssText = "width:40px;height:40px";
    a.show(300, ".say", { from: "scale(.9)" });
    "4827".split("").forEach((d, i) => { a.text(1200 + i * 220, `.d${i}`, d); a.at(1200 + i * 220, `.ob${i}`, [{ transform: "scale(.85)" }, { transform: "none" }], { dur: 250, ease: SNAP }); });
    a.at(2200, ".ob0, .ob1, .ob2, .ob3", [{ boxShadow: "inset 0 0 0 2px #2D5753" }, { boxShadow: "inset 0 0 0 2px #3DDC97" }], { dur: 300 });
    a.show(2200, ".match");
    a.press(3200, ".shut");
    a.at(3300, ".flash", [{ opacity: .9 }, { opacity: 0 }], { dur: 400 });
    a.at(3600, ".rstamp", [{ opacity: 0, transform: "rotate(-8deg) scale(2)" }, { opacity: 1, transform: "rotate(-8deg) scale(1)" }], { dur: 350, ease: SNAP });
  },
};

// r12 · Multiple Orders per Trip ─────────────────────────────
S.r12 = {
  build(a) {
    const P = { A: [330, 120], B: [130, 330], C: [330, 330] };
    const messy = "M200 200 L330 120 L130 330 L330 330";
    const clean = "M200 200 L330 120 L330 330 L130 330";
    a.html(`
    <div class="k-app rider" style="padding:0">
      <div class="abs" style="left:-62px;top:20px;width:400px;height:400px">${mapSvg("0 0 400 400", `
        <path class="ms" d="${messy}" fill="none" stroke="#FF6B5B" stroke-width="5" stroke-dasharray="8 7" stroke-linecap="round" stroke-linejoin="round"/>
        <path class="cl draw" pathLength="1" d="${clean}" fill="none" stroke="#3DDC97" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="200" cy="200" r="10" fill="#FFC24B" stroke="#0D2221" stroke-width="3"/>
        ${Object.entries(P).map(([k, [x, y]], i) => `<g style="transform:translate(${x}px,${y}px)"><use href="#i-mappin" x="-14" y="-34" width="28" height="36"/><g class="lb lb${k}" style="opacity:0"><circle cx="16" cy="-34" r="11" fill="#3DDC97"/><text x="16" y="-30" text-anchor="middle" font-size="12" font-weight="900" fill="#0D2221" font-family="Instrument Sans">${k === "A" ? 1 : k === "C" ? 2 : 3}</text></g></g>`).join("")}`, "night")}</div>
      <div class="abs" style="left:12px;right:12px;top:40px">${card(`<b>3 orders on this trip</b><div class="muted">#1042, #1047, #1051</div>`)}</div>
      <div class="k-sheet" style="background:#0D2221;color:#ECF3EC">
        <div class="row" style="justify-content:space-between"><span class="muted">Trip distance</span><b class="disp dist" style="font-size:26px;color:#FF6B5B">9.8 km</b></div>
        <div class="k-btn amber opt" style="color:#1A1408;margin-top:10px">Best route</div>
      </div>
    </div>`);
    a.press(1300, ".opt");
    a.at(1500, ".ms", [{ opacity: 1 }, { opacity: 0 }], { dur: 400 });
    a.draw(1600, ".cl", { dur: 1200 });
    a.pop(2600, ".lbA"); a.pop(2750, ".lbC"); a.pop(2900, ".lbB");
    a.count(1600, ".dist", 9.8, 5.1, { dur: 1200, fmt: (n) => n.toFixed(1) + " km" });
    a.at(2800, ".dist", [{ color: "#FF6B5B" }, { color: "#3DDC97" }], { dur: 300 });
  },
};

// r13 · Failed Delivery Reasons ──────────────────────────────
S.r13 = {
  build(a) {
    const rs_ = ["Customer not home", "Wrong address", "Customer refused", "Phone not answered"];
    a.html(`
    <div class="k-app rider" style="padding:0">
      <svg class="abs" viewBox="0 0 280 240" style="left:0;top:0;width:280px;height:240px"><rect width="280" height="240" fill="#071918"/><rect x="40" y="50" width="200" height="190" fill="#143736"/><rect x="60" y="80" width="40" height="36" fill="#0A1F1E"/><rect x="180" y="80" width="40" height="36" fill="#0A1F1E"/><rect x="112" y="130" width="56" height="110" fill="#5A3A1E" stroke="#2A1E14" stroke-width="3"/><circle cx="158" cy="186" r="3" fill="#F2C14E"/><text x="140" y="44" text-anchor="middle" fill="#8FB0A7" font-size="11" font-weight="800" font-family="Instrument Sans">NO ANSWER</text></svg>
      <div class="sheet abs col" style="left:0;right:0;top:210px;bottom:0;background:#0D2221;border-radius:22px 22px 0 0;padding:18px 16px;gap:8px">
        <b class="disp" style="font-size:19px">Why couldn't you deliver?</b>
        ${rs_.map((r, i) => `<div class="row rr rr${i}" style="gap:10px;padding:10px 12px;border-radius:12px;background:#163432"><span class="rad" style="width:18px;height:18px;border-radius:50%;box-shadow:inset 0 0 0 2px #2D5753"></span><b style="font-weight:650">${r}</b></div>`).join("")}
        <div class="k-btn amber sub" style="color:#1A1408;margin-top:4px">Report</div>
      </div>
      <div class="sent abs" style="left:12px;right:12px;top:40px;opacity:0">
        <div class="k-notif" style="position:relative;left:auto;right:auto;background:#FFF8EC;color:#1E1910"><div class="ico" style="background:#1C2320;color:#F2C14E">${ic("bell")}</div><div><div class="t">Control System <small>now</small></div><p><b>Order #1042 not delivered.</b> Reason: Customer not home. Rider is returning.</p></div></div>
      </div>
    </div>`);
    a.press(900, ".rr0");
    a.at(900, ".rr0 .rad", [{ boxShadow: "inset 0 0 0 2px #2D5753" }, { boxShadow: "inset 0 0 0 6px #FFC24B" }], { dur: 200 });
    a.at(900, ".rr0", [{ background: "#163432" }, { background: "#24423F" }], { dur: 200 });
    a.press(1800, ".sub");
    a.at(2000, ".sent", [{ opacity: 0, transform: "translateY(-30px)" }, { opacity: 1, transform: "none" }], { dur: 450, ease: SNAP });
  },
};

// r14 · Shift and Attendance ─────────────────────────────────
S.r14 = {
  build(a) {
    const days = [["M", 7.5], ["T", 8], ["W", 6], ["T", 8], ["F", 5.7], ["S", 0], ["S", 0]];
    a.html(`
    <div class="k-app rider">
      ${head("My shift")}
      <div class="center" style="gap:8px;margin-top:4px">
        <div class="punch center" style="width:130px;height:130px;border-radius:50%;background:#3DDC97;color:#0D2221;box-shadow:0 0 0 10px rgba(61,220,151,.15);flex-direction:column;font-weight:900;font-size:16px">${ic("clock")}<span class="pl">Clock in</span></div>
        <div class="muted rstamp">Not on shift</div>
      </div>
      ${card(`<div class="row" style="justify-content:space-between"><span class="muted">Today</span><b class="hrs">0h 00m</b></div><div style="height:10px;border-radius:5px;background:#24423F;margin-top:8px;overflow:hidden"><div class="bar" style="height:100%;width:100%;background:#FFC24B;transform-origin:left;transform:scaleX(0)"></div></div>`)}
      ${card(`<div class="muted" style="font-size:10px;font-weight:800;letter-spacing:.08em">THIS WEEK</div><div class="row" style="justify-content:space-between;align-items:flex-end;height:90px;margin-top:8px">${days.map(([d, h], i) => `<div class="center" style="gap:4px"><span class="db db${i}" style="width:20px;height:${Math.max(4, h * 8)}px;border-radius:4px;background:${i === 4 ? "#FFC24B" : h ? "#2D5753" : "#1A3A38"};transform-origin:bottom;transform:scaleY(0)"></span><b style="font-size:11px">${d}</b></div>`).join("")}</div>`)}
    </div>`);
    a.press(600, ".punch");
    a.text(700, ".pl", "Clock out");
    a.text(700, ".rstamp", "Clocked in at 6:00 PM");
    a.at(700, ".punch", [{ background: "#3DDC97" }, { background: "#FF6B5B" }], { dur: 300 });
    a.at(900, ".bar", [{ transform: "scaleX(0)" }, { transform: "scaleX(.71)" }], { dur: 1800, ease: INOUT });
    a.count(900, ".hrs", 0, 340, { dur: 1800, fmt: (n) => `${Math.floor(n / 60)}h ${String(Math.round(n % 60)).padStart(2, "0")}m` });
    a.press(3000, ".punch");
    a.text(3100, ".pl", "Clock in");
    a.text(3100, ".rstamp", "6:00 PM – 11:40 PM · 5h 40m");
    a.at(3100, ".punch", [{ background: "#FF6B5B" }, { background: "#3DDC97" }], { dur: 300 });
    a.at(3300, ".db", [{ transform: "scaleY(0)" }, { transform: "scaleY(1)" }], { dur: 450, stagger: 100, n: 7, ease: SNAP });
  },
};

// r15 · End-of-Day Cash Settlement ───────────────────────────
S.r15 = {
  build(a) {
    a.html(`
    <div class="k-app rider">
      ${head("Settle cash")}
      <div style="position:relative;height:250px">
        <svg viewBox="0 0 248 250" width="248" height="250" style="display:block">
          <rect x="118" y="40" width="12" height="190" fill="#8FB0A7"/><rect x="74" y="226" width="100" height="12" rx="6" fill="#8FB0A7"/><circle cx="124" cy="40" r="10" fill="#FFC24B"/>
          <g class="beam" style="transform-origin:124px 40px;transform:rotate(-12deg)"><rect x="20" y="36" width="208" height="8" rx="4" fill="#ECF3EC"/></g>
          <g class="pl" style="transform:translateY(22px)"><path d="M28 40L10 120M28 40L46 120" stroke="#8FB0A7" stroke-width="2"/><path d="M0 120h56q-4 18-28 18T0 120z" fill="#ECF3EC"/><text x="28" y="160" text-anchor="middle" fill="#8FB0A7" font-size="10" font-weight="800" font-family="Instrument Sans">EXPECTED</text><use href="#note" x="6" y="100" width="44" height="22"/><use href="#note" x="6" y="92" width="44" height="22"/></g>
          <g class="pr" style="transform:translateY(-22px)"><path d="M220 40L202 120M220 40L238 120" stroke="#8FB0A7" stroke-width="2"/><path d="M192 120h56q-4 18-28 18t-28-18z" fill="#ECF3EC"/><text x="220" y="160" text-anchor="middle" fill="#8FB0A7" font-size="10" font-weight="800" font-family="Instrument Sans">RECEIVED</text><use class="n1" href="#note" x="198" y="100" width="44" height="22" opacity="0"/><use class="n2" href="#note" x="198" y="92" width="44" height="22" opacity="0"/></g>
        </svg>
        <div class="rstamp abs disp" style="left:50%;top:150px;margin-left:-62px;width:124px;text-align:center;padding:6px;border:4px solid #3DDC97;border-radius:10px;color:#3DDC97;font-size:22px;transform:rotate(-8deg);background:rgba(13,34,33,.9);opacity:0">SETTLED</div>
      </div>
      ${card(`<div class="row" style="justify-content:space-between"><span class="muted">Expected</span><b>Rs. 12,450</b></div><div class="row" style="justify-content:space-between;margin-top:6px"><span class="muted">Received</span><b class="rcv" style="color:#FFC24B">Rs. 0</b></div>`)}
    </div>`);
    a.at(600, ".n1", [{ opacity: 0, transform: "translateY(-80px)" }, { opacity: 1, transform: "none" }], { dur: 500, ease: SNAP });
    a.count(800, ".rcv", 0, 7000, { dur: 400, fmt: (n) => rs(n) });
    a.at(800, ".beam", [{ transform: "rotate(-12deg)" }, { transform: "rotate(-5deg)" }], { dur: 500, ease: SNAP });
    a.at(800, ".pl", [{ transform: "translateY(22px)" }, { transform: "translateY(9px)" }], { dur: 500, ease: SNAP });
    a.at(800, ".pr", [{ transform: "translateY(-22px)" }, { transform: "translateY(-9px)" }], { dur: 500, ease: SNAP });
    a.at(1700, ".n2", [{ opacity: 0, transform: "translateY(-80px)" }, { opacity: 1, transform: "none" }], { dur: 500, ease: SNAP });
    a.count(1900, ".rcv", 7000, 12450, { dur: 400, fmt: (n) => rs(n) });
    a.at(1900, ".beam", [{ transform: "rotate(-5deg)" }, { transform: "rotate(3deg)" }, { transform: "rotate(0deg)" }], { dur: 900, ease: SNAP });
    a.at(1900, ".pl", [{ transform: "translateY(9px)" }, { transform: "translateY(-5px)" }, { transform: "translateY(0)" }], { dur: 900, ease: SNAP });
    a.at(1900, ".pr", [{ transform: "translateY(-9px)" }, { transform: "translateY(5px)" }, { transform: "translateY(0)" }], { dur: 900, ease: SNAP });
    a.at(2400, ".rcv", [{ color: "#FFC24B" }, { color: "#3DDC97" }], { dur: 300 });
    a.at(2900, ".rstamp", [{ opacity: 0, transform: "rotate(-8deg) scale(2)" }, { opacity: 1, transform: "rotate(-8deg) scale(1)" }], { dur: 350, ease: SNAP });
  },
};

// r16 · Offline Mode ─────────────────────────────────────────
S.r16 = {
  build(a) {
    a.html(`
    <div class="k-app rider">
      ${head("Order #1042", `<span class="sig row" style="gap:2px;align-items:flex-end;height:20px">${[6, 10, 14, 18].map((h, i) => `<i class="sb sb${i}" style="width:5px;height:${h}px;border-radius:2px;background:#ECF3EC"></i>`).join("")}</span>`)}
      <div class="ban row" style="gap:10px;padding:10px 12px;border-radius:12px;background:#24423F;opacity:0"><svg viewBox="0 0 24 24" width="22" height="22"><path d="M3 3l18 18M8.5 8.5A6 6 0 0118 12M5 12a9 9 0 013-6M12 18h.01" fill="none" stroke="#FFC24B" stroke-width="2.4" stroke-linecap="round"/></svg><div><b class="bt">No signal</b><div class="muted bs" style="font-size:11.5px">Keep working. We'll save everything on your phone.</div></div></div>
      ${card(`<b>Ayesha Khan</b><div class="muted">House 12, Block G, Johar Town</div>`)}
      <div class="k-btn dl" style="background:#3DDC97;color:#0D2221;height:56px;font-size:16px">${ic("check")} Delivered</div>
      <div class="q row" style="gap:10px;padding:12px;border-radius:12px;background:#163432;opacity:0"><span class="qi center" style="width:30px;height:30px;border-radius:50%;background:#FFC24B;color:#1A1408">${ic("clock")}</span><div style="flex:1"><b class="qt">Saved on your phone</b><div class="muted qs" style="font-size:11.5px">1 update waiting to send</div></div><span class="k-badge qb" style="background:#FFC24B;color:#1A1408">1</span></div>
    </div>`);
    [3, 2, 1, 0].forEach((i, k) => a.at(400 + k * 180, `.sb${i}`, [{ opacity: 1 }, { opacity: .15 }], { dur: 200 }));
    a.show(1100, ".ban");
    a.press(2000, ".dl");
    a.show(2200, ".q");
    [0, 1, 2, 3].forEach((i) => a.at(3500 + i * 150, `.sb${i}`, [{ opacity: .15 }, { opacity: 1 }], { dur: 200 }));
    a.text(3700, ".bt", "Back online"); a.text(3700, ".bs", "Sending your saved updates…");
    a.at(3900, ".qi", [{ transform: "rotate(0)" }, { transform: "rotate(360deg)" }], { dur: 700, iter: 1 });
    a.htmlAt(4600, ".qi", ic("check"));
    a.at(4600, ".qi", [{ background: "#FFC24B" }, { background: "#3DDC97" }], { dur: 200 });
    a.text(4600, ".qt", "Synced"); a.text(4600, ".qs", "The restaurant and customer are updated");
    a.at(4600, ".qb", [{ opacity: 1, transform: "scale(1)" }, { opacity: 0, transform: "scale(0)" }], { dur: 250 });
    a.at(4800, ".ban", [{ opacity: 1 }, { opacity: 0 }], { dur: 400, delay: 400 });
  },
};

// r17 · Ratings and Performance ──────────────────────────────
S.r17 = {
  build(a) {
    a.html(`
    <div class="k-app rider">
      ${head("Performance")}
      ${card(`<div class="row" style="gap:12px">${av(4)}<div><b style="font-size:16px">Bilal Ahmed</b><div class="muted">December · 312 deliveries</div></div></div>`)}
      ${card(`<div class="muted" style="font-size:10px;font-weight:800;letter-spacing:.08em">AVERAGE DELIVERY TIME</div>
        <div style="position:relative;height:150px;margin-top:6px"><svg viewBox="0 0 220 120" width="100%" height="120"><path d="M20 110A90 90 0 01200 110" fill="none" stroke="#24423F" stroke-width="16"/><path d="M20 110A90 90 0 0158 36" fill="none" stroke="#3DDC97" stroke-width="16"/><path d="M58 36A90 90 0 01162 36" fill="none" stroke="#FFC24B" stroke-width="16"/><path d="M162 36A90 90 0 01200 110" fill="none" stroke="#FF6B5B" stroke-width="16"/><g class="needle" style="transform-origin:110px 110px;transform:rotate(-90deg)"><path d="M110 110L110 34" stroke="#ECF3EC" stroke-width="5" stroke-linecap="round"/></g><circle cx="110" cy="110" r="9" fill="#ECF3EC"/></svg><b class="abs disp" style="left:0;right:0;bottom:0;text-align:center;font-size:22px"><span class="mins">0</span> min</b></div>`)}
      <div class="row" style="gap:10px">
        ${card(`<div class="muted" style="font-size:10px;font-weight:800;letter-spacing:.08em">RATING</div><div class="disp" style="font-size:28px;color:#FFC24B"><span class="rt">0.0</span></div>${stars(5, "rs")}`, "flex:1")}
        ${card(`<div class="muted" style="font-size:10px;font-weight:800;letter-spacing:.08em">ON TIME</div><div style="position:relative;width:70px;height:70px;margin-top:4px"><svg viewBox="0 0 70 70" width="70" height="70"><circle cx="35" cy="35" r="28" fill="none" stroke="#24423F" stroke-width="8"/><circle class="ot" cx="35" cy="35" r="28" fill="none" stroke="#3DDC97" stroke-width="8" pathLength="100" stroke-dasharray="100" stroke-dashoffset="100" stroke-linecap="round" transform="rotate(-90 35 35)"/></svg><b class="abs center pc" style="inset:0">0%</b></div>`, "flex:1")}
      </div>
    </div>`);
    a.$(".k-card .av").style.cssText = "width:50px;height:50px";
    a.$$(".rs svg").forEach((s) => (s.style.cssText = "width:16px;height:16px"));
    a.at(400, ".needle", [{ transform: "rotate(-90deg)" }, { transform: "rotate(-40deg)" }], { dur: 1400, ease: SNAP });
    a.count(400, ".mins", 0, 24, { dur: 1400 });
    a.count(1200, ".rt", 0, 4.8, { dur: 1000, fmt: (n) => n.toFixed(1) });
    for (let i = 0; i < 5; i++) a.cls(1200 + i * 180, `.rs .s${i}`, "on");
    a.at(1600, ".ot", [{ strokeDashoffset: 100 }, { strokeDashoffset: 6 }], { dur: 1200, ease: INOUT });
    a.count(1600, ".pc", 0, 94, { dur: 1200, fmt: (n) => Math.round(n) + "%" });
  },
};
