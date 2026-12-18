// ════════════════════════════════════════════════════════════
//  Chapter 3: Website scenes (browser frame, 640 × 384)
// ════════════════════════════════════════════════════════════

import { food, ic, av, bike, burgerLayers, mapSvg, stars, qrSvg, EASE, SNAP, INOUT, rs } from "./scene-kit.js";

export const WEBSITE = {};
const S = WEBSITE;
const RED = "#C2321C", INK = "#1D1715", CREAM = "#FFF6EC";

const nav = (a, on = "", extra = "") => `<div class="nav"><span class="logo">${a.esc(a.restaurant)}</span>${["Menu", "About", "Gallery", "Contact"].map((n) => `<span class="nv nv-${n.toLowerCase()}" style="${n.toLowerCase() === on ? `color:${RED};box-shadow:inset 0 -2px 0 ${RED};height:46px;display:grid;place-items:center` : ""}">${n}</span>`).join("")}${extra}<span class="cta">Order now</span></div>`;
const dish = (f, n, p, cls = "", h = 72) => `<div class="wcard ${cls}" style="padding:10px;display:flex;flex-direction:column;gap:4px"><div style="height:${h}px;border-radius:10px;background:${CREAM};display:grid;place-items:center">${food(f, "", `width:${h - 8}px;height:${h - 8}px`)}</div><b style="font-size:12.5px">${n}</b><b class="pr" style="color:${RED};font-size:12px">${p}</b></div>`;

// w01 · Home Page ────────────────────────────────────────────
S.w01 = {
  build(a) {
    a.url(0, "/");
    a.html(`
    <div class="k-web">
      <div class="nvw" style="opacity:0">${nav(a)}</div>
      <div style="display:flex;padding:16px 26px 0;gap:10px;height:176px;position:relative">
        <div style="flex:1;position:relative;z-index:1">
          <div class="k-tag kick" style="background:${CREAM};color:${RED};opacity:0">Since 2009 · Lahore</div>
          <h2 style="font-size:38px;margin-top:8px"><span class="h1" style="display:block;opacity:0">Smoky. Spicy.</span><span class="h2" style="display:block;color:${RED};opacity:0">Proper Lahori.</span></h2>
          <div class="row" style="gap:8px;margin-top:12px"><span class="wbtn b1" style="opacity:0">Order now ${ic("arrow")}</span><span class="wbtn dark b2" style="opacity:0">See menu</span></div>
        </div>
        <div style="position:relative;width:250px">
          <div class="sun abs" style="right:30px;top:0;width:160px;height:160px;border-radius:50%;background:#F7C9A8;transform:scale(0)"></div>
          <div class="abs" style="right:36px;top:2px;width:150px;height:150px">${burgerLayers("hb")}</div>
          <div class="deal abs" style="left:0;top:104px;padding:8px 12px;border-radius:12px;background:${INK};color:#fff;transform:rotate(-6deg);opacity:0"><div style="font-size:10px;font-weight:700;opacity:.7">TODAY'S DEAL</div><b class="disp" style="font-size:18px;color:#F2B12B">2 Zingers · Rs. 999</b></div>
        </div>
      </div>
      <div style="padding:0 26px"><b class="bsl" style="font-size:11px;letter-spacing:.08em;color:#8A7A70;opacity:0">BEST SELLERS</b>
        <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-top:8px">${dish("burger", "Zinger Burger", "Rs. 650", "bs", 52)}${dish("karahi", "Chicken Karahi", "Rs. 1,850", "bs", 52)}${dish("biryani", "Chicken Biryani", "Rs. 450", "bs", 52)}${dish("fries", "Masala Fries", "Rs. 290", "bs", 52)}</div>
      </div>
    </div>`);
    a.show(100, ".nvw", { from: "translateY(-10px)" });
    a.show(300, ".kick");
    a.at(450, ".h1", [{ opacity: 0, transform: "translateY(30px)" }, { opacity: 1, transform: "none" }], { dur: 600, ease: EASE });
    a.at(650, ".h2", [{ opacity: 0, transform: "translateY(30px)" }, { opacity: 1, transform: "none" }], { dur: 600, ease: EASE });
    a.at(400, ".sun", [{ transform: "scale(0)" }, { transform: "scale(1)" }], { dur: 700, ease: SNAP });
    ["bunb", "lett", "patty", "cheese", "bunt"].forEach((l, i) => a.at(600 + i * 150, `.hb .${l}`, [{ opacity: 0, transform: "translateY(-60px)" }, { opacity: 1, transform: "none" }], { dur: 450, ease: SNAP }));
    a.show(1100, ".b1"); a.show(1200, ".b2");
    a.at(1500, ".deal", [{ opacity: 0, transform: "rotate(-30deg) scale(.4)" }, { opacity: 1, transform: "rotate(-6deg) scale(1)" }], { dur: 500, ease: SNAP });
    a.show(1700, ".bsl");
    a.show(1800, ".bs", { stagger: 120, n: 4, from: "translateY(30px)" });
  },
};

