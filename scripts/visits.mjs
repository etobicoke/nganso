#!/usr/bin/env node
// Who visited nganso.com: a summary of the server's visit log.
//
//   node scripts/visits.mjs [days] [--site oloskill] [--all]
//
// Default: 7 days of nganso.com. Visits from cloud and hosting networks
// (Tencent, AWS, Google Cloud, DigitalOcean…) are almost all crawlers posing
// as browsers, so they are counted and set aside; --all keeps them.
//
// The log is written by the edge Caddy (config in the oloskill repo,
// infra/edge/caddy/Caddyfile) to /var/log/caddy/nganso.log inside the
// edge-caddy-1 container. Addresses arrive already masked (IPv4 /24, IPv6
// /48) and only the country is stored. Organization and city are looked up
// here, at report time, from those masked addresses, so the server stores
// nothing more than it did. The log is read over ssh with the deploy login in
// .deploy.env and is never written to this machine.
//
// Organization and city come from DB-IP's free "Lite" databases (CC BY 4.0,
// https://db-ip.com), cached in ~/.cache/nganso-visits and refreshed monthly.
// City is approximate, and visits from home or a phone show the internet
// provider rather than an employer.

import { execFileSync } from "node:child_process";
import { createReadStream, existsSync, mkdirSync, readFileSync, writeFileSync, readdirSync, unlinkSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";
import { createInterface } from "node:readline";
import { createGunzip } from "node:zlib";

const args = process.argv.slice(2);
const siteAt = args.indexOf("--site");
const site = siteAt >= 0 ? args.splice(siteAt, 2)[1] : "nganso";
const allAt = args.indexOf("--all");
const includeDataCenters = allAt >= 0 && args.splice(allAt, 1).length > 0;
if (!/^[a-z]+$/.test(site ?? "")) { console.error("--site takes a log name, e.g. oloskill"); process.exit(1); }
const days = Number.parseInt(args[0] ?? "7", 10);
if (!Number.isInteger(days) || days < 1) {
  console.error("Usage: node scripts/visits.mjs [days]");
  process.exit(1);
}

// ---------- Read the log over ssh ----------
const env = Object.fromEntries(
  readFileSync(new URL("../.deploy.env", import.meta.url), "utf8")
    .split("\n")
    .map((l) => l.match(/^\s*([A-Z_]+)\s*=\s*"?([^"#]*?)"?\s*$/))
    .filter(Boolean)
    .map((m) => [m[1], m[2]]),
);
const sshArgs = ["-o", "BatchMode=yes", "-p", env.DEPLOY_PORT || "22"];
if (env.SSH_KEY) sshArgs.push("-i", env.SSH_KEY.replace(/^~/, homedir()));
const READ =
  `docker exec edge-caddy-1 sh -c 'for f in /var/log/caddy/${site}-*.gz; do [ -f "$f" ] && zcat "$f"; done; cat /var/log/caddy/${site}.log 2>/dev/null; true'`;
const raw = execFileSync("ssh", [...sshArgs, `${env.DEPLOY_USER || "deploy"}@${env.DEPLOY_HOST}`, READ], {
  encoding: "utf8",
  maxBuffer: 512 * 1024 * 1024,
});

// ---------- Keep real page views ----------
const BOTS = /bot|crawl|spider|slurp|curl|wget|python|go-http|java\/|httpclient|okhttp|axios|node-fetch|headless|lighthouse|monitor|uptime|scan|preview|facebookexternalhit|whatsapp|slackbot|discord|telegram|linkedin|embedly|skype|bingpreview|petal|semrush|ahrefs|mj12|dotbot|bytespider|gptbot|claudebot|ccbot|perplexity|amazonbot|applebot|yandex|baidu|duckduck/i;
const since = Date.now() / 1000 - days * 86400;
const views = [];
for (const line of raw.split("\n")) {
  if (!line.startsWith("{")) continue;
  let e;
  try { e = JSON.parse(line); } catch { continue; }
  const r = e.request ?? {};
  const h = r.headers ?? {};
  const ua = h["User-Agent"]?.[0] ?? "";
  if (e.ts < since || r.method !== "GET" || ![200, 304].includes(e.status)) continue;
  if (!ua || BOTS.test(ua)) continue;
  const path = (r.uri ?? "/").split("?")[0];
  if (/\.[a-z0-9]{2,5}$/i.test(path) && !path.endsWith(".html")) continue;
  if (/^\/(icon|apple-icon|opengraph-image|twitter-image|manifest|robots|sitemap|favicon)/.test(path)) continue;
  views.push({
    ts: e.ts,
    ip: r.client_ip || r.remote_ip,
    ua,
    path: path.replace(/\/index\.html$/, "/").replace(/(.)\/$/, "$1"),
    ref: h.Referer?.[0] ?? "",
    lang: (h["Accept-Language"]?.[0] ?? "").split(/[,;]/)[0].toLowerCase(),
    country: e.pays || "",
  });
}

// ---------- DB-IP lookups (organization, city) ----------
const CACHE = join(homedir(), ".cache", "nganso-visits");
mkdirSync(CACHE, { recursive: true });
function dbFile(kind) {
  const month = (offset) => {
    const d = new Date();
    d.setUTCDate(1);
    d.setUTCMonth(d.getUTCMonth() - offset);
    return d.toISOString().slice(0, 7);
  };
  for (const m of [month(0), month(1)]) {
    const f = join(CACHE, `dbip-${kind}-lite-${m}.csv.gz`);
    if (existsSync(f)) return f;
    try {
      execFileSync("curl", ["-fsS", "--max-time", "600", "-o", f, `https://download.db-ip.com/free/dbip-${kind}-lite-${m}.csv.gz`]);
      for (const old of readdirSync(CACHE)) if (old.startsWith(`dbip-${kind}-`) && join(CACHE, old) !== f) unlinkSync(join(CACHE, old));
      return f;
    } catch {
      if (existsSync(f)) unlinkSync(f);
    }
  }
  return null;
}

const toBig = (ip) => {
  if (ip.includes(":")) {
    const [a, b = ""] = ip.split("::");
    const L = a ? a.split(":") : [], R = b ? b.split(":") : [];
    const parts = [...L, ...Array(8 - L.length - R.length).fill("0"), ...R];
    return parts.reduce((n, p) => (n << 16n) + BigInt(Number.parseInt(p || "0", 16)), 0n) + (1n << 200n);
  }
  return ip.split(".").reduce((n, p) => (n << 8n) + BigInt(Number(p)), 0n);
};

// One pass over a sorted range file, matching the sorted list of addresses.
async function lookup(kind, ips, pick) {
  const out = new Map();
  const file = dbFile(kind);
  if (!file) return out;
  const want = [...ips].map((ip) => [toBig(ip), ip]).sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0));
  let i = 0;
  const rl = createInterface({ input: createReadStream(file).pipe(createGunzip()) });
  for await (const line of rl) {
    if (i >= want.length) { rl.close(); break; }
    const cols = line.match(/("([^"]|"")*"|[^,]*)(,|$)/g).map((c) => c.replace(/,$/, "").replace(/^"|"$/g, "").replace(/""/g, '"'));
    const lo = toBig(cols[0]), hi = toBig(cols[1]);
    while (i < want.length && want[i][0] < lo) i++;
    while (i < want.length && want[i][0] <= hi) out.set(want[i++][1], pick(cols));
  }
  return out;
}

const ips = new Set(views.map((v) => v.ip).filter(Boolean));
const [orgs, cities] = await Promise.all([
  lookup("asn", ips, (c) => c[3] || `AS${c[2]}`),
  lookup("city", ips, (c) => [c[5], c[4], c[3]].filter(Boolean).join(", ")),
]);

// ---------- Report ----------
const device = (ua) => {
  const os = /iPhone/.test(ua) ? "iPhone" : /iPad/.test(ua) ? "iPad" : /Android/.test(ua) ? "Android" : /Mac OS X/.test(ua) ? "Mac" : /Windows/.test(ua) ? "Windows" : /Linux/.test(ua) ? "Linux" : "other";
  const br = /Edg\//.test(ua) ? "Edge" : /Firefox\//.test(ua) ? "Firefox" : /Chrome\//.test(ua) ? "Chrome" : /Safari\//.test(ua) ? "Safari" : "other";
  return `${os} · ${br}`;
};
const refHost = (r) => {
  if (!r) return "direct or unknown";
  try { const h = new URL(r).hostname.replace(/^www\./, ""); return h.startsWith(site + ".") ? null : h; } catch { return "other"; }
};
// Hosting and cloud networks: real people rarely browse from these.
const DATA_CENTER = /tencent|alibaba|aliyun|huawei cloud|huawei international|amazon|aws|google llc|google cloud|microsoft|azure|digitalocean|linode|akamai|ovh|hetzner|vultr|choopa|oracle|scaleway|contabo|leaseweb|m247|datacamp|cloudflare|fastly|internet vikings|glesys|hostinger|ionos|godaddy|netcup|colocrossing|psychz|quadranet|servers\.com|hostroyale|stark industries|aeza|pfcloud|cdn77|packet|equinix|zenlayer|ucloud|kingsoft|baidu|bytedance|byteplus|china unicom cloud|tencent cloud|data ?cent(er|re)|host|server|vps|dedicated|censys|shodan|latitude\.sh|techties|logicweb|cogent|level 3|zscaler|colo/i;
const dataCenterIps = new Set([...ips].filter((ip) => DATA_CENTER.test(orgs.get(ip) ?? "")));
const allViews = views.length;
const allVisitorKeys = new Set(views.map((v) => `${v.ip}|${v.ua}`)).size;
if (!includeDataCenters) for (let i = views.length - 1; i >= 0; i--) if (dataCenterIps.has(views[i].ip)) views.splice(i, 1);

const visitorKey = (v) => `${v.ip}|${v.ua}`;
const visitors = new Map();
for (const v of views) {
  const k = visitorKey(v);
  if (!visitors.has(k)) visitors.set(k, []);
  visitors.get(k).push(v);
}

// Crawlers that browse from home and mobile networks, so the data-center list
// misses them. Real browsers always send a language, and these sites have no
// Chinese audience: a visitor set to Chinese, on a Chinese consumer network,
// who arrived with no referrer, is a crawler. --all keeps them.
const CN_CONSUMER = /china mobile|chinanet|china telecom|china unicom|china networks/i;
const botLike = (vs) => {
  const noRef = vs.every((v) => !v.ref);
  if (!vs[0].lang) return noRef;
  return noRef && vs[0].lang.startsWith("zh") && CN_CONSUMER.test(orgs.get(vs[0].ip) ?? "");
};
let botVisitors = 0, botViews = 0;
if (!includeDataCenters) for (const [k, vs] of visitors) if (botLike(vs)) {
  visitors.delete(k); botVisitors++; botViews += vs.length;
  for (const v of vs) views.splice(views.indexOf(v), 1);
}

const count = (items) => {
  const m = new Map();
  for (const x of items) if (x != null) m.set(x, (m.get(x) ?? 0) + 1);
  return [...m].sort((a, b) => b[1] - a[1]);
};
const table = (title, rows, limit = 12) => {
  console.log(`\n${title}`);
  if (!rows.length) return console.log("  none");
  for (const [k, n] of rows.slice(0, limit)) console.log(`  ${String(n).padStart(5)}  ${k}`);
  if (rows.length > limit) console.log(`  … and ${rows.length - limit} more`);
};
const first = [...visitors.values()].map((vs) => vs[0]);
const tz = { timeZone: "America/Toronto" };

console.log(`${site}, last ${days} day${days > 1 ? "s" : ""} (Toronto time)`);
console.log(`${visitors.size} visitors, ${views.length} page views`);
if (!includeDataCenters && allViews > views.length) {
  console.log(`(set aside: ${allVisitorKeys - visitors.size - botVisitors} visitors, ${allViews - views.length - botViews} page views from cloud and hosting networks, almost all crawlers;`);
  console.log(`  and ${botVisitors} visitors, ${botViews} page views with crawler habits: no language sent, or Chinese settings on a Chinese network with no referrer; --all keeps them all)`);
}
if (!views.length) console.log("\nNo page views yet" + (site === "nganso" ? ". The log started on 2026-12-13." : "."));

table("Pages", count(views.map((v) => v.path)));
table("Came from (first page of each visitor)", count(first.map((v) => refHost(v.ref))));
table("Organizations (employer, or internet provider at home and on phones)", count(first.map((v) => orgs.get(v.ip) ?? "unknown")));
table("Cities (approximate)", count(first.map((v) => cities.get(v.ip) ?? v.country ?? "unknown")));
table("Devices", count(first.map((v) => device(v.ua))), 8);
table("Languages", count(first.map((v) => v.lang || "unknown")), 8);

console.log("\nRecent visitors (newest first)");
const recent = [...visitors.values()].sort((a, b) => b.at(-1).ts - a.at(-1).ts).slice(0, 25);
for (const vs of recent) {
  const v = vs[0];
  const when = new Date(vs.at(-1).ts * 1000).toLocaleString("en-CA", { ...tz, month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" });
  const pages = [...new Set(vs.map((x) => x.path))];
  console.log(`  ${when}  ${orgs.get(v.ip) ?? "unknown org"} · ${cities.get(v.ip) ?? v.country ?? "?"} · ${device(v.ua)}`);
  console.log(`      ${pages.slice(0, 4).join("  ")}${pages.length > 4 ? `  (+${pages.length - 4})` : ""}${refHost(v.ref) && refHost(v.ref) !== "direct or unknown" ? `  ← ${refHost(v.ref)}` : ""}`);
}
console.log("\nIP data: DB-IP.com Lite databases (CC BY 4.0).");
