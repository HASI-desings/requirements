// Run with: node --test test.mjs   (or npm test)
import test from "node:test";
import assert from "node:assert/strict";

import { APPS, FEATURES, FEATURE_IDS, featuresOf, RESTAURANT_NAME, BRAND_NAME, WHATSAPP_NUMBER } from "./features.js";
import {
  validateInput, buildReport, reportFileName, slugify, escapeMd, extraWork, runningCosts,
  newSubmissionId, FILENAME_RE, LIMITS,
} from "./report.js";
import { uploadReport, isDuplicateError, BUCKET } from "./supabase.js";
import { SCENES } from "./scenes.js";

const FIXED_DATE = new Date("2026-12-18T19:30:00Z"); // 00:30 on the 19th in Karachi

const baseInput = (over = {}) => ({
  client: { name: "Ahmed Raza", restaurant: "Lahore Grill House", phone: "+92 300 1234567" },
  selected: FEATURES.filter((f) => f.tier === "essential").map((f) => f.id),
  notes: {},
  comments: "",
  ...over,
});

// ── Data ─────────────────────────────────────────────────────

test("80 features with unique ids", () => {
  assert.equal(FEATURES.length, 80);
  assert.equal(new Set(FEATURE_IDS).size, 80);
  for (const f of FEATURES) {
    assert.match(f.id, /^[crws]\d{2}$/);
    assert.ok(f.name.length > 2 && f.definition.length > 10, f.id);
    assert.ok(["essential", "upgrade"].includes(f.tier), f.id);
  }
});

test("totals per app and tier", () => {
  const n = (k) => featuresOf(k).length;
  assert.deepEqual([n("customer"), n("rider"), n("website"), n("control")], [33, 17, 18, 12]);
  assert.equal(FEATURES.filter((f) => f.tier === "essential").length, 47);
  assert.equal(FEATURES.filter((f) => f.tier === "upgrade").length, 33);
  assert.equal(APPS.length, 4);
});

test("editable constants exist", () => {
  assert.equal(RESTAURANT_NAME, "Your Restaurant");
  assert.equal(BRAND_NAME, "HASI Designs");
  assert.match(WHATSAPP_NUMBER, /^\d{10,15}$/);
});

test("every feature id has its own scene", () => {
  for (const id of FEATURE_IDS) {
    const s = SCENES[id];
    assert.ok(s, `missing scene ${id}`);
    assert.equal(typeof s.build, "function", `scene ${id} has no build()`);
  }
  assert.equal(Object.keys(SCENES).length, 80);
  // No two features share the same build function.
  assert.equal(new Set(Object.values(SCENES).map((s) => s.build)).size, 80);
});

// ── Validation ───────────────────────────────────────────────

test("valid input passes and keeps canonical order", () => {
  const r = validateInput(baseInput({ selected: ["w01", "c02", "c01"] }));
  assert.equal(r.ok, true);
  assert.deepEqual(r.data.selected, ["c01", "c02", "w01"]);
});

test("invalid input is rejected", () => {
  assert.equal(validateInput(baseInput({ selected: ["c01", "zz99"] })).ok, false);
  assert.equal(validateInput(baseInput({ selected: ["c01", "c01"] })).ok, false);
  assert.equal(validateInput(baseInput({ selected: [42] })).ok, false);
  assert.equal(validateInput(baseInput({ notes: { nope: "x" } })).ok, false);
  assert.equal(validateInput(baseInput({ client: { name: "A", restaurant: "B", phone: "call me" } })).ok, false);
  assert.equal(validateInput(null).ok, true, "empty input is allowed: nothing selected");
});

test("length limits are enforced", () => {
  const long = "x".repeat(10000);
  const r = validateInput(baseInput({
    client: { name: long, restaurant: long, phone: "" },
    notes: { c01: long },
    comments: long,
  }));
  assert.equal(r.ok, true);
  assert.equal(r.data.client.name.length, LIMITS.name);
  assert.equal(r.data.client.restaurant.length, LIMITS.restaurant);
  assert.equal(r.data.notes.c01.length, LIMITS.note);
  assert.equal(r.data.comments.length, LIMITS.comments);
});