// w02 · Full Online Menu (synced with the control system) ────
S.w02 = {
  build(a) {
    a.url(0, "/menu");
    a.html(`
    <div class="k-web">
      ${nav(a, "menu")}
      <div style="padding:14px 26px">
        <div class="row" style="gap:6px">${["Burgers", "Karahi", "Rice", "Sides", "Drinks"].map((c, i) => `<span class="k-chip" style="height:26px;font-size:11px;${i === 0 ? `background:${INK};color:#fff` : "background:#F5EEE6"}">${c}</span>`).join("")}</div>
        <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-top:12px">
          ${dish("burger", "Zinger Burger", `<span class="flip" style="display:inline-block">Rs. 650</span>`, "zc")}${dish("burger", "Beef Smash", "Rs. 890")}${dish("roll", "Chicken Roll", "Rs. 420")}${dish("fries", "Loaded Fries", "Rs. 480")}
        </div>
      </div>
      <div class="mini-win cw" style="left:300px;top:226px;width:300px;height:132px;opacity:0">
        <div style="height:18px;background:#1C2320;color:#F2C14E;font-size:9px;font-weight:800;letter-spacing:.06em;display:flex;align-items:center;padding:0 8px">CONTROL SYSTEM · MENU</div>
        <div style="padding:10px;display:flex;flex-direction:column;gap:8px;font-size:11px">
          <div class="row" style="gap:8px">${food("burger", "", "width:30px;height:30px")}<b style="flex:1">Zinger Burger</b><span style="font-size:9px;font-weight:700;color:#6B716D">PRICE</span><span class="pf" style="height:26px;min-width:76px;border-radius:6px;box-shadow:inset 0 0 0 1.5px #DAD8CE;background:#fff;display:flex;align-items:center;padding:0 8px;font-weight:700">Rs. <span class="pv">650</span></span></div>
          <div class="row" style="justify-content:flex-end"><span class="sv" style="height:26px;padding:0 14px;border-radius:7px;background:#2E8B57;color:#fff;font-weight:700;display:grid;place-items:center">Save</span></div>
        </div>
      </div>
      <svg class="abs pulse" viewBox="0 0 200 120" style="left:110px;top:150px;width:200px;height:120px;overflow:visible"><path class="pl draw" pathLength="1" d="M190 110 C120 110 90 60 40 20" fill="none" stroke="${RED}" stroke-width="3" stroke-dasharray="1" stroke-linecap="round"/><circle class="pd" r="6" fill="${RED}" opacity="0"/></svg>
    </div>`);
    a.show(500, ".cw", { from: "translateY(20px)" });
    a.at(1300, ".pf", [{ boxShadow: "inset 0 0 0 1.5px #DAD8CE" }, { boxShadow: "inset 0 0 0 2px #1C2320" }], { dur: 200 });
    a.text(1400, ".pv", ""); a.type(1500, ".pv", "690", { cps: 8 });
    a.press(2200, ".sv");
    a.draw(2400, ".pl", { dur: 700 });
    a.at(3000, ".zc", [{ boxShadow: `0 0 0 0 ${RED}` }, { boxShadow: `0 0 0 3px ${RED}` }], { dur: 300 });
    a.at(3000, ".flip", [{ transform: "rotateX(0)" }, { transform: "rotateX(90deg)" }], { dur: 180 });
    a.text(3180, ".flip", "Rs. 690");
    a.at(3180, ".flip", [{ transform: "rotateX(-90deg)" }, { transform: "rotateX(0)" }], { dur: 220, ease: SNAP });
    a.at(3500, ".pl", [{ opacity: 1 }, { opacity: 0 }], { dur: 400 });
  },
};

// w03 · About, Gallery and Contact ───────────────────────────
S.w03 = {
  build(a) {
    const tiles = ["karahi", "biryani", "burger", "chai", "pakora", "kheer", "roll", "fries"];
    const bgs = ["#F7C9A8", "#F2E1B0", "#E9D3C2", "#F5C3B4", "#EBDDB9", "#F2D1C2", "#E6C9A2", "#F7DDB8"];
    a.html(`
    <div class="k-web">
      ${nav(a)}
      <div class="track" style="display:flex;width:1920px;height:338px">
        <div style="width:640px;padding:26px;display:flex;gap:24px">
          <div style="flex:1"><div class="k-tag" style="background:${CREAM};color:${RED}">Our story</div><h2 style="font-size:34px;margin-top:10px">Three brothers.<br>One tandoor.</h2><p style="margin-top:12px;font-size:12.5px;line-height:1.55;color:#5A4E47">We started in 2009 with one tandoor on Ferozepur Road. Fifteen years later the recipes are the same, and so is the family.</p></div>
          <div style="width:230px;height:250px;border-radius:18px;background:#F7C9A8;display:grid;place-items:center;position:relative">${food("karahi", "", "width:170px;height:170px")}<span class="abs" style="left:-14px;bottom:18px;padding:8px 12px;border-radius:12px;background:${INK};color:#fff;font-weight:700;font-size:12px">15 years</span></div>
        </div>
        <div style="width:640px;padding:20px 26px;display:grid;grid-template-columns:repeat(4,1fr);grid-auto-rows:136px;gap:10px">${tiles.map((f, i) => `<div class="gt" style="border-radius:14px;background:${bgs[i]};display:grid;place-items:center">${food(f, "", "width:86px;height:86px")}</div>`).join("")}</div>
        <div style="width:640px;padding:26px;display:flex;gap:20px">
          <div style="flex:1;display:flex;flex-direction:column;gap:12px"><h2 style="font-size:34px">Say salaam.</h2>
            ${[["phone", "0300 1234567"], ["chat", "hello@yourrestaurant.pk"], ["pin", "Main Boulevard, Gulberg III, Lahore"]].map(([i, t]) => `<div class="row" style="gap:10px;font-weight:650"><span class="center" style="width:34px;height:34px;border-radius:10px;background:${CREAM};color:${RED}">${ic(i)}</span>${t}</div>`).join("")}
          </div>
          <div class="wcard" style="width:240px;padding:14px;display:flex;flex-direction:column;gap:8px"><b>Send us a message</b>${["Your name", "Phone", "Message"].map((p, i) => `<div style="height:${i === 2 ? 64 : 30}px;border-radius:8px;background:#F7F2EC;padding:8px;font-size:11px;color:#9A8C83">${p}</div>`).join("")}<span class="wbtn" style="justify-content:center">Send</span></div>
        </div>
      </div>
    </div>`);
    const go = (t, i, key, path) => {
      a.press(t, `.nv-${key}`);
      a.url(t, path);
      a.at(t + 100, ".nv", [{ color: INK, boxShadow: "none" }], { dur: 1 });
      a.at(t + 100, `.nv-${key}`, [{ color: RED, boxShadow: `inset 0 -2px 0 ${RED}` }], { dur: 1 });
      a.at(t + 100, ".track", [{ transform: `translateX(${-(i - 1) * 640}px)` }, { transform: `translateX(${-i * 640}px)` }], { dur: 650, ease: INOUT });
    };
    a.url(0, "/about");
    a.at(0, ".nv-about", [{ color: RED, boxShadow: `inset 0 -2px 0 ${RED}` }], { dur: 1 });
    go(1700, 1, "gallery", "/gallery");
    a.at(1850, ".gt", [{ opacity: 0, transform: "scale(.8)" }, { opacity: 1, transform: "none" }], { dur: 400, stagger: 60, n: 8, ease: SNAP });
    go(3600, 2, "contact", "/contact");
  },
};

// w04 · Location and Opening Hours ───────────────────────────
S.w04 = {
  build(a) {
    a.url(0, "/contact#find-us");
    const hrs = [["Mon – Thu", "12 pm – 1 am"], ["Fri", "2 pm – 2 am"], ["Sat – Sun", "12 pm – 2 am"]];
    a.html(`
    <div class="k-web">
      ${nav(a, "contact")}
      <div style="display:flex;gap:18px;padding:18px 26px">
        <div class="wcard" style="width:330px;height:290px;overflow:hidden;position:relative">
          <div class="abs" style="inset:0">${mapSvg("40 40 330 300", `<g class="pn" style="transform:translate(200px,200px)"><circle class="pls" r="22" fill="rgba(194,50,28,.25)"/><use href="#i-mappin" x="-17" y="-42" width="34" height="44" style="--pin:${RED}"/></g>`)}</div>
          <div class="abs row" style="left:10px;right:10px;bottom:10px;padding:8px 10px;border-radius:10px;background:#fff;box-shadow:0 4px 14px rgba(0,0,0,.15);gap:8px;font-size:11.5px"><b style="flex:1">Main Boulevard, Gulberg III</b><span class="wbtn" style="height:26px;font-size:11px;padding:0 10px">${ic("nav")} Directions</span></div>
        </div>
        <div style="flex:1;display:flex;flex-direction:column;gap:12px">
          <div class="sign" style="perspective:500px;height:76px">
            <div class="sg" style="position:relative;height:76px;transform-style:preserve-3d">
              <div class="abs center" style="inset:0;border-radius:14px;background:#5A4E47;color:#fff;font:800 26px var(--f-display);backface-visibility:hidden">Closed</div>
              <div class="abs center" style="inset:0;border-radius:14px;background:#1E7D46;color:#fff;font:800 26px var(--f-display);backface-visibility:hidden;transform:rotateX(180deg);flex-direction:row;gap:10px"><span class="dot" style="width:12px;height:12px;border-radius:50%;background:#7CF2A9"></span>Open now</div>
            </div>
          </div>
          <div class="muted" style="font-size:12px;color:#8A7A70">It's <b class="clk" style="color:${INK}">11:58 AM</b> in Lahore</div>
          <div class="wcard" style="padding:6px 12px">${hrs.map(([d, h], i) => `<div class="row hr hr${i}" style="justify-content:space-between;padding:8px 0;border-bottom:${i < 2 ? "1px solid #F0E6DE" : "0"};font-size:12.5px"><b>${d}</b><span>${h}</span></div>`).join("")}</div>
        </div>
      </div>
    </div>`);
    a.at(300, ".pn", [{ transform: "translate(200px,120px)", opacity: 0 }, { transform: "translate(200px,200px)", opacity: 1 }], { dur: 600, ease: SNAP });
    a.loop(900, ".pls", [{ transform: "scale(.6)", opacity: 1 }, { transform: "scale(1.6)", opacity: 0 }], { dur: 1400 });
    a.text(1500, ".clk", "11:59 AM");
    a.text(2300, ".clk", "12:00 PM");
    a.at(2300, ".sg", [{ transform: "rotateX(0)" }, { transform: "rotateX(180deg)" }], { dur: 700, ease: SNAP });
    a.at(2500, ".hr0", [{ background: "transparent" }, { background: "#FFF1D6" }], { dur: 300 });
    a.loop(3100, ".dot", [{ opacity: 1 }, { opacity: .3 }], { dur: 700, dir: "alternate" });
  },
};

// w05 · App Download Buttons ─────────────────────────────────
S.w05 = {
  build(a) {
    a.url(0, "/app");
    const store = (cls, top, bot, glyph) => `<span class="${cls}" style="display:inline-flex;align-items:center;gap:8px;height:42px;padding:0 14px;border-radius:10px;background:${INK};color:#fff">${glyph}<span style="line-height:1.1"><span style="font-size:9px;opacity:.75;display:block">${top}</span><b style="font-size:14px">${bot}</b></span></span>`;
    a.html(`
    <div class="k-web" style="background:linear-gradient(120deg,#FFF6EC 55%,#F7C9A8 55%)">
      ${nav(a)}
      <div style="display:flex;padding:22px 26px;gap:20px">
        <div style="flex:1">
          <h2 style="font-size:36px">Hungry? It's<br>quicker in the app.</h2>
          <p style="margin-top:10px;font-size:12.5px;color:#5A4E47">Track your rider, save your address and get app-only deals.</p>
          <div class="row" style="gap:10px;margin-top:16px">${store("gp", "GET IT ON", "Google Play", `<svg viewBox="0 0 24 24" width="20" height="20"><path d="M4 3l11 9-11 9z" fill="#3DDC84"/><path d="M4 3l14 8-3 1z" fill="#4EA8FF"/><path d="M4 21l14-8-3-1z" fill="#FF6B5B"/><path d="M18 11l3 1-3 1-3-1z" fill="#F2C14E"/></svg>`)}${store("as", "Download on the", "App Store", `<svg viewBox="0 0 24 24" width="20" height="20"><path d="M16 3c0 2-1.5 3.5-3 3.5C13 4.6 14.5 3 16 3zM12 7.5c1 0 2-.7 3.3-.7 1.5 0 2.6.8 3.3 1.8-2.6 1.5-2.2 5.3.4 6.4-.6 1.7-1.9 4-3.4 4-1.2 0-1.6-.7-3-.7-1.5 0-1.9.7-3 .7-1.8 0-4.6-4.2-4.6-8 0-3 2-4.6 3.9-4.6 1.3 0 2.2.8 3.1.8z" fill="#fff"/></svg>`)}</div>
          <div class="row" style="gap:12px;margin-top:18px;align-items:center"><div class="qrw" style="width:84px;height:84px;padding:6px;border-radius:12px;background:#fff;box-shadow:0 6px 18px -8px rgba(0,0,0,.3);position:relative;overflow:hidden">${qrSvg(11)}<span class="scan abs" style="left:0;right:0;top:0;height:3px;background:#3DDC84;box-shadow:0 0 12px #3DDC84;opacity:0"></span></div><span style="font-size:12px;font-weight:650;color:#5A4E47">Or scan with<br>your phone camera</span></div>
        </div>
        <div class="mini-phone mp" style="position:relative;width:150px;height:290px;transform:rotate(6deg)"><div class="in" style="background:#1E1910;display:flex;flex-direction:column">
          <div class="cv abs" style="inset:0;background:linear-gradient(#3A332B,#1E1910)"><div class="abs" style="left:24px;right:24px;top:70px;height:100px;border:2px dashed rgba(255,255,255,.6);border-radius:12px"></div><div class="abs" style="left:0;right:0;top:190px;text-align:center;color:#fff;font-size:10px">Point at the QR code</div></div>
          <div class="pg abs" style="inset:0;background:#fff;opacity:0;padding:26px 12px;display:flex;flex-direction:column;align-items:center;gap:8px;text-align:center"><span class="center" style="width:56px;height:56px;border-radius:14px;background:${RED};color:#fff;font:800 26px var(--f-display)">${a.esc(a.restaurant).slice(0, 1)}</span><b style="font-size:12px">${a.esc(a.restaurant)}</b><span style="font-size:9px;color:#8A7A70">Food & drink · 4.8 ★</span><span class="ins" style="margin-top:6px;width:100%;height:28px;border-radius:14px;background:#1E7D46;color:#fff;font-weight:700;font-size:11px;display:grid;place-items:center">Install</span><span class="bar" style="width:100%;height:4px;border-radius:2px;background:#E6E0D8;overflow:hidden"><i style="display:block;height:100%;background:#1E7D46;transform-origin:left;transform:scaleX(0)"></i></span></div>
        </div></div>
      </div>
    </div>`);
    a.press(800, ".gp");
    a.at(1300, ".mp", [{ transform: "rotate(6deg)" }, { transform: "translate(-30px,-6px) rotate(-4deg)" }], { dur: 600, ease: INOUT });
    a.at(1600, ".scan", [{ opacity: 1, transform: "translateY(0)" }, { opacity: 1, transform: "translateY(80px)" }], { dur: 700, iter: 2, dir: "alternate" });
    a.at(3000, ".pg", [{ opacity: 0, transform: "translateY(20px)" }, { opacity: 1, transform: "none" }], { dur: 400 });
    a.at(3000, ".scan", [{ opacity: 0 }], { dur: 1 });
    a.press(3700, ".ins");
    a.text(3800, ".ins", "Installing…");
    a.at(3800, ".bar i", [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], { dur: 1000, ease: INOUT });
    a.text(4900, ".ins", "Open");
  },
};

// w06 · WhatsApp Button ──────────────────────────────────────
S.w06 = {
  build(a) {
    a.url(0, "/menu");
    a.html(`
    <div class="k-web">
      ${nav(a, "menu")}
      <div style="padding:14px 26px;display:grid;grid-template-columns:repeat(4,1fr);gap:10px">${dish("karahi", "Chicken Karahi", "Rs. 1,850")}${dish("biryani", "Biryani", "Rs. 450")}${dish("burger", "Zinger", "Rs. 650")}${dish("chai", "Doodh Patti", "Rs. 120")}${dish("pakora", "Pakora", "Rs. 300")}${dish("soup", "Hot & Sour", "Rs. 350")}${dish("kheer", "Kheer", "Rs. 250")}${dish("drink", "Mint Lemonade", "Rs. 220")}</div>
      <div class="chat abs wcard" style="right:22px;bottom:86px;width:250px;border-radius:16px;overflow:hidden;opacity:0;transform-origin:bottom right">
        <div class="row" style="gap:8px;padding:10px 12px;background:#075E54;color:#fff"><span class="center" style="width:30px;height:30px;border-radius:50%;background:#fff;color:${RED};font:800 15px var(--f-display)">${a.esc(a.restaurant).slice(0, 1)}</span><div><b style="font-size:12px">${a.esc(a.restaurant)}</b><div style="font-size:10px;opacity:.8">Usually replies in minutes</div></div></div>
        <div style="padding:12px;background:#ECE5DD;display:flex;flex-direction:column;gap:6px;min-height:110px">
          <div style="align-self:flex-start;max-width:86%;padding:7px 10px;border-radius:0 10px 10px 10px;background:#fff;font-size:11.5px">Assalam o alaikum! How can we help?</div>
          <div class="me" style="align-self:flex-end;max-width:86%;padding:7px 10px;border-radius:10px 0 10px 10px;background:#DCF8C6;font-size:11.5px;opacity:0">Hi, do you deliver to DHA Phase 5?</div>
          <div class="re" style="align-self:flex-start;max-width:86%;padding:7px 10px;border-radius:0 10px 10px 10px;background:#fff;font-size:11.5px;opacity:0">Yes! About 35 minutes. Shall we take your order? 🙂</div>
        </div>
      </div>
      <div class="wa abs center" style="right:22px;bottom:22px;width:54px;height:54px;border-radius:50%;background:#25D366;color:#fff;box-shadow:0 8px 20px -6px rgba(37,211,102,.8);opacity:0"><svg viewBox="0 0 24 24" width="30" height="30"><use href="#i-wa"/></svg><span class="rp abs" style="inset:0;border-radius:50%;border:3px solid #25D366"></span></div>
    </div>`);
    a.at(400, ".wa", [{ opacity: 0, transform: "translateY(60px) scale(.5)" }, { opacity: 1, transform: "translateY(-10px) scale(1.05)", offset: .7 }, { opacity: 1, transform: "none" }], { dur: 700, ease: EASE });
    a.loop(1100, ".rp", [{ transform: "scale(1)", opacity: .8 }, { transform: "scale(1.6)", opacity: 0 }], { dur: 1200 });
    a.press(1800, ".wa");
    a.at(1900, ".chat", [{ opacity: 0, transform: "scale(.3)" }, { opacity: 1, transform: "none" }], { dur: 450, ease: SNAP });
    a.show(2700, ".me", { from: "translateX(20px)" });
    a.show(3700, ".re", { from: "translateX(-20px)" });
  },
};

// w07 · Works on Every Device ────────────────────────────────
S.w07 = {
  build(a) {
    a.url(0, "/");
    a.html(`
    <div class="k-web" style="background:#EDE6DE">
      <div class="site abs" style="left:50%;top:0;bottom:0;width:640px;margin-left:-320px;background:#fff;overflow:hidden;box-shadow:0 0 0 1px rgba(0,0,0,.06)">
        <div class="nav" style="padding:0 18px"><span class="logo">${a.esc(a.restaurant)}</span><span class="dk">Menu</span><span class="dk">About</span><span class="ham" style="display:none">${ic("menu")}</span></div>
        <div style="padding:16px 18px"><h2 class="hh" style="font-size:34px">Smoky. Spicy.<br><span style="color:${RED}">Proper Lahori.</span></h2>
          <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(120px,1fr));gap:10px;margin-top:14px">${dish("burger", "Zinger", "Rs. 650")}${dish("karahi", "Karahi", "Rs. 1,850")}${dish("biryani", "Biryani", "Rs. 450")}${dish("fries", "Fries", "Rs. 290")}</div>
        </div>
      </div>
      <div class="lbl abs" style="left:14px;top:12px;padding:6px 10px;border-radius:8px;background:${INK};color:#fff;font-weight:700;font-size:11px">Laptop · 1440 px</div>
      <div class="ggl abs wcard" style="right:12px;bottom:14px;width:190px;padding:12px;opacity:0">
        <div class="row" style="gap:6px;font-size:11px;color:#5A4E47"><span style="width:16px;height:16px;border-radius:50%;background:${RED}"></span>yourrestaurant.pk</div>
        <b style="color:#1A0DAB;font-size:13px;display:block;margin-top:2px">${a.esc(a.restaurant)} · Burgers & Karahi in Lahore</b>
        <div class="row" style="justify-content:space-between;margin-top:8px"><span style="font-size:10.5px;color:#5A4E47">Loads in</span><b class="spd" style="color:#1E7D46">0.0 s</b></div>
      </div>
    </div>`);
    const toW = (t, w, label) => {
      a.at(t, ".site", [{ width: `${w}px`, marginLeft: `${-w / 2}px` }], { dur: 900, ease: INOUT, composite: "replace" });
      a.text(t + 200, ".lbl", label);
    };
    toW(800, 420, "Tablet · 768 px");
    a.at(1400, ".hh", [{ fontSize: "28px" }], { dur: 400 });
    toW(2200, 200, "Phone · 390 px");
    a.at(2600, ".hh", [{ fontSize: "22px" }], { dur: 400 });
    a.call(2700, () => { a.$$(".dk").forEach((e) => (e.style.display = "none")); a.$(".ham").style.display = "grid"; });
    a.show(3400, ".ggl", { from: "translateY(16px)" });
    a.count(3500, ".spd", 0, 1.2, { dur: 800, fmt: (n) => n.toFixed(1) + " s" });
  },
};

// w08 · Privacy Policy and Terms ─────────────────────────────
S.w08 = {
  build(a) {
    a.url(0, "/privacy");
    const lines = [["What we collect", "Your name, phone number and delivery address, only to deliver your order."], ["Payments", "Card details are handled by the payment company. We never store them."], ["Deleting your data", "Ask us any time and we delete your account within 7 days."]];
    a.html(`
    <div class="k-web" style="background:#F7F2EC">
      ${nav(a)}
      <div style="display:flex;gap:18px;padding:16px 26px">
        <div class="wcard" style="flex:1;padding:16px 20px;font-size:12px;line-height:1.5">
          <h2 style="font-size:24px">Privacy Policy</h2><div style="font-size:10.5px;color:#8A7A70;margin:2px 0 8px">Last updated 18 December 2026</div>
          ${lines.map(([h, t], i) => `<b style="display:block;margin-top:8px">${i + 1}. ${h}</b><span class="hl hl${i}" style="background:linear-gradient(#FFE27A,#FFE27A) no-repeat 0 85% / 0% 55%">${t}</span>`).join("")}
        </div>
        <div style="width:180px;display:flex;flex-direction:column;gap:8px">
          <b style="font-size:10.5px;letter-spacing:.08em;color:#8A7A70">ACCEPTED BY</b>
          ${["Google Play", "App Store", "Payment gateway"].map((n, i) => `<div class="ok ok${i} wcard row" style="gap:8px;padding:10px;opacity:0"><span class="center" style="width:24px;height:24px;border-radius:50%;background:#1E7D46;color:#fff">${ic("check")}</span><b style="font-size:12px">${n}</b></div>`).join("")}
        </div>
      </div>
    </div>`);
    [0, 1, 2].forEach((i) => {
      a.at(500 + i * 900, `.hl${i}`, [{ backgroundSize: "0% 55%" }, { backgroundSize: "100% 55%" }], { dur: 700, ease: INOUT });
      a.at(1100 + i * 900, `.ok${i}`, [{ opacity: 0, transform: "translateX(20px)" }, { opacity: 1, transform: "none" }], { dur: 400, ease: SNAP });
    });
  },
};

// w09 · Online Ordering and Tracking ─────────────────────────
S.w09 = {
  build(a) {
    a.url(0, "/menu");
    const steps = ["Order placed", "Cooking", "On the way", "Delivered"];
    a.html(`
    <div class="k-web">
      <div class="nav"><span class="logo">${a.esc(a.restaurant)}</span><span>Menu</span><span class="cart row" style="gap:4px;position:relative">${ic("cart")}<span class="cc k-badge" style="background:${RED};color:#fff;position:absolute;right:-10px;top:-8px;transform:scale(0)">1</span></span><span class="cta">Order now</span></div>
      <div class="pg1" style="display:flex;gap:16px;padding:16px 26px">
        <div class="wcard" style="width:230px;padding:12px"><div style="height:130px;border-radius:12px;background:${CREAM};display:grid;place-items:center">${food("karahi", "kk", "width:120px;height:120px")}</div><b style="display:block;margin-top:8px;font-size:15px">Chicken Karahi</b><div style="font-size:11.5px;color:#8A7A70">Half · serves 2</div><div class="row" style="justify-content:space-between;margin-top:10px"><b style="color:${RED}">Rs. 1,850</b><span class="wbtn add" style="height:30px">${ic("plus")} Add</span></div></div>
        <div style="flex:1;display:grid;grid-template-columns:1fr 1fr;gap:10px;opacity:.55">${dish("biryani", "Biryani", "Rs. 450")}${dish("roll", "Chicken Roll", "Rs. 420")}</div>
      </div>
      <div class="pg2 abs" style="left:0;right:0;top:46px;bottom:0;background:#F7F2EC;padding:16px 26px;display:flex;gap:16px;opacity:0">
        <div class="wcard" style="flex:1;padding:14px"><b style="font-size:15px">Tracking order #2207</b>
          <div style="position:relative;margin-top:14px;display:flex;flex-direction:column;gap:14px">${steps.map((s, i) => `<div class="row" style="gap:10px"><span class="sd sd${i} center" style="width:24px;height:24px;border-radius:50%;background:#E6DCD2;color:#fff">${ic("check")}</span><b class="st${i}" style="font-size:13px;color:#9A8C83">${s}</b></div>`).join("")}</div>
        </div>
        <div class="wcard" style="width:260px;height:270px;overflow:hidden;position:relative">${mapSvg("40 40 330 330", `<path class="k-route rr draw" pathLength="1" d="M200 70 V200 H330 V320"/><path class="rp" d="M200 70 V200 H330 V320" fill="none"/><g class="bk" style="transform:translate(200px,70px)"><use href="#biketop" x="-16" y="-16" width="32" height="32"/></g>`)}</div>
      </div>
    </div>`);
    a.press(700, ".add");
    a.at(800, ".kk", [{ transform: "none" }, { transform: "translate(330px,-110px) scale(.15)", opacity: 0 }], { dur: 600, ease: "cubic-bezier(.5,0,.7,1)" });
    a.at(1350, ".cc", [{ transform: "scale(0)" }, { transform: "scale(1)" }], { dur: 300, ease: SNAP });
    a.press(2000, ".cta");
    a.url(2100, "/track/2207");
    a.at(2200, ".pg2", [{ opacity: 0, transform: "translateY(20px)" }, { opacity: 1, transform: "none" }], { dur: 400 });
    a.draw(2400, ".rr", { dur: 400 });
    [0, 1, 2].forEach((i) => {
      a.at(2600 + i * 900, `.sd${i}`, [{ background: "#E6DCD2" }, { background: "#1E7D46" }], { dur: 300 });
      a.at(2600 + i * 900, `.st${i}`, [{ color: "#9A8C83" }, { color: INK }], { dur: 300 });
    });
    a.follow(4400, ".bk", ".rp", { dur: 1600, to: .7 });
  },
};

// w10 · Table Reservation ────────────────────────────────────
S.w10 = {
  build(a) {
    a.url(0, "/reserve");
    const days = Array.from({ length: 14 }, (_, i) => 15 + i);
    a.html(`
    <div class="k-web" style="background:#2A1E1A;color:#fff">
      <div class="nav" style="border-color:#3E2E28"><span class="logo" style="color:#F7C9A8">${a.esc(a.restaurant)}</span><span>Menu</span><span class="cta" style="background:#F7C9A8;color:${INK}">Book a table</span></div>
      <div style="display:flex;gap:18px;padding:18px 26px">
        <div style="flex:1;display:flex;flex-direction:column;gap:12px">
          <h2 style="font-size:28px">Book a table</h2>
          <div style="display:grid;grid-template-columns:repeat(7,1fr);gap:5px">${days.map((d) => `<span class="dd d${d} center" style="height:30px;border-radius:8px;background:#3E2E28;font-weight:700;font-size:12px">${d}</span>`).join("")}</div>
          <div class="row" style="gap:6px">${["7:00", "7:30", "8:00", "8:30", "9:00"].map((t) => `<span class="tt t${t.replace(":", "")}" style="height:28px;padding:0 10px;border-radius:14px;box-shadow:inset 0 0 0 1.5px #5A4A42;display:grid;place-items:center;font-size:11.5px;font-weight:700">${t} pm</span>`).join("")}</div>
          <div class="row" style="gap:10px"><span style="font-weight:700;font-size:12px">Guests</span><span class="center mn" style="width:28px;height:28px;border-radius:50%;background:#3E2E28">${ic("minus")}</span><b class="gs disp" style="font-size:20px;width:20px;text-align:center">2</b><span class="center pl" style="width:28px;height:28px;border-radius:50%;background:#3E2E28">${ic("plus")}</span><span class="sp"></span><span class="wbtn bk" style="background:#F7C9A8;color:${INK}">Confirm</span></div>
        </div>
        <div style="width:200px;position:relative">
          <svg viewBox="0 0 200 200" width="200" height="200"><circle cx="100" cy="100" r="54" fill="#5A3A28" stroke="#3E2E28" stroke-width="4"/>${Array.from({ length: 6 }, (_, i) => { const ang = (i / 6) * Math.PI * 2 - Math.PI / 2; return `<circle class="ch ch${i}" cx="${100 + Math.cos(ang) * 78}" cy="${100 + Math.sin(ang) * 78}" r="14" fill="${i < 2 ? "#F7C9A8" : "#3E2E28"}"/>`; }).join("")}<text x="100" y="106" text-anchor="middle" font-size="16" font-weight="800" fill="#F7C9A8" font-family="Bricolage Grotesque">T-4</text></svg>
          <div class="res abs" style="left:10px;right:10px;top:150px;padding:10px;border-radius:12px;background:#F7C9A8;color:${INK};text-align:center;opacity:0"><b style="font-size:13px">Reserved ✓</b><div style="font-size:11px">Fri 20 Dec · 8:00 pm · 4 guests</div></div>
        </div>
      </div>
    </div>`);
    a.press(500, ".d20");
    a.at(600, ".d20", [{ background: "#3E2E28", color: "#fff" }, { background: "#F7C9A8", color: INK }], { dur: 200 });
    a.press(1300, ".t800");
    a.at(1400, ".t800", [{ background: "transparent", color: "#fff" }, { background: "#F7C9A8", color: INK }], { dur: 200 });
    [0, 1].forEach((k) => {
      const t = 2000 + k * 500;
      a.press(t, ".pl");
      a.text(t + 50, ".gs", String(3 + k));
      a.at(t + 50, `.ch${2 + k}`, [{ fill: "#3E2E28" }, { fill: "#F7C9A8" }], { dur: 250 });
    });
    a.press(3300, ".bk");
    a.at(3500, ".res", [{ opacity: 0, transform: "translateY(20px) scale(.9)" }, { opacity: 1, transform: "none" }], { dur: 450, ease: SNAP });
  },
};

// w11 · Catering and Event Inquiries ─────────────────────────
S.w11 = {
  build(a) {
    a.url(0, "/catering");
    a.html(`
    <div class="k-web" style="background:${CREAM}">
      ${nav(a)}
      <div style="display:flex;gap:18px;padding:16px 26px">
        <div style="width:250px;display:flex;flex-direction:column;gap:10px">
          <h2 style="font-size:28px">Feeding a crowd?</h2>
          <div class="row" style="gap:6px">${["Wedding", "Party", "Office"].map((c, i) => `<span class="k-chip ev ev${i}" style="height:26px;font-size:11px;background:#fff">${c}</span>`).join("")}</div>
          <div class="wcard" style="padding:12px"><div class="row" style="justify-content:space-between"><b style="font-size:12px">Guests</b><b class="gn disp" style="font-size:22px;color:${RED}">20</b></div>
            <div style="position:relative;height:20px;margin-top:6px"><div class="abs" style="left:0;right:0;top:8px;height:4px;border-radius:2px;background:#EADFD4"></div><div class="fill abs" style="left:0;top:8px;height:4px;width:100%;border-radius:2px;background:${RED};transform-origin:left;transform:scaleX(.05)"></div><span class="kn abs" style="left:0;top:1px;width:18px;height:18px;margin-left:-4px;border-radius:50%;background:#fff;box-shadow:0 0 0 3px ${RED}"></span></div></div>
          <span class="wbtn rq" style="justify-content:center">Request a quote</span>
          <div class="sent row" style="gap:8px;font-weight:700;font-size:12px;color:#1E7D46;opacity:0">${ic("check")} We'll call you within 2 hours</div>
        </div>
        <div class="spread" style="flex:1;position:relative;border-radius:16px;background:#fff;overflow:hidden;height:290px">
          <div class="abs" style="left:20px;right:20px;top:120px;height:150px;border-radius:50%/30%;background:#E9D3C2"></div>
          ${[[150, 150, 110, 1], [40, 170, 80, 2], [260, 170, 80, 2], [90, 100, 70, 3], [210, 100, 70, 3], [10, 110, 60, 4], [300, 110, 60, 4], [150, 70, 60, 4]].map(([x, y, s, g], i) => `<div class="pot g${g}" style="position:absolute;left:${x}px;top:${y}px;width:${s}px;height:${s}px;${g > 1 ? "opacity:0" : ""}">${food(i % 2 ? "karahi" : "biryani", "", `width:${s}px;height:${s}px`)}</div>`).join("")}
        </div>
      </div>
    </div>`);
    a.press(500, ".ev0");
    a.at(600, ".ev0", [{ background: "#fff" }, { background: INK, color: "#fff" }], { dur: 200 });
    a.at(1200, ".fill", [{ transform: "scaleX(.05)" }, { transform: "scaleX(1)" }], { dur: 1800, ease: INOUT });
    a.at(1200, ".kn", [{ left: "0%" }, { left: "95%" }], { dur: 1800, ease: INOUT });
    a.count(1200, ".gn", 20, 300, { dur: 1800 });
    [2, 3, 4].forEach((g, i) => a.at(1500 + i * 450, `.g${g}`, [{ opacity: 0, transform: "translateY(-30px) scale(.6)" }, { opacity: 1, transform: "none" }], { dur: 450, ease: SNAP }));
    a.press(3600, ".rq");
    a.show(3800, ".sent");
  },
};

// w12 · Customer Reviews ─────────────────────────────────────
S.w12 = {
  build(a) {
    a.url(0, "/#reviews");
    const rv = [[2, "Sana R.", "Best karahi in Gulberg. Delivery was hot and on time."], [4, "Hamza A.", "The zinger is unreal. Ordered three nights in a row."], [3, "Mehwish K.", "Family dinner sorted. Kids loved the fries."]];
    a.html(`
    <div class="k-web" style="background:#FBF7F2">
      ${nav(a)}
      <div style="display:flex;gap:18px;padding:20px 26px;align-items:center">
        <div style="width:170px;text-align:center"><div class="disp" style="font-size:64px;font-weight:800;color:${RED};line-height:1"><span class="avg">0.0</span></div>${stars(5, "ws")}<div style="font-size:11.5px;color:#8A7A70;margin-top:4px"><b class="cnt" style="color:${INK}">0</b> reviews from real orders</div></div>
        <div class="rail" style="flex:1;display:flex;gap:12px;overflow:hidden">
          ${rv.map(([n, nm, t], i) => `<div class="wcard rc rc${i}" style="flex:none;width:180px;padding:14px;opacity:0"><div class="row" style="gap:8px">${av(n)}<div><b style="font-size:12.5px">${nm}</b><div style="font-size:10px;color:#1E7D46;font-weight:700">✓ Verified order</div></div></div>${stars(5, `rs rs${i}`)}<p style="font-size:12px;line-height:1.45;margin-top:6px">"${t}"</p></div>`).join("")}
        </div>
      </div>
    </div>`);
    a.$$(".rc .av").forEach((e) => (e.style.cssText = "width:34px;height:34px"));
    a.$$(".rs svg").forEach((e) => (e.style.cssText = "width:14px;height:14px"));
    a.$$(".ws svg").forEach((e) => (e.style.cssText = "width:20px;height:20px"));
    a.count(300, ".avg", 0, 4.8, { dur: 1200, fmt: (n) => n.toFixed(1) });
    a.count(300, ".cnt", 0, 1284, { dur: 1400 });
    for (let i = 0; i < 5; i++) a.cls(400 + i * 200, `.ws .s${i}`, "on");
    [0, 1, 2].forEach((k) => {
      a.show(1500 + k * 500, `.rc${k}`, { from: "translateX(40px)" });
      for (let i = 0; i < 5; i++) a.cls(1700 + k * 500 + i * 70, `.rs${k} .s${i}`, "on");
    });
    a.at(3600, ".rail > *", [{ transform: "none" }, { transform: "translateX(-192px)" }], { dur: 900, ease: INOUT });
  },
};

// w13 · Cinematic Scroll (interactive) ───────────────────────
S.w13 = {
  try: "scroll or drag the page",
  build(a) {
    a.hint("scroll or drag the page");
    a.url(0, "/");
    const L = [["bunb", "Toasted brioche"], ["lett", "Crisp lettuce"], ["patty", "Flame-grilled patty"], ["cheese", "Melted cheddar"], ["bunt", "Sesame top bun"]];
    a.html(`
    <div class="k-web cin" data-nodrag style="background:#1D1715;color:#fff;cursor:ns-resize">
      <div class="abs" style="left:26px;top:30px;width:250px">
        <div style="font-size:11px;font-weight:800;letter-spacing:.1em;color:#F2B12B">SCROLL TO BUILD</div>
        <h2 class="cap" style="font-size:36px;margin-top:8px;min-height:80px">Toasted brioche</h2>
        <div class="row" style="gap:6px;margin-top:10px">${L.map((_, i) => `<span class="pip pip${i}" style="width:22px;height:4px;border-radius:2px;background:#4A3E38"></span>`).join("")}</div>
      </div>
      <div class="abs" style="right:70px;top:24px;width:300px;height:300px">${burgerLayers("cb")}</div>
      <div class="abs" style="right:14px;top:30px;width:4px;height:320px;border-radius:2px;background:#3A2E28"><div class="thumb abs" style="left:0;width:4px;height:70px;border-radius:2px;background:#F2B12B"></div></div>
      <span class="pp" hidden></span>
    </div>`);
    let p = 0;
    const set = (v) => {
      p = Math.max(0, Math.min(1, v));
      L.forEach(([k], i) => {
        const lp = Math.max(0, Math.min(1, p * L.length - i));
        const el = a.$(`.cb .${k}`);
        el.style.opacity = lp;
        el.style.transform = `translateY(${(1 - lp) * -120}px) rotate(${(1 - lp) * (i % 2 ? 12 : -12)}deg)`;
        a.$(`.pip${i}`).style.background = lp > 0.5 ? "#F2B12B" : "#4A3E38";
      });
      const idx = Math.min(L.length - 1, Math.floor(p * L.length - 0.0001 < 0 ? 0 : p * L.length - 0.0001));
      a.$(".cap").textContent = p >= 0.999 ? "Your Zinger, ready." : L[Math.max(0, idx)][1];
      a.$(".thumb").style.top = `${p * 250}px`;
    };
    set(0);
    a.count(400, ".pp", 0, 1, { dur: 4200, fmt: (n) => { set(n); return ""; } });
    let taken = false;
    const take = () => { if (!taken) { a.takeover(); taken = true; } };
    a.on(a.$(".cin"), "wheel", (e) => { e.preventDefault(); take(); set(p + e.deltaY / 900); }, { passive: false });
    a.drag(".cin", { start: () => { taken = true; }, move: (_, d) => set(p - d.dy / 260) });
  },
};

// w14 · 3D Interactive Dishes (interactive) ──────────────────
S.w14 = {
  try: "drag the dish to turn it",
  build(a) {
    a.hint("drag the dish to turn it");
    a.url(0, "/menu/mixed-grill");
    const items = [["karahi", 0, 0, 120], ["fries", 78, 0, 72], ["drink", 0, 84, 66], ["pakora", -80, 0, 70], ["roll", 0, -80, 70]];
    a.html(`
    <div class="k-web" style="background:radial-gradient(circle at 60% 55%,#FFF6EC,#F1E2D2)">
      ${nav(a, "menu")}
      <div class="abs" style="left:26px;top:80px;width:200px"><div class="k-tag" style="background:#fff;color:${RED}">3D VIEW</div><h2 style="font-size:30px;margin-top:8px">Mixed Grill Platter</h2><p style="font-size:12px;color:#5A4E47;margin-top:8px">Karahi, pakora, fries, roll and a mint drink. Serves 3.</p><b style="display:block;margin-top:10px;color:${RED};font-size:18px">Rs. 3,200</b></div>
      <div class="stg3 abs" data-nodrag style="left:240px;top:60px;width:380px;height:310px;perspective:800px;cursor:grab;touch-action:none">
        <div class="tbl abs" style="left:50%;top:56%;width:0;height:0;transform-style:preserve-3d">
          <div class="abs" style="left:-150px;top:-150px;width:300px;height:300px;border-radius:50%;background:radial-gradient(circle,#fff 58%,#EFE6DA 60%,#fff 70%);box-shadow:0 30px 40px -10px rgba(80,40,20,.35)"></div>
          ${items.map(([f, x, y, s]) => `<div class="it" data-x="${x}" data-y="${y}" style="position:absolute;left:${x - s / 2}px;top:${y - s}px;width:${s}px;height:${s}px;transform-origin:50% 100%">${food(f, "", `width:${s}px;height:${s}px;display:block`)}</div>`).join("")}
        </div>
      </div>
      <div class="abs row" style="left:300px;bottom:14px;gap:6px;font-size:11px;font-weight:700;color:#8A7A70"><span class="center" style="width:22px;height:22px;border-radius:50%;background:#fff">↻</span><span class="deg">0°</span></div>
      <span class="pp" hidden></span>
    </div>`);
    let rz = 0, rx = 62;
    const set = () => {
      a.$(".tbl").style.transform = `rotateX(${rx}deg) rotateZ(${rz}deg)`;
      a.$$(".it").forEach((el) => (el.style.transform = `rotateZ(${-rz}deg) rotateX(${-rx}deg)`));
      a.$(".deg").textContent = `${Math.round(((rz % 360) + 360) % 360)}°`;
    };
    set();
    a.count(300, ".pp", 0, 360, { dur: 4500, fmt: (n) => { rz = n; rx = 62 - Math.sin((n / 360) * Math.PI) * 14; set(); return ""; } });
    a.drag(".stg3", { move: (_, d) => { rz += d.dx * 0.6; rx = Math.max(20, Math.min(78, rx - d.dy * 0.3)); set(); } });
  },
};

// w15 · QR Table Ordering ────────────────────────────────────
S.w15 = {
  build(a) {
    a.url(0, "/table/7");
    a.html(`
    <div class="k-web" style="background:#5A3A28">
      <div class="abs" style="left:40px;top:40px;width:300px;height:300px;border-radius:50%;background:#7A4E34;box-shadow:inset 0 0 0 10px #6A4430"></div>
      <div class="abs" style="left:130px;top:110px;width:120px;padding:10px;border-radius:12px;background:#fff;text-align:center;transform:rotate(-4deg);box-shadow:0 10px 20px -6px rgba(0,0,0,.5)"><b style="font-size:11px">TABLE 7</b><div style="width:90px;height:90px;margin:6px auto;position:relative;overflow:hidden">${qrSvg(23)}<span class="scan abs" style="left:0;right:0;top:0;height:3px;background:${RED};box-shadow:0 0 10px ${RED};opacity:0"></span></div><span style="font-size:9px;font-weight:700;color:#8A7A70">Scan to order & pay</span></div>
      <div class="abs" style="left:60px;top:250px">${food("chai", "", "width:60px;height:60px")}</div>
      <div class="mini-phone ph" style="left:380px;top:20px;width:170px;height:340px"><div class="in" style="background:#fff;font-size:11px">
        <div class="s1 abs" style="inset:0;padding:22px 10px 10px;display:flex;flex-direction:column;gap:6px;opacity:0">
          <div class="row" style="justify-content:space-between"><b>${a.esc(a.restaurant)}</b><span class="k-tag" style="background:${CREAM};color:${RED};font-size:9px;height:18px">Table 7</span></div>
          ${[["burger", "Zinger", 650], ["fries", "Masala Fries", 290], ["drink", "Lemonade", 220]].map(([f, n, p], i) => `<div class="row" style="gap:6px;padding:4px;border-radius:8px;background:#FBF7F2">${food(f, "", "width:30px;height:30px")}<b style="flex:1">${n}</b><span class="ad ad${i} center" style="width:20px;height:20px;border-radius:50%;background:${INK};color:#fff">${ic("plus")}</span></div>`).join("")}
          <span class="pay" style="margin-top:auto;height:32px;border-radius:16px;background:${RED};color:#fff;font-weight:700;display:grid;place-items:center">Pay <span class="tot">Rs. 0</span></span>
        </div>
        <div class="s2 abs center" style="inset:0;background:#1E7D46;color:#fff;gap:6px;opacity:0;text-align:center;padding:10px"><span class="center" style="width:50px;height:50px;border-radius:50%;background:#fff;color:#1E7D46">${ic("check")}</span><b style="font-size:14px">Paid · Rs. 1,160</b><span style="font-size:10px;opacity:.85">Your food is coming to table 7</span></div>
      </div></div>
      <div class="kt abs" style="left:262px;top:-200px;width:110px;padding:8px 10px;background:#FBF9F2;font:11px var(--f-mono);color:${INK};box-shadow:0 8px 18px -6px rgba(0,0,0,.5)"><b>KITCHEN</b><br>TABLE 7 · PAID<br>1 × Zinger<br>1 × Fries<br>1 × Lemonade</div>
    </div>`);
    a.at(300, ".scan", [{ opacity: 1, transform: "translateY(0)" }, { opacity: 1, transform: "translateY(86px)" }], { dur: 600, iter: 2, dir: "alternate" });
    a.at(1500, ".scan", [{ opacity: 0 }], { dur: 1 });
    a.at(1500, ".s1", [{ opacity: 0 }, { opacity: 1 }], { dur: 300 });
    let tot = 0;
    [650, 290, 220].forEach((v, i) => { a.press(2000 + i * 400, `.ad${i}`); a.count(2000 + i * 400, ".tot", tot, tot + v, { dur: 300, fmt: rs }); tot += v; });
    a.press(3500, ".pay");
    a.at(3700, ".s2", [{ opacity: 0 }, { opacity: 1 }], { dur: 300 });
    a.at(4000, ".kt", [{ transform: "translateY(0)" }, { transform: "translateY(230px)" }], { dur: 700, ease: SNAP });
  },
};

// w16 · Live Kitchen Counter ─────────────────────────────────
S.w16 = {
  build(a) {
    a.url(0, "/");
    const digit = (i) => `<span class="fd fd${i}" style="position:relative;width:70px;height:96px;border-radius:10px;background:#2A201C;color:#F2B12B;font:800 72px/96px var(--f-display);text-align:center;overflow:hidden;box-shadow:inset 0 -2px 0 rgba(0,0,0,.4)"><span class="v">0</span><i style="position:absolute;left:0;right:0;top:47px;height:2px;background:#1D1715"></i></span>`;
    a.html(`
    <div class="k-web" style="background:#1D1715;color:#fff">
      <div class="nav" style="border-color:#2E2420"><span class="logo" style="color:#F2B12B">${a.esc(a.restaurant)}</span><span>Menu</span><span class="cta" style="background:#F2B12B;color:${INK}">Order now</span></div>
      <div style="text-align:center;padding-top:34px">
        <div class="row" style="gap:6px;justify-content:center;font-size:11px;font-weight:800;letter-spacing:.1em;color:#F2B12B"><span class="lv" style="width:8px;height:8px;border-radius:50%;background:#FF5A3C"></span>LIVE FROM OUR KITCHEN</div>
        <div class="row" style="gap:8px;justify-content:center;margin-top:16px">${digit(0)}${digit(1)}${digit(2)}</div>
        <h2 style="font-size:30px;margin-top:16px">burgers served today</h2>
        <div class="ping k-tag" style="margin-top:14px;background:#2A201C;color:#fff;opacity:0">${ic("check")} New order from Johar Town</div>
      </div>
      <div class="abs" style="left:30px;bottom:20px">${food("burger", "fb", "width:70px;height:70px")}</div><div class="abs" style="right:30px;bottom:20px">${food("fries", "", "width:60px;height:60px")}</div>
      <span class="pp" hidden></span>
    </div>`);
    const show = (n) => String(n).padStart(3, "0").split("").forEach((d, i) => { const v = a.$(`.fd${i} .v`); if (v.textContent !== d) { v.textContent = d; if (!a.reduced) a.$(`.fd${i}`).animate([{ transform: "rotateX(70deg)" }, { transform: "none" }], { duration: 260, easing: SNAP }); } });
    a.count(200, ".pp", 0, 247, { dur: 1800, fmt: (n) => { show(Math.round(n)); return ""; } });
    a.loop(0, ".lv", [{ opacity: 1 }, { opacity: .2 }], { dur: 700, dir: "alternate" });
    [248, 249, 250].forEach((n, i) => {
      const t = 2600 + i * 1100;
      a.call(t, () => show(n));
      a.at(t, ".ping", [{ opacity: 0, transform: "translateY(8px)" }, { opacity: 1, transform: "none", offset: .2 }, { opacity: 1, offset: .8 }, { opacity: i === 2 ? 1 : 0 }], { dur: 1000 });
    });
  },
};

// w17 · AI Chatbot ───────────────────────────────────────────
S.w17 = {
  build(a) {
    a.url(0, "/");
    a.html(`
    <div class="k-web" style="background:#121826;color:#fff">
      <div class="nav" style="border-color:#232B3D"><span class="logo" style="color:#F7C9A8">${a.esc(a.restaurant)}</span><span>Menu</span><span class="row" style="gap:6px;color:#A9B4CC">${ic("moon")} 2:04 AM</span></div>
      <div class="abs" style="left:26px;top:80px;width:230px"><h2 style="font-size:32px;color:#F7C9A8">Up late?<br>So are we.</h2><p style="font-size:12px;color:#A9B4CC;margin-top:8px">Ask our assistant anything about the menu, hours or delivery.</p></div>
      <div class="abs" style="left:40px;bottom:20px;opacity:.6">${food("chai", "", "width:70px;height:70px")}</div>
      <div class="bot abs" style="right:22px;top:58px;bottom:10px;width:320px;border-radius:16px;background:#fff;color:${INK};display:flex;flex-direction:column;overflow:hidden">
        <div class="row" style="gap:8px;padding:10px 12px;background:${RED};color:#fff"><span class="center" style="width:28px;height:28px;border-radius:50%;background:#fff;color:${RED}">${ic("chat")}</span><b style="font-size:12.5px">Menu assistant</b><span class="sp"></span><span style="font-size:10px;opacity:.85">● online</span></div>
        <div style="flex:1;padding:10px;display:flex;flex-direction:column;gap:6px;font-size:11px;background:#FBF7F2;position:relative">
          <div class="m m0" style="align-self:flex-end;max-width:80%;padding:7px 10px;border-radius:12px 12px 2px 12px;background:${INK};color:#fff;opacity:0">Are you open right now?</div>
          <div class="ty ty0" style="position:absolute;left:10px;top:84px;padding:8px 10px;border-radius:12px;background:#fff;opacity:0">• • •</div>
          <div class="m m1" style="align-self:flex-start;max-width:86%;padding:7px 10px;border-radius:12px 12px 12px 2px;background:#fff;box-shadow:0 1px 0 rgba(0,0,0,.06);opacity:0"></div>
          <div class="m m2" style="align-self:flex-end;max-width:80%;padding:7px 10px;border-radius:12px 12px 2px 12px;background:${INK};color:#fff;opacity:0">Is the zinger spicy?</div>
          <div class="m m3" style="align-self:flex-start;max-width:86%;padding:7px 10px;border-radius:12px 12px 12px 2px;background:#fff;box-shadow:0 1px 0 rgba(0,0,0,.06);opacity:0"></div>
        </div>
        <div style="padding:8px;border-top:1px solid #EEE5DC"><div style="height:30px;border-radius:15px;background:#F4EEE8;display:flex;align-items:center;padding:0 12px;font-size:11px;color:#9A8C83">Ask about the menu…</div></div>
      </div>
    </div>`);
    a.show(500, ".m0", { from: "translateY(10px)" });
    a.at(1100, ".ty0", [{ opacity: 0 }, { opacity: 1, offset: .1 }, { opacity: 1, offset: .9 }, { opacity: 0 }], { dur: 900 });
    a.show(2000, ".m1", { dur: 1 });
    a.type(2000, ".m1", "Yes! We're open until 3 AM. Delivery to Johar Town takes about 30 minutes.", { cps: 60 });
    a.show(3700, ".m2", { from: "translateY(10px)" });
    a.show(4400, ".m3", { dur: 1 });
    a.type(4400, ".m3", "It has a medium kick 🌶️. Want it extra spicy? Add our green chutney for Rs. 50.", { cps: 60 });
  },
};

// w18 · Seasonal Themes (interactive) ────────────────────────
S.w18 = {
  try: "tap a season",
  build(a) {
    a.hint("tap a season");
    a.url(0, "/");
    const crescent = (c) => `<svg viewBox="0 0 60 60" width="70" height="70"><path d="M40 8a24 24 0 1 0 0 44 20 20 0 1 1 0-44z" fill="${c}"/></svg>`;
    const lantern = (x, c) => `<div class="abs" style="left:${x}px;top:46px"><div style="width:2px;height:${30 + (x % 3) * 16}px;background:${c};margin:0 auto"></div><div style="width:22px;height:34px;border-radius:8px 8px 4px 4px;background:${c};box-shadow:0 0 18px ${c}"></div></div>`;
    const TH = [
      { k: "ramadan", n: "Ramadan", bg: "linear-gradient(#141E3C,#24305A)", fg: "#F2D27A", h: "Sehri & Iftar deals", sub: "Iftar platter for 4 · Rs. 2,999", art: `${lantern(380, "#F2D27A")}${lantern(440, "#E9A43C")}${lantern(500, "#F2D27A")}<div class="abs" style="right:40px;top:150px">${crescent("#F2D27A")}</div>` },
      { k: "eid", n: "Eid", bg: "linear-gradient(135deg,#0F5E3C,#1E7D46)", fg: "#F7E3A1", h: "Eid Mubarak!", sub: "Family feast · free kheer for every table", art: `<div class="abs" style="right:60px;top:80px">${crescent("#F7E3A1")}</div>${[0, 1, 2, 3, 4, 5].map((i) => `<span class="abs" style="left:${360 + i * 40}px;top:${220 + (i % 2) * 30}px;width:10px;height:10px;transform:rotate(45deg);background:#F7E3A1"></span>`).join("")}` },
      { k: "azadi", n: "14 August", bg: "linear-gradient(90deg,#F4F4EE 22%,#01411C 22%)", fg: "#fff", h: "Azadi deals", sub: "Green Zinger · Rs. 1,947", art: `<div class="abs" style="right:70px;top:80px"><svg viewBox="0 0 80 80" width="110" height="110"><path d="M52 12a30 30 0 1 0 0 56 24 24 0 1 1 0-56z" fill="#fff"/><path d="M58 30l3 8 8 .5-6 5 2 8-7-4.5-7 4.5 2-8-6-5 8-.5z" fill="#fff"/></svg></div>` },
    ];
    a.html(`
    <div class="k-web">
      ${TH.map((t, i) => `<div class="th th${i} abs" style="inset:0;background:${t.bg};color:${t.fg};clip-path:circle(${i === 0 ? 150 : 0}% at 90% 10%)">
        <div class="nav" style="border-color:rgba(255,255,255,.15);${t.k === "azadi" ? "background:#01411C" : ""}"><span class="logo" style="color:${t.fg}">${a.esc(a.restaurant)}</span><span>Menu</span><span class="cta" style="background:${t.fg};color:${INK}">Order now</span></div>
        ${t.art}
        <div class="abs" style="left:${t.k === "azadi" ? 170 : 30}px;top:110px;width:300px"><div style="font-size:11px;font-weight:800;letter-spacing:.1em;opacity:.8">${t.n.toUpperCase()} THEME</div><h2 style="font-size:40px;margin-top:6px">${t.h}</h2><p style="margin-top:8px;font-weight:650">${t.sub}</p></div>
        <div class="abs" style="left:${t.k === "azadi" ? 170 : 30}px;bottom:30px">${food(t.k === "eid" ? "kheer" : t.k === "ramadan" ? "pakora" : "burger", "", "width:80px;height:80px")}</div>
      </div>`).join("")}
      <div class="abs row" style="left:50%;transform:translateX(-50%);bottom:14px;gap:6px;padding:4px;border-radius:18px;background:rgba(255,255,255,.9);z-index:5">${TH.map((t, i) => `<span class="sc sc${i}" data-i="${i}" style="height:26px;padding:0 12px;border-radius:13px;display:grid;place-items:center;font-size:11px;font-weight:700;color:${INK}">${t.n}</span>`).join("")}</div>
    </div>`);
    let cur = 0;
    const to = (i, instant) => {
      if (i === cur) return;
      a.$$(".th").forEach((el, k) => (el.style.zIndex = k === i ? 2 : k === cur ? 1 : 0));
      const el = a.$(`.th${i}`);
      if (a.reduced || instant) el.style.clipPath = "circle(150% at 90% 10%)";
      else el.animate([{ clipPath: "circle(0% at 90% 10%)" }, { clipPath: "circle(150% at 90% 10%)" }], { duration: 900, easing: INOUT, fill: "forwards" }).onfinish = () => (el.style.clipPath = "circle(150% at 90% 10%)");
      a.$$(".sc").forEach((s, k) => { s.style.background = k === i ? INK : "transparent"; s.style.color = k === i ? "#fff" : INK; });
      cur = i;
    };
    a.$$(".sc").forEach((s, k) => { s.style.background = k === 0 ? INK : "transparent"; s.style.color = k === 0 ? "#fff" : INK; });
    a.press(1500, ".sc1"); a.call(1500, () => to(1));
    a.press(3300, ".sc2"); a.call(3300, () => to(2));
    a.end(4400);
    a.tapOn(".sc", (el) => to(+el.dataset.i));
  },
};
