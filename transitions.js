// ════════════════════════════════════════════════════════════
//  Chapter intro art + the three big story transitions.
// ════════════════════════════════════════════════════════════

import { esc } from "./scene-kit.js";

const INK = "#1E1910";

// ── Intro art (one world per chapter) ───────────────────────

export function introArt(appKey, restaurant = "Your Restaurant") {
  const name = esc(restaurant).slice(0, 26);
  if (appKey === "customer")
    return `
<svg viewBox="0 0 500 500" class="ia ia-customer">
  <defs><radialGradient id="lampglow" cx="50%" cy="0%" r="80%"><stop offset="0" stop-color="#FFF1BF" stop-opacity=".95"/><stop offset="1" stop-color="#FFF1BF" stop-opacity="0"/></radialGradient></defs>
  <g class="ia-lamp"><line x1="250" y1="-40" x2="250" y2="40" stroke="${INK}" stroke-width="3"/><path d="M210 70q40-44 80 0z" fill="${INK}"/><ellipse cx="250" cy="200" rx="200" ry="150" fill="url(#lampglow)"/></g>
  <rect x="30" y="330" width="440" height="22" rx="4" fill="#7A3E12"/>
  <rect x="40" y="352" width="420" height="140" fill="#A85A1E"/>
  <g fill="#C9772B">${Array.from({ length: 7 }, (_, i) => `<rect x="${52 + i * 58}" y="364" width="48" height="56" rx="3"/><rect x="${52 + i * 58}" y="428" width="48" height="56" rx="3"/>`).join("")}</g>
  <g transform="translate(176 108) rotate(-4)"><rect width="148" height="240" rx="22" fill="${INK}"/><rect x="8" y="8" width="132" height="224" rx="16" fill="#FFF8EC"/><rect x="18" y="26" width="70" height="8" rx="4" fill="${INK}"/><rect x="18" y="44" width="112" height="56" rx="10" fill="#F2B12B"/><use href="#f-burger" x="66" y="34" width="70" height="70"/><text x="24" y="66" font-family="Bricolage Grotesque" font-weight="800" font-size="13" fill="${INK}">ZINGER</text><text x="24" y="82" font-family="Instrument Sans" font-weight="700" font-size="10" fill="${INK}">Rs. 650</text><g fill="#EFE6D2"><rect x="18" y="110" width="52" height="52" rx="8"/><rect x="78" y="110" width="52" height="52" rx="8"/><rect x="18" y="170" width="52" height="40" rx="8"/><rect x="78" y="170" width="52" height="40" rx="8"/></g><use href="#f-karahi" x="20" y="112" width="48" height="48"/><use href="#f-biryani" x="80" y="112" width="48" height="48"/><use href="#f-fries" x="26" y="170" width="38" height="38"/><use href="#f-drink" x="86" y="170" width="38" height="38"/></g>
  <use href="#f-karahi" x="34" y="232" width="140" height="140"/>
  <use href="#f-drink" x="352" y="214" width="96" height="124"/>
  <g class="ia-steam" fill="none" stroke="#FFF6E2" stroke-width="5" stroke-linecap="round" opacity=".8"><path d="M86 250q-10-14 0-28t0-28"/><path d="M116 246q-10-14 0-28t0-28"/></g>
</svg>`;
  if (appKey === "rider")
    return `
<svg viewBox="0 0 500 500" class="ia ia-rider">
  <circle cx="390" cy="96" r="38" fill="#F4E9C8"/><circle cx="406" cy="86" r="34" fill="#0B2928"/>
  <g fill="#ECF3EC" opacity=".7"><circle cx="80" cy="60" r="2"/><circle cx="160" cy="110" r="1.6"/><circle cx="260" cy="50" r="2"/><circle cx="320" cy="150" r="1.4"/><circle cx="460" cy="190" r="1.8"/><circle cx="40" cy="170" r="1.4"/></g>
  <g fill="#123B39"><rect x="0" y="210" width="90" height="170"/><rect x="96" y="170" width="70" height="210"/><rect x="172" y="236" width="110" height="144"/><rect x="290" y="190" width="80" height="190"/><rect x="376" y="226" width="124" height="154"/></g>
  <g fill="#FFC24B" opacity=".75"><rect x="112" y="190" width="12" height="14"/><rect x="138" y="226" width="12" height="14"/><rect x="190" y="256" width="12" height="14"/><rect x="306" y="214" width="12" height="14"/><rect x="330" y="262" width="12" height="14"/><rect x="398" y="248" width="12" height="14"/><rect x="20" y="236" width="12" height="14"/></g>
  <g><rect x="440" y="250" width="6" height="140" fill="#2C4A47"/><path d="M443 254q-30-4-40 10" stroke="#2C4A47" stroke-width="6" fill="none"/><ellipse cx="404" cy="268" rx="10" ry="5" fill="#FFC24B"/><path d="M404 270L340 400H468z" fill="#FFC24B" opacity=".12"/></g>
  <rect x="0" y="380" width="500" height="120" fill="#06201F"/>
  <g class="ia-road" fill="#ECF3EC" opacity=".5">${Array.from({ length: 9 }, (_, i) => `<rect x="${i * 70 - 20}" y="436" width="38" height="6" rx="3"/>`).join("")}</g>
  <path class="ia-beam" d="M330 352L520 300V420z" fill="#FFE08A" opacity=".22"/>
  <use href="#bike" x="150" y="250" width="220" height="165" class="ia-bike"/>
</svg>`;
  if (appKey === "website")
    return `
<svg viewBox="0 0 500 500" class="ia ia-website">
  <rect x="40" y="60" width="420" height="420" fill="#FFF6EE"/>
  <g>${Array.from({ length: 7 }, (_, i) => `<path d="M${40 + i * 60} 120h60v26q-30 18-60 0z" fill="${i % 2 ? "#FFFFFF" : "#8E2312"}"/>`).join("")}</g>
  <rect x="40" y="70" width="420" height="52" fill="#1D1715"/>
  <text x="250" y="105" text-anchor="middle" font-family="Bricolage Grotesque" font-weight="800" font-size="24" letter-spacing="2" fill="#FFF6EE">${name.toUpperCase()}</text>
  <g transform="translate(78 176)"><rect width="344" height="230" rx="12" fill="#fff" stroke="${INK}" stroke-width="4"/><rect width="344" height="28" rx="12" fill="#ECE6DF"/><rect y="16" width="344" height="12" fill="#ECE6DF"/><circle cx="16" cy="14" r="5" fill="#CFC5BA"/><circle cx="32" cy="14" r="5" fill="#CFC5BA"/><rect x="60" y="7" width="240" height="14" rx="7" fill="#fff"/>
    <rect x="18" y="48" width="150" height="22" rx="4" fill="#1D1715"/><rect x="18" y="78" width="120" height="10" rx="5" fill="#C9BFB4"/><rect x="18" y="96" width="96" height="10" rx="5" fill="#C9BFB4"/><rect x="18" y="122" width="96" height="30" rx="15" fill="#C2321C"/>
    <circle cx="258" cy="110" r="66" fill="#F2B12B"/><use href="#f-burger" x="196" y="48" width="124" height="124"/>
    <g fill="#F4EDE6"><rect x="18" y="170" width="96" height="46" rx="8"/><rect x="124" y="170" width="96" height="46" rx="8"/><rect x="230" y="170" width="96" height="46" rx="8"/></g><use href="#f-karahi" x="44" y="170" width="44" height="44"/><use href="#f-biryani" x="150" y="170" width="44" height="44"/><use href="#f-fries" x="258" y="172" width="40" height="40"/></g>
  <rect x="210" y="414" width="80" height="66" fill="#8E2312"/><circle cx="276" cy="450" r="4" fill="#F2B12B"/>
  <rect x="20" y="478" width="460" height="10" rx="5" fill="#1D1715" opacity=".3"/>
</svg>`;
  return `
<svg viewBox="0 0 500 500" class="ia ia-control">
  <g opacity=".5" stroke="#5C6B65" stroke-width="2">${Array.from({ length: 8 }, (_, i) => `<line x1="0" y1="${i * 46}" x2="500" y2="${i * 46}"/>`).join("")}${Array.from({ length: 11 }, (_, i) => `<line x1="${i * 50}" y1="0" x2="${i * 50}" y2="340"/>`).join("")}</g>
  <g class="ia-lamps">${[110, 250, 390].map((x) => `<line x1="${x}" y1="0" x2="${x}" y2="60" stroke="#1C2320" stroke-width="3"/><path d="M${x - 34} 86q34-40 68 0z" fill="#1C2320"/><path d="M${x - 30} 86L${x - 70} 260H${x + 70}L${x + 30} 86z" fill="#F2A33A" opacity=".16"/><ellipse cx="${x}" cy="88" rx="26" ry="6" fill="#FFB648"/>`).join("")}</g>
  <rect x="20" y="150" width="460" height="10" rx="3" fill="#9AA6A1"/>
  <g class="ia-tickets">${[60, 140, 220, 300, 380].map((x, i) => `<g transform="translate(${x} 160) rotate(${(i % 2 ? 3 : -3)})"><rect width="62" height="${90 + (i % 3) * 14}" fill="#F7F6F0"/><rect x="8" y="10" width="40" height="6" fill="#1C2320"/><rect x="8" y="24" width="46" height="4" fill="#9AA6A1"/><rect x="8" y="34" width="34" height="4" fill="#9AA6A1"/><rect x="8" y="44" width="42" height="4" fill="#9AA6A1"/><rect x="8" y="60" width="24" height="6" fill="#C2321C"/></g>`).join("")}</g>
  <rect x="0" y="330" width="500" height="170" fill="#BCC6C1"/><rect x="0" y="330" width="500" height="14" fill="#E3E8E5"/>
  <g transform="translate(150 230)"><rect width="200" height="130" rx="8" fill="#1C2320"/><rect x="8" y="8" width="184" height="110" rx="3" fill="#F2F1EA"/><rect x="8" y="8" width="26" height="110" fill="#1C2320"/><rect x="14" y="16" width="14" height="10" rx="3" fill="#F2C14E"/><g fill="#fff" stroke="#DAD8CE"><rect x="42" y="16" width="70" height="44" rx="4"/><rect x="118" y="16" width="66" height="44" rx="4"/><rect x="42" y="66" width="70" height="44" rx="4"/><rect x="118" y="66" width="66" height="44" rx="4"/></g><rect x="48" y="22" width="40" height="6" fill="#1C2320"/><rect x="48" y="48" width="24" height="7" rx="3" fill="#2E8B57"/><rect x="124" y="22" width="40" height="6" fill="#1C2320"/><rect x="124" y="48" width="24" height="7" rx="3" fill="#F2C14E"/><rect x="88" y="130" width="24" height="26" fill="#1C2320"/><rect x="60" y="154" width="80" height="8" rx="4" fill="#1C2320"/></g>
  <g transform="translate(372 300)"><rect width="84" height="56" rx="8" fill="#2A302D"/><rect x="12" y="-4" width="60" height="8" fill="#111"/><g class="ia-print"><rect x="18" y="-40" width="48" height="40" fill="#F7F6F0"/><rect x="24" y="-32" width="30" height="4" fill="#1C2320"/><rect x="24" y="-22" width="36" height="3" fill="#9AA6A1"/></g><circle cx="70" cy="44" r="4" fill="#4CD07D"/></g>
</svg>`;
}

// ── Story transitions ───────────────────────────────────────

const EO = "cubic-bezier(.2,.8,.2,1)";
const IO = "cubic-bezier(.65,0,.35,1)";
const IN = "cubic-bezier(.6,0,.8,.4)";

const bikeFront = `
<svg viewBox="0 0 200 230" class="t-bikefront">
  <path d="M60 120q40-30 80 0" fill="#1F6F5F"/><circle cx="100" cy="44" r="28" fill="#F4F1EA" stroke="#1E1910" stroke-width="3"/><rect x="80" y="38" width="40" height="14" rx="6" fill="#33495A"/>
  <path d="M40 70h120" stroke="#1E1910" stroke-width="7" stroke-linecap="round"/><path d="M46 70l-10-36M154 70l10-36" stroke="#1E1910" stroke-width="3"/><circle cx="34" cy="30" r="9" fill="#9AA" stroke="#1E1910" stroke-width="3"/><circle cx="166" cy="30" r="9" fill="#9AA" stroke="#1E1910" stroke-width="3"/>
  <path d="M60 74l24 36M140 74l-24 36" stroke="#1F6F5F" stroke-width="10" stroke-linecap="round"/>
  <rect x="88" y="150" width="24" height="76" rx="10" fill="#1A1A1A"/><path d="M78 150q22-22 44 0" fill="#C2321C" stroke="#1E1910" stroke-width="3"/>
  <circle cx="100" cy="118" r="30" fill="#2A2A2A" stroke="#1E1910" stroke-width="3"/><circle cx="100" cy="118" r="22" fill="#FFF3C4"/>
</svg>`;

/**
 * Plays the transition from one chapter to the next.
 * onCover() is called once the screen is fully covered (render the next screen then).
 * Returns { skip() }.
 */
export function playTransition(from, to, overlay, { onCover, onDone }) {
  const timers = [];
  const anims = [];
  let covered = false;
  let finished = false;
  const at = (t, fn) => timers.push(setTimeout(fn, t));
  const A = (el, kf, o) => { const a = el.animate(kf, { fill: "forwards", easing: EO, ...o }); anims.push(a); return a; };
  const cover = () => { if (!covered) { covered = true; onCover(); } };
  const finish = () => {
    if (finished) return;
    finished = true;
    timers.forEach(clearTimeout);
    anims.forEach((a) => a.cancel());
    cover();
    overlay.classList.remove("on");
    overlay.innerHTML = "";
    overlay.onclick = null;
    onDone();
  };

  overlay.innerHTML = `<div class="layer stage-t"></div><span class="skiphint">Tap to skip</span>`;
  overlay.classList.add("on");
  overlay.onclick = finish;
  const L = overlay.querySelector(".stage-t");
  const vw = innerWidth, vh = innerHeight;
  const diag = Math.hypot(vw, vh);

  if (from === "customer" && to === "rider") {
    L.innerHTML = `
      <div class="t-bg" style="position:absolute;inset:0;background:#F2B12B"></div>
      <div class="t-night" style="position:absolute;inset:0;background:radial-gradient(60% 50% at 80% 10%,#1C4A47,#0B2928 70%);opacity:0">
        <div style="position:absolute;right:14%;top:12%;width:9vmin;height:9vmin;border-radius:50%;box-shadow:-2.2vmin 1.4vmin 0 0 #F4E9C8"></div>
      </div>
      <div class="t-ground" style="position:absolute;left:0;right:0;top:66%;height:3px;background:rgba(30,25,16,.6)"></div>
      <div class="t-phone" style="position:absolute;left:50%;top:50%;width:min(42vmin,260px);aspect-ratio:1/2;margin:calc(min(42vmin,260px) * -1) 0 0 calc(min(42vmin,260px) / -2);border-radius:28px;background:#1E1910;padding:8px">
        <div style="width:100%;height:100%;border-radius:22px;background:#FFF8EC;display:grid;place-items:center">
          <div class="t-card" style="width:80%;padding:14px;border-radius:14px;background:#fff;box-shadow:0 10px 24px -12px rgba(0,0,0,.4);font:700 15px 'Instrument Sans';color:#1E1910;text-align:center">
            <svg viewBox="0 0 100 100" width="70%"><use href="#f-burger"/></svg><div>Order #1042</div><div style="font-weight:600;font-size:12px;color:#2E8B57">Ready for pickup</div>
          </div>
        </div>
      </div>
      <svg class="t-bag" viewBox="0 0 100 100" style="position:absolute;left:50%;top:66%;width:min(22vmin,150px);margin:calc(min(22vmin,150px) * -0.92) 0 0 calc(min(22vmin,150px) / -2);opacity:0"><use href="#bag"/></svg>
      <svg class="t-bike" viewBox="0 0 120 90" style="position:absolute;left:50%;top:66%;width:min(50vmin,360px);margin:calc(min(50vmin,360px) * -0.72) 0 0 calc(min(50vmin,360px) / -2);transform:translateX(-120vw)"><use href="#bike"/></svg>
      <div class="t-road" style="position:absolute;inset:0;background:#0B2928;transform:translateX(-101%)">
        <div style="position:absolute;left:0;right:0;top:50%;height:10px;margin-top:-5px;background:repeating-linear-gradient(90deg,#ECF3EC 0 60px,transparent 60px 110px);opacity:.6"></div>
      </div>`;
    const q = (s) => L.querySelector(s);
    A(overlay, [{ opacity: 0 }, { opacity: 1 }], { duration: 220 });
    A(q(".t-card"), [{ transform: "scale(1)" }, { transform: "scale(1.06)" }, { transform: "scale(.3) rotate(-8deg)", opacity: 0 }], { duration: 520, delay: 260, easing: IO });
    A(q(".t-phone"), [{ transform: "none" }, { transform: `translateY(${vh}px) rotate(8deg)` }], { duration: 520, delay: 640, easing: IN });
    A(q(".t-bag"), [{ opacity: 0, transform: "translateY(-40%) scale(.4)" }, { opacity: 1, transform: "translateY(-6%) scale(1.08)" }, { opacity: 1, transform: "none" }], { duration: 520, delay: 560, easing: EO });
    A(q(".t-bike"), [{ transform: "translateX(-120vw)" }, { transform: "translateX(-8%)" }], { duration: 640, delay: 900, easing: "cubic-bezier(.15,.7,.25,1)" });
    A(q(".t-bag"), [{ transform: "none", opacity: 1 }, { transform: "translate(-62%, -78%) scale(.62)", opacity: 1 }, { transform: "translate(-78%, -52%) scale(.4)", opacity: 0 }], { duration: 420, delay: 1420, easing: IO });
    A(q(".t-night"), [{ opacity: 0 }, { opacity: 1 }], { duration: 600, delay: 1380 });
    A(q(".t-ground"), [{ background: "rgba(30,25,16,.6)" }, { background: "rgba(236,243,236,.25)" }], { duration: 600, delay: 1380 });
    A(q(".t-bike"), [{ transform: "translateX(-8%)" }, { transform: "translateX(130vw)" }], { duration: 560, delay: 1820, easing: IN });
    A(q(".t-road"), [{ transform: "translateX(-101%)" }, { transform: "translateX(0)" }], { duration: 380, delay: 1900, easing: IO });
    at(2290, cover);
    A(q(".t-road"), [{ transform: "translateX(0)" }, { transform: "translateX(101%)" }], { duration: 420, delay: 2340, easing: IO });
    A(overlay.querySelector(".skiphint"), [{ opacity: 1 }, { opacity: 0 }], { duration: 200, delay: 2300 });
    at(2780, finish);
  } else if (from === "rider" && to === "website") {
    const r = Math.ceil(diag / 2) + 40;
    L.innerHTML = `
      <div style="position:absolute;inset:0;background:radial-gradient(60% 50% at 50% 60%,#123B39,#0B2928)"></div>
      <div class="t-road2" style="position:absolute;left:0;right:0;bottom:0;height:34%;background:#06201F"></div>
      <div class="t-front" style="position:absolute;left:50%;top:58%;width:min(30vmin,200px);margin:calc(min(30vmin,200px) * -0.6) 0 0 calc(min(30vmin,200px) / -2)">${bikeFront}</div>
      <div class="t-light" style="position:absolute;left:50%;top:58%;width:20px;height:20px;margin:-10px 0 0 -10px;border-radius:50%;background:#FFF3C4;box-shadow:0 0 40px 20px rgba(255,236,170,.6);transform:scale(0)"></div>
      <div class="t-tomato" style="position:absolute;inset:0;background:#C2321C;opacity:0"></div>
      <div class="t-win" style="position:absolute;inset:0;background:#FFFFFF;opacity:0;clip-path:inset(0 0 0 0 round 0px)">
        <div style="position:absolute;left:0;right:0;top:0;height:34px;background:#ECE6DF;display:flex;align-items:center;gap:6px;padding:0 12px"><i style="width:10px;height:10px;border-radius:50%;background:#CFC5BA"></i><i style="width:10px;height:10px;border-radius:50%;background:#CFC5BA"></i><span style="margin-left:10px;height:20px;flex:1;max-width:420px;border-radius:10px;background:#fff"></span></div>
        <div class="t-hero" style="position:absolute;left:14%;top:30%;opacity:0;font:800 clamp(28px,6vmin,64px)/.95 'Bricolage Grotesque';color:#1D1715;letter-spacing:-.03em">Fresh off<br>the grill.<div style="margin-top:18px;width:150px;height:44px;border-radius:22px;background:#C2321C"></div></div>
        <svg class="t-dish" viewBox="0 0 100 100" style="position:absolute;right:12%;top:24%;width:min(40vmin,340px);opacity:0"><use href="#f-burger"/></svg>
      </div>`;
    const q = (s) => L.querySelector(s);
    A(overlay, [{ opacity: 0 }, { opacity: 1 }], { duration: 220 });
    A(q(".t-front"), [{ transform: "scale(.5) translateY(30%)" }, { transform: "scale(1.15)" }], { duration: 700, easing: "cubic-bezier(.4,0,.6,1)" });
    A(q(".t-light"), [{ transform: "scale(0)" }, { transform: "scale(1.6)" }], { duration: 300, delay: 200 });
    A(q(".t-light"), [{ transform: "scale(1.6)" }, { transform: `scale(${(r * 2) / 20})` }], { duration: 600, delay: 640, easing: "cubic-bezier(.7,0,.9,.6)" });
    at(1240, cover);
    A(q(".t-tomato"), [{ opacity: 0 }, { opacity: 1 }], { duration: 10, delay: 1240 });
    A(q(".t-win"), [{ opacity: 1, clipPath: "inset(0 0 0 0 round 0px)" }, { opacity: 1, clipPath: "inset(12% 9% 12% 9% round 18px)" }], { duration: 560, delay: 1250, easing: IO });
    A(q(".t-hero"), [{ opacity: 0, transform: "translateY(20px)" }, { opacity: 1, transform: "none" }], { duration: 420, delay: 1600 });
    A(q(".t-dish"), [{ opacity: 0, transform: "scale(.6) rotate(-12deg)" }, { opacity: 1, transform: "none" }], { duration: 520, delay: 1680, easing: "cubic-bezier(.3,1.5,.5,1)" });
    A(q(".t-win"), [{ opacity: 1 }, { opacity: 0, transform: "scale(1.04)" }], { duration: 360, delay: 2220 });
    A(overlay, [{ opacity: 1 }, { opacity: 0 }], { duration: 300, delay: 2340 });
    at(2660, finish);
  } else if (from === "website" && to === "control") {
    // scale needed for the monitor's screen to fill the viewport
    const mw = Math.min(vw * 0.5, 560);
    const mh = mw * 0.62;
    const sFill = Math.max(vw / mw, vh / mh) * 1.02;
    L.innerHTML = `
      <div class="t-bgw" style="position:absolute;inset:0;background:#C2321C"></div>
      <div class="t-kitchen" style="position:absolute;inset:0;opacity:0;background:
        repeating-linear-gradient(0deg,transparent 0 44px,rgba(255,255,255,.08) 44px 46px),
        repeating-linear-gradient(90deg,transparent 0 44px,rgba(255,255,255,.08) 44px 46px),
        linear-gradient(180deg,#5B6B64,#46544E 62%,#BCC6C1 62%,#9AA6A1)">
        ${[22, 50, 78].map((x) => `<div style="position:absolute;left:${x}%;top:0;width:2px;height:9%;background:#1C2320"></div><div style="position:absolute;left:calc(${x}% - 40px);top:9%;width:82px;height:26px;border-radius:40px 40px 0 0;background:#1C2320"></div><div style="position:absolute;left:calc(${x}% - 30px);top:calc(9% + 22px);width:62px;height:10px;border-radius:50%;background:#FFB648;box-shadow:0 10px 60px 20px rgba(255,170,60,.25)"></div>`).join("")}
      </div>
      <div class="t-mon" style="position:absolute;left:50%;top:44%;width:${mw}px;height:${mh}px;margin:${-mh / 2}px 0 0 ${-mw / 2}px;transform:scale(${sFill})">
        <div style="position:absolute;inset:-14px -14px -18px;border-radius:14px;background:#1A1D1F"></div>
        <div style="position:absolute;left:50%;top:calc(100% + 18px);width:90px;height:50px;margin-left:-45px;background:#22272A;clip-path:polygon(30% 0,70% 0,82% 100%,18% 100%)"></div>
        <div style="position:absolute;left:50%;top:calc(100% + 64px);width:200px;height:12px;margin-left:-100px;border-radius:6px;background:#22272A"></div>
        <div style="position:absolute;inset:0;background:#fff;overflow:hidden">
          <div style="height:9%;background:#ECE6DF"></div>
          <div style="position:absolute;left:8%;top:28%;font:800 ${mw / 12}px/.95 'Bricolage Grotesque';color:#1D1715;letter-spacing:-.03em">Fresh off<br>the grill.</div>
          <svg viewBox="0 0 100 100" style="position:absolute;right:8%;top:18%;width:44%"><use href="#f-burger"/></svg>
        </div>
      </div>
      <div class="t-printer" style="position:absolute;left:calc(50% + ${mw / 2 + 40}px);top:calc(44% + ${mh / 2 - 20}px);width:110px;height:64px;border-radius:10px;background:#2A302D;opacity:0">
        <div style="position:absolute;left:14px;right:14px;top:-4px;height:8px;background:#111"></div>
        ${[0, 1, 2].map((i) => `<div class="t-tk t-tk${i}" style="position:absolute;left:22px;bottom:60px;width:66px;height:90px;background:#F7F6F0;transform-origin:50% 100%;transform:scaleY(0);box-shadow:0 6px 10px -6px rgba(0,0,0,.4)"><div style="margin:10px 8px 0;height:6px;background:#1C2320"></div><div style="margin:8px 8px 0;height:4px;background:#9AA6A1"></div><div style="margin:6px 8px 0;height:4px;width:60%;background:#9AA6A1"></div><div style="margin:10px 8px 0;height:6px;width:40%;background:#C2321C"></div></div>`).join("")}
      </div>`;
    const q = (s) => L.querySelector(s);
    A(overlay, [{ opacity: 0 }, { opacity: 1 }], { duration: 240 });
    at(260, cover);
    A(q(".t-mon"), [{ transform: `scale(${sFill})` }, { transform: "scale(1)" }], { duration: 900, delay: 280, easing: "cubic-bezier(.5,0,.2,1)" });
    A(q(".t-kitchen"), [{ opacity: 0 }, { opacity: 1 }], { duration: 600, delay: 520 });
    A(q(".t-printer"), [{ opacity: 0, transform: "translateY(20px)" }, { opacity: 1, transform: "none" }], { duration: 300, delay: 1100 });
    [0, 1, 2].forEach((i) => {
      A(q(`.t-tk${i}`), [{ transform: "scaleY(0)" }, { transform: "scaleY(1)" }], { duration: 300, delay: 1250 + i * 260, easing: "steps(6)" });
      A(q(`.t-tk${i}`), [{ transform: "scaleY(1)" }, { transform: `translate(${-200 - i * 120}px, -${vh * 0.32}px) rotate(${-4 + i * 4}deg)` }], { duration: 380, delay: 1560 + i * 260, easing: IO });
    });
    A(overlay, [{ opacity: 1 }, { opacity: 0 }], { duration: 340, delay: 2300 });
    at(2660, finish);
  } else {
    finish();
  }
  return { skip: finish };
}
