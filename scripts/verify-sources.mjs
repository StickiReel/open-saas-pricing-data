#!/usr/bin/env node
// Weekly lightweight URL & pricing-drift checker for open-saas-pricing-data
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataPath = path.resolve(__dirname, "../pricing-2026.json");
const pricing = JSON.parse(fs.readFileSync(dataPath, "utf8"));

const vendors = [];
for (const [catId, cat] of Object.entries(pricing.categories)) {
  for (const [vendorId, v] of Object.entries(cat.vendors)) {
    vendors.push({ catId, vendorId, name: v.name, url: v.sourceUrl });
  }
}

console.log(`Checking ${vendors.length} official vendor pricing URLs (dataset verified: ${pricing.verifiedDate})...`);

const results = await Promise.all(vendors.map(async (v) => {
  const start = Date.now();
  try {
    const res = await fetch(v.url, {
      method: "GET",
      headers: { "User-Agent": "BillMyStack-Pricing-Verifier/1.0 (+https://billmystack.com/methodology/)" },
      signal: AbortSignal.timeout(12000)
    });
    const text = await res.text();
    const hasCurrency = /\$|€|£/.test(text);
    return {
      vendor: v.name,
      url: v.url,
      status: res.status,
      ok: res.ok,
      hasCurrency,
      ms: Date.now() - start
    };
  } catch (err) {
    return {
      vendor: v.name,
      url: v.url,
      status: 0,
      ok: false,
      hasCurrency: false,
      error: String(err.message || err),
      ms: Date.now() - start
    };
  }
}));

let failures = 0;
for (const r of results) {
  const flag = r.ok ? "OK" : "WARN";
  if (!r.ok) failures++;
  console.log(`[${flag}] ${r.vendor} — HTTP ${r.status} (${r.ms}ms) currency:${r.hasCurrency}${r.error ? " err:" + r.error : ""}`);
}
console.log(`Done. ${results.length - failures}/${results.length} reachable.`);