// ── Escaping ─────────────────────────────────────────────────

test("user text cannot inject Markdown or HTML", () => {
  const e = escapeMd("**bold** <script>alert(1)</script> [link](http://x) # h | t");
  assert.ok(!e.includes("<script>"));
  assert.ok(e.includes("&lt;script&gt;"));
  assert.ok(e.includes("\\*\\*bold\\*\\*"));
  assert.ok(e.includes("\\[link\\]\\(http://x\\)"));
  assert.ok(e.includes("\\#") && e.includes("\\|"));
  assert.equal(escapeMd("- item"), "\\- item");
  assert.equal(escapeMd("1. item"), "1\\. item");
});

test("report escapes client fields and notes", () => {
  const r = validateInput(baseInput({
    client: { name: "Evil </br> **Name**", restaurant: "# Fake Heading\n## more", phone: "" },
    notes: { c01: "line one\n- [x] fake tick" },
    comments: "## injected\n<img src=x onerror=alert(1)>",
  }));
  const md = buildReport(r.data, { submissionId: "abc", date: FIXED_DATE });
  assert.ok(md.startsWith("# Feature Selection: \\# Fake Heading ## more") === false);
  assert.ok(md.includes("# Feature Selection: \\# Fake Heading \\#\\# more"));
  assert.ok(!md.includes("<img"));
  assert.ok(!/^## injected/m.test(md));
  assert.ok(md.includes("> \\#\\# injected"));
  assert.ok(md.includes("Client note: line one / \\- \\[x\\] fake tick"));
});

// ── Report content ───────────────────────────────────────────

test("report contains every required section and correct totals", () => {
  const sel = ["c01", "c02", "c18", "c30", "r01", "w17", "s05"];
  const r = validateInput(baseInput({ selected: sel, notes: { c18: "Dine-in only on weekends" }, comments: "Call me after 6" }));
  const md = buildReport(r.data, { submissionId: "sub123", date: FIXED_DATE });

  for (const h of ["# Feature Selection: Lahore Grill House", "## Summary", "## Selected Features",
    "## Essentials the Client Removed", "## Not Selected", "## Extra Work Needed in the Control System",
    "## Running Costs to Discuss", "## Client Comments"]) assert.ok(md.includes(h), h);

  assert.ok(md.includes("2026-12-19 00:30 (Asia/Karachi)"));
  assert.ok(md.includes("sub123"));
  assert.ok(md.includes("| Customer App | 4 | 33 |"));
  assert.ok(md.includes("| Rider App | 1 | 17 |"));
  assert.ok(md.includes("| **Overall** | **7** | **80** |"));
  assert.ok(md.includes("- [x] **Pickup and Dine-in** (c18):"));
  assert.ok(md.includes("  - Client note: Dine-in only on weekends"));
  assert.ok(md.includes("**Digital Menu** (c02)"));
  assert.ok(md.includes("**GPS Location** (c05), Customer App"), "removed essential listed");
  assert.ok(md.includes("> Call me after 6"));
  assert.ok(md.includes("Order type settings and separate pickup and dine-in queues"));
  assert.ok(md.includes("Chatbot information editor"));
  assert.ok(md.includes("SMS for login codes"));
  assert.ok(md.includes("AI usage (c30, w17)"));
  assert.ok(md.includes("Maps usage (s05)"));
  assert.ok(md.includes("Hosting, database and domain"));
});

test("name and restaurant are optional", () => {
  const r = validateInput({ selected: ["c01"] });
  assert.equal(r.ok, true);
  const md = buildReport(r.data, { submissionId: "x1", date: FIXED_DATE });
  assert.ok(md.startsWith("# Feature Selection: Client"));
  assert.match(reportFileName(r.data.client.restaurant, "x1", FIXED_DATE), /^report-client-2026-12-19-x1\.md$/);
});

test("client copy leaves out the owner-only sections", () => {
  const r = validateInput(baseInput());
  const md = buildReport(r.data, { audience: "client", date: FIXED_DATE });
  assert.ok(!md.includes("Extra Work Needed"));
  assert.ok(!md.includes("Running Costs"));
  assert.ok(md.includes("## Client Comments"));
});

test("extra work and running cost rules", () => {
  assert.deepEqual(extraWork([]), []);
  assert.equal(extraWork(["c28", "w10"]).length, 1);
  assert.deepEqual(extraWork(["c15"]).map((x) => x.text), ["Review moderation"]);
  assert.deepEqual(runningCosts([]).map((x) => x.text), ["Hosting, database and domain"]);
  const rc = runningCosts(["r01"]).map((x) => x.text);
  assert.ok(rc.includes("Google Play developer account"));
  assert.ok(!rc.includes("Apple Developer account"));
  const all = runningCosts(["c01", "c05", "c08", "c31"]).map((x) => x.text);
  assert.deepEqual(all, ["SMS for login codes", "Maps usage", "Payment merchant account and transaction fees", "AI usage",
    "Google Play developer account", "Apple Developer account", "Hosting, database and domain"]);
});

// ── File names ───────────────────────────────────────────────

test("file names are safe", () => {
  assert.equal(slugify("Lahore Grill House!"), "lahore-grill-house");
  assert.equal(slugify("Café Déjà Vu"), "cafe-deja-vu");
  assert.equal(slugify("لاہور کڑاہی"), "client");
  assert.equal(slugify("123 456"), "client");
  assert.equal(slugify("../../etc/passwd"), "etc-passwd");
  assert.equal(slugify(""), "client");
  const name = reportFileName("Lahore Grill House", "AbC123", FIXED_DATE);
  assert.equal(name, "report-lahore-grill-house-2026-12-19-abc123.md");
  for (const r of ["TEST", "لاہور", "x/../y", "a".repeat(300), "  --  "]) {
    const n = reportFileName(r, newSubmissionId(), FIXED_DATE);
    assert.match(n, FILENAME_RE);
    assert.match(n, /^report-[a-z0-9-]+\.md$/);
  }
});

test("submission ids are unique and safe", () => {
  const ids = new Set(Array.from({ length: 500 }, () => newSubmissionId()));
  assert.equal(ids.size, 500);
  for (const id of ids) assert.match(id, /^[a-z0-9]{8,}$/);
});

// ── Upload (mocked) ──────────────────────────────────────────

function mockClient(result, calls = []) {
  return async () => ({
    storage: {
      from(bucket) {
        return {
          async upload(name, body, opts) {
            calls.push({ bucket, name, body, opts });
            return typeof result === "function" ? result() : result;
          },
        };
      },
    },
  });
}

test("upload success", async () => {
  const calls = [];
  const r = await uploadReport("report-x-2026-01-01-a.md", "# hi", { getClient: mockClient({ data: { path: "x" }, error: null }, calls) });
  assert.deepEqual(r, { ok: true, duplicate: false });
  assert.equal(calls[0].bucket, BUCKET);
  assert.equal(calls[0].opts.upsert, false);
  assert.equal(calls[0].body.type, "text/markdown");
  assert.equal(await calls[0].body.text(), "# hi");
});

test("upload duplicate counts as success", async () => {
  const dup = { data: null, error: { message: "The resource already exists", status: 409, statusCode: "409" } };
  assert.deepEqual(await uploadReport("a.md", "x", { getClient: mockClient(dup) }), { ok: true, duplicate: true });
  assert.ok(isDuplicateError({ statusCode: "409" }));
  assert.ok(isDuplicateError({ error: "Duplicate" }));
  assert.ok(!isDuplicateError({ status: 403, message: "new row violates row-level security policy" }));
});

test("upload failure is reported, never thrown", async () => {
  const denied = { data: null, error: { message: "row-level security", status: 403 } };
  assert.deepEqual(await uploadReport("a.md", "x", { getClient: mockClient(denied) }), { ok: false, reason: "rejected" });
  const thrower = async () => { throw new TypeError("Failed to fetch"); };
  assert.deepEqual(await uploadReport("a.md", "x", { getClient: thrower }), { ok: false, reason: "network" });
  const hang = mockClient(() => new Promise(() => {}));
  assert.deepEqual(await uploadReport("a.md", "x", { getClient: hang, timeoutMs: 50 }), { ok: false, reason: "timeout" });
});
