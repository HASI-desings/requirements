// Validates the client's choices and turns them into Markdown.
// Pure functions only: runs the same in the browser and in Node tests.

import { APPS, FEATURES, FEATURE_BY_ID, TIER_LABEL, featuresOf } from "./features.js";

export const LIMITS = Object.freeze({
  name: 80,
  restaurant: 100,
  phone: 30,
  note: 600,
  comments: 4000,
});

const TZ = "Asia/Karachi";

// ── Text cleaning ────────────────────────────────────────────

// Remove control characters (keeping newlines where allowed) and trim.
export function cleanText(value, { max, multiline = false } = {}) {
  if (value == null) return "";
  let s = String(value).normalize("NFC");
  s = s.replace(/\r\n?/g, "\n");
  s = multiline
    ? s.replace(/[\u0000-\u0009\u000B-\u001F\u007F\u2028\u2029]/g, "")
    : s.replace(/[\u0000-\u001F\u007F\u2028\u2029]/g, " ");
  s = multiline ? s.replace(/\n{3,}/g, "\n\n") : s.replace(/\s+/g, " ");
  s = s.trim();
  if (max && s.length > max) s = s.slice(0, max).trim();
  return s;
}

// Escape text typed by the client so it cannot break or inject Markdown/HTML.
export function escapeMd(value) {
  return String(value)
    .replace(/\\/g, "\\\\")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/([`*_\[\]{}()#|~!])/g, "\\$1")
    .replace(/^(\s*)([-+=])/gm, "$1\\$2")
    .replace(/^(\s*\d+)([.)])/gm, "$1\\$2");
}

// ── Validation ───────────────────────────────────────────────

/**
 * input = { client: {name, restaurant, phone}, selected: [ids], notes: {id: text}, comments }
 * returns { ok, errors: [..], data }  (data is cleaned and safe to build from)
 */
export function validateInput(input) {
  const errors = [];
  const src = input && typeof input === "object" ? input : {};
  const client = src.client && typeof src.client === "object" ? src.client : {};

  const name = cleanText(client.name, { max: LIMITS.name });
  const restaurant = cleanText(client.restaurant, { max: LIMITS.restaurant });
  const phone = cleanText(client.phone, { max: LIMITS.phone });

  if (phone && !/^[+()\d\s-]{5,30}$/.test(phone)) errors.push("Phone number looks invalid.");

  const rawSel = Array.isArray(src.selected) ? src.selected : [];
  const seen = new Set();
  for (const id of rawSel) {
    if (typeof id !== "string" || !FEATURE_BY_ID[id]) {
      errors.push(`Unknown feature id: ${String(id).slice(0, 20)}`);
      continue;
    }
    if (seen.has(id)) {
      errors.push(`Duplicate feature id: ${id}`);
      continue;
    }
    seen.add(id);
  }
  // Keep the canonical feature order.
  const selected = FEATURES.filter((f) => seen.has(f.id)).map((f) => f.id);

  const notes = {};
  const rawNotes = src.notes && typeof src.notes === "object" ? src.notes : {};
  for (const [id, text] of Object.entries(rawNotes)) {
    if (!FEATURE_BY_ID[id]) {
      errors.push(`Note for unknown feature id: ${String(id).slice(0, 20)}`);
      continue;
    }
    const t = cleanText(text, { max: LIMITS.note, multiline: true });
    if (t) notes[id] = t;
  }

  const comments = cleanText(src.comments, { max: LIMITS.comments, multiline: true });

  return {
    ok: errors.length === 0,
    errors,
    data: { client: { name, restaurant, phone }, selected, notes, comments },
  };
}

// ── Owner-only rules ─────────────────────────────────────────

const EXTRA_WORK_RULES = [
  [["c18"], "Order type settings and separate pickup and dine-in queues"],
  [["c19"], "Scheduled order queue"],
  [["c20", "c21", "c22"], "Loyalty, referral and wallet settings with balance history"],
  [["c25"], "Support chat inbox"],
  [["c26"], "Urdu and English fields for every menu item"],
  [["c27"], "Upsell rules"],
  [["c28", "w10"], "Table and booking management"],
  [["c29"], "Complaints and refund approval"],
  [["c15", "w12"], "Review moderation"],
  [["r11", "r13"], "Delivery proof and failed delivery log"],
  [["r14", "r17"], "Rider attendance and performance reports"],
  [["r15"], "Rider cash settlement screen"],
  [["w11"], "Catering inquiry inbox"],
  [["w15"], "Table setup, QR code generation and table orders"],
  [["w17"], "Chatbot information editor"],
  [["w18"], "Theme scheduler"],
];

export function extraWork(selectedIds) {
  const sel = new Set(selectedIds);
  return EXTRA_WORK_RULES.filter(([ids]) => ids.some((id) => sel.has(id))).map(([ids, text]) => ({
    text,
    because: ids.filter((id) => sel.has(id)),
  }));
}

export function runningCosts(selectedIds) {
  const sel = new Set(selectedIds);
  const any = (...ids) => ids.filter((id) => sel.has(id));
  const out = [];
  const add = (text, because) => out.push({ text, because });
  if (sel.has("c01")) add("SMS for login codes", ["c01"]);
  const maps = any("c05", "c07", "c10", "s05");
  if (maps.length) add("Maps usage", maps);
  if (sel.has("c08")) add("Payment merchant account and transaction fees", ["c08"]);
  const ai = any("c30", "c31", "w17");
  if (ai.length) add("AI usage", ai);
  const mobile = [...sel].filter((id) => id[0] === "c" || id[0] === "r");
  if (mobile.length) add("Google Play developer account", ["any customer or rider feature"]);
  const customer = [...sel].filter((id) => id[0] === "c");
  if (customer.length) add("Apple Developer account", ["any customer feature"]);
  add("Hosting, database and domain", ["always"]);
  return out;
}

// ── Dates, ids, filenames ────────────────────────────────────

export function karachiParts(date = new Date()) {
  const fmt = new Intl.DateTimeFormat("en-GB", {
    timeZone: TZ,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
  const p = Object.fromEntries(fmt.formatToParts(date).map((x) => [x.type, x.value]));
  const hour = p.hour === "24" ? "00" : p.hour;
  return { ymd: `${p.year}-${p.month}-${p.day}`, hm: `${hour}:${p.minute}` };
}

export function newSubmissionId(rand = globalThis.crypto) {
  const bytes = new Uint8Array(6);
  rand.getRandomValues(bytes);
  return Array.from(bytes, (b) => (b % 36).toString(36)).join("") +
    Date.now().toString(36).slice(-4);
}

export function slugify(text) {
  const s = String(text || "")
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40)
    .replace(/-+$/g, "");
  return /[a-z]/.test(s) ? s : "client";
}

export const FILENAME_RE = /^report-[a-z0-9]+(?:-[a-z0-9]+)*\.md$/;

export function reportFileName(restaurant, submissionId, date = new Date()) {
  const id = String(submissionId || "").toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 16) || "x";
  const name = `report-${slugify(restaurant)}-${karachiParts(date).ymd}-${id}.md`;
  if (!FILENAME_RE.test(name)) throw new Error("Unsafe file name");
  return name;
}

// ── Markdown ─────────────────────────────────────────────────

const quoteBlock = (text) =>
  escapeMd(text)
    .split("\n")
    .map((l) => `> ${l}`)
    .join("\n");

const inline = (text) => escapeMd(text).replace(/\n+/g, " / ");

/**
 * audience: "owner" (uploaded, includes internal sections) or "client" (download copy).
 */
export function buildReport(data, { audience = "owner", submissionId = "", date = new Date() } = {}) {
  const { client, selected, notes, comments } = data;
  const sel = new Set(selected);
  const when = karachiParts(date);
  const L = [];

  L.push(`# Feature Selection: ${client.restaurant ? inline(client.restaurant) : "Client"}`, "");
  if (client.name) L.push(`- **Client:** ${inline(client.name)}`);
  if (client.phone) L.push(`- **Phone:** ${inline(client.phone)}`);
  L.push(`- **Date:** ${when.ymd} ${when.hm} (Asia/Karachi)`);
  if (submissionId) L.push(`- **Submission id:** ${escapeMd(submissionId)}`);
  L.push("");

  // Summary
  L.push("## Summary", "", "| App | Selected | Total |", "|---|---:|---:|");
  let total = 0;
  for (const app of APPS) {
    const fs = featuresOf(app.key);
    const n = fs.filter((f) => sel.has(f.id)).length;
    total += n;
    L.push(`| ${app.name} | ${n} | ${fs.length} |`);
  }
  L.push(`| **Overall** | **${total}** | **${FEATURES.length}** |`, "");

  // Selected
  L.push("## Selected Features", "");
  for (const app of APPS) {
    const fs = featuresOf(app.key).filter((f) => sel.has(f.id));
    L.push(`### ${app.name} (${fs.length})`, "");
    if (!fs.length) {
      L.push("_Nothing selected._", "");
      continue;
    }
    for (const tier of ["essential", "upgrade"]) {
      const group = fs.filter((f) => f.tier === tier);
      if (!group.length) continue;
      L.push(`#### ${TIER_LABEL[tier]}`, "");
      for (const f of group) {
        L.push(`- [x] **${f.name}** (${f.id}): ${f.definition}`);
        if (notes[f.id]) L.push(`  - Client note: ${inline(notes[f.id])}`);
      }
      L.push("");
    }
  }

  // Essentials removed
  const removed = FEATURES.filter((f) => f.tier === "essential" && !sel.has(f.id));
  L.push("## Essentials the Client Removed", "");
  if (!removed.length) L.push("None. Every essential feature is included.", "");
  else {
    L.push("Anything here needs a conversation.", "");
    for (const f of removed) {
      L.push(`- **${f.name}** (${f.id}), ${APPS.find((a) => a.key === f.app).name}`);
      if (notes[f.id]) L.push(`  - Client note: ${inline(notes[f.id])}`);
    }
    L.push("");
  }

  // Not selected (all unselected, short)
  L.push("## Not Selected", "");
  let anyMissing = false;
  for (const app of APPS) {
    const fs = featuresOf(app.key).filter((f) => !sel.has(f.id));
    if (!fs.length) continue;
    anyMissing = true;
    L.push(`- **${app.name}:** ${fs.map((f) => `${f.name} (${f.id})`).join(", ")}`);
  }
  if (!anyMissing) L.push("Nothing. Every feature was selected.");
  L.push("");

  if (audience === "owner") {
    const work = extraWork(selected);
    L.push("## Extra Work Needed in the Control System", "");
    if (!work.length) L.push("No extra admin screens needed beyond the core system.");
    for (const w of work) L.push(`- ${w.text} (for ${w.because.join(", ")})`);
    L.push("");

    L.push("## Running Costs to Discuss", "");
    for (const c of runningCosts(selected)) L.push(`- ${c.text} (${c.because.join(", ")})`);
    L.push("");
  }

  L.push("## Client Comments", "");
  L.push(comments ? quoteBlock(comments) : "_No comments._");
  L.push("");

  return L.join("\n");
}
