// Uploads the finished report straight from the browser to Supabase Storage.
// The key below is a publishable key, made for browser use. The bucket policy
// (setup.sql) only lets it ADD files named report-*.md: it cannot read, list,
// replace or delete anything.

export const SUPABASE_URL = "https://dquuzrmukaepaiiiyynp.supabase.co";
export const SUPABASE_KEY = "sb_publishable_dTP4z0-GLa0ukxraZIPLDA_LWrIaail";
export const BUCKET = "reports";

// supabase-js v2, pinned to an exact version and checked with Subresource Integrity.
export const SDK_URL = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.120.1/dist/umd/supabase.js";
const SDK_INTEGRITY = "sha384-FwcSWLQVADltHPNUvAcFYVAWQOxfo21+ooyn1d4/w2k41CctUzs4Fn9o3nO11RE7";

export const UPLOAD_TIMEOUT_MS = 20000;

let sdkPromise = null;
let client = null;

// Loads the SDK once. Safe to call early (we warm it up after the welcome screen).
export function loadSdk() {
  if (typeof document === "undefined") return Promise.reject(new Error("no-dom"));
  if (globalThis.supabase?.createClient) return Promise.resolve(globalThis.supabase);
  if (!sdkPromise) {
    sdkPromise = new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = SDK_URL;
      s.integrity = SDK_INTEGRITY;
      s.crossOrigin = "anonymous";
      s.async = true;
      s.onload = () =>
        globalThis.supabase?.createClient ? resolve(globalThis.supabase) : reject(new Error("sdk-missing"));
      s.onerror = () => {
        sdkPromise = null; // allow a later retry
        s.remove();
        reject(new Error("sdk-load-failed"));
      };
      document.head.appendChild(s);
    });
  }
  return sdkPromise;
}

async function defaultGetClient() {
  if (client) return client;
  const sdk = await loadSdk();
  client = sdk.createClient(SUPABASE_URL, SUPABASE_KEY, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  });
  return client;
}

export function isDuplicateError(err) {
  if (!err) return false;
  const status = Number(err.status ?? err.statusCode);
  if (status === 409) return true;
  const text = `${err.message || ""} ${err.error || ""}`;
  return /already exists|duplicate/i.test(text);
}

function withTimeout(promise, ms) {
  let timer;
  const timeout = new Promise((_, reject) => {
    timer = setTimeout(() => reject(Object.assign(new Error("timeout"), { code: "timeout" })), ms);
  });
  return Promise.race([promise, timeout]).finally(() => clearTimeout(timer));
}

/**
 * Upload one report. Never throws.
 * Resolves to { ok: true, duplicate } or { ok: false, reason } where reason is
 * "timeout" | "network" | "rejected" (internal only; never shown raw to the client).
 */
export async function uploadReport(fileName, markdown, { getClient = defaultGetClient, timeoutMs = UPLOAD_TIMEOUT_MS } = {}) {
  try {
    const run = async () => {
      const sb = await getClient();
      const body = new Blob([markdown], { type: "text/markdown" });
      return sb.storage.from(BUCKET).upload(fileName, body, {
        contentType: "text/markdown; charset=utf-8",
        upsert: false,
        cacheControl: "3600",
      });
    };
    const { data, error } = (await withTimeout(run(), timeoutMs)) || {};
    if (error) {
      if (isDuplicateError(error)) return { ok: true, duplicate: true };
      return { ok: false, reason: Number(error.status ?? error.statusCode) ? "rejected" : "network" };
    }
    if (!data) return { ok: false, reason: "rejected" };
    return { ok: true, duplicate: false };
  } catch (err) {
    return { ok: false, reason: err?.code === "timeout" ? "timeout" : "network" };
  }
}
