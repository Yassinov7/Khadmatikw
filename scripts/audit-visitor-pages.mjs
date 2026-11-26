import fs from "node:fs/promises";
import ts from "typescript";
import { createClient } from "@supabase/supabase-js";

process.loadEnvFile(".env.local");
const hosts = ["https://satellitealrajaa.com", "https://www.satellitealrajaa.com"];
const records = new Map();
const issues = [];
const sitemapUrls = new Set();
const sitemapChecked = new Set();
const databaseCounts = {};
const discoveredAt = new Date().toISOString();

function normalize(input) {
  const url = new URL(input);
  url.hash = "";
  return url.href;
}

function add(input, source, incoming) {
  let url;
  try { url = normalize(input); } catch { return; }
  if (!hosts.includes(new URL(url).origin)) return;
  const pathname = new URL(url).pathname;
  if (/^\/admin(?:\/|$)/.test(pathname) || /\.(png|jpg|jpeg|svg|webp|ico|pdf|xml|txt)$/i.test(pathname)) return;
  if (!records.has(url)) records.set(url, { url, sources: new Set(), incoming: new Set() });
  records.get(url).sources.add(source);
  if (incoming) records.get(url).incoming.add(incoming);
}

async function request(url) {
  const chain = [];
  for (let step = 0; step < 8; step++) {
    const response = await fetch(url, { redirect: "manual", signal: AbortSignal.timeout(20000) });
    chain.push({ url, status: response.status });
    const location = response.headers.get("location");
    if (response.status >= 300 && response.status < 400 && location) {
      await response.body?.cancel();
      url = new URL(location, url).href;
      if (!hosts.includes(new URL(url).origin)) throw new Error("Redirect left approved site hosts");
      continue;
    }
    return { response, chain, finalUrl: url, html: await response.text() };
  }
  throw new Error("Redirect limit reached");
}

function attributes(tag) {
  return Object.fromEntries([...tag.matchAll(/([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/g)]
    .map(match => [match[1].toLowerCase(), match[2] ?? match[3] ?? match[4]]));
}

function decode(value) {
  return value.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'");
}

async function readSitemap(url) {
  if (sitemapChecked.has(url)) return;
  sitemapChecked.add(url);
  try {
    const result = await request(url);
    if (result.response.status !== 200) throw new Error("HTTP " + result.response.status);
    const locations = [...result.html.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => decode(match[1]));
    for (const location of locations) {
      if (/<sitemapindex[\s>]/.test(result.html)) await readSitemap(location);
      else { sitemapUrls.add(normalize(location)); add(location, "sitemap"); }
    }
  } catch (error) { issues.push({ source: url, error: error.message }); }
}

const routeFiles = (await fs.readdir("src/app", { recursive: true }))
  .map(file => file.replaceAll("\\", "/"))
  .filter(file => /(^|\/)page\.tsx$/.test(file) && !file.startsWith("admin/"));
for (const file of routeFiles.filter(file => !file.includes("["))) {
  const route = "/" + file.replace(/\/?page\.tsx$/, "");
  for (const host of hosts) add(host + route, "source route");
}
const slugSource = await fs.readFile("src/utils/slugify.ts", "utf8");
const compiled = ts.transpileModule(slugSource, { compilerOptions: { module: ts.ModuleKind.ESNext } }).outputText;
const { slugify } = await import("data:text/javascript;base64," + Buffer.from(compiled).toString("base64"));
const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);
for (const [table, family, title] of [["products", "products", "name"], ["offers", "offers", "title"], ["blog_posts", "blog", "title"]]) {
  let count = 0;
  let complete = false;
  for (let offset = 0; ; offset += 500) {
    const { data, error } = await db.from(table).select("id," + title).order("id").range(offset, offset + 499);
    if (error) { issues.push({ source: table, error: error.message }); break; }
    for (const record of data) {
      for (const host of hosts) add(host + "/" + family + "/" + slugify(record[title]) + "-" + record.id, "database");
    }
    count += data.length;
    if (data.length < 500) { complete = true; break; }
  }
  databaseCounts[family] = { records: count, complete };
}
const searchConsole = JSON.parse(await fs.readFile("audit/search-console-pages.json", "utf8"));
for (const record of searchConsole.data) {
  add(record.page, "Search Console");
  Object.assign(records.get(normalize(record.page)), { clicks: record.clicks, impressions: record.impressions });
}
const config = await fs.readFile("next.config.ts", "utf8");
for (const match of config.matchAll(/source:\s*"([^"]+)",\s*destination:\s*"([^"]+)"/g)) {
  for (const host of hosts) {
    add(host + match[1], "legacy redirect");
    records.get(normalize(host + match[1])).expectedDestination = host + match[2];
  }
}
for (const host of hosts) await readSitemap(host + "/sitemap.xml");
const robots = [];
for (const host of hosts) {
  try {
    const result = await request(host + "/robots.txt");
    robots.push({ url: host + "/robots.txt", chain: result.chain, body: result.html });
  } catch (error) { issues.push({ source: host + "/robots.txt", error: error.message }); }
}
let checked = 0;
while ([...records.values()].some(record => !record.checked)) {
  const batch = [...records.values()].filter(record => !record.checked).slice(0, 6);
  await Promise.all(batch.map(async record => {
    record.checked = true;
    try {
      const { response, chain, finalUrl, html } = await request(record.url);
      Object.assign(record, { status: response.status, chain, finalUrl });
      record.title = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? "";
      record.canonical = "";
      record.robots = response.headers.get("x-robots-tag") ?? "";
      record.contacts = [];
      for (const tag of html.match(/<(?:a|link|meta|script)\b[^>]*>/gi) ?? []) {
        const attrs = attributes(tag);
        if (attrs.rel?.split(/\s+/).includes("canonical")) record.canonical = attrs.href;
        if (["robots", "googlebot"].includes(attrs.name?.toLowerCase())) record.robots += " " + attrs.content;
        if (/^<a\b/i.test(tag) && attrs.href) {
          const href = decode(attrs.href);
          if (/^(tel:|https?:\/\/(?:wa.me|api.whatsapp.com|www.whatsapp.com))/i.test(href)) record.contacts.push(href);
          try { add(new URL(href, finalUrl).href, "internal link", record.url); } catch {}
        }
      }
      record.analytics = [...new Set(html.match(/G-[A-Z0-9]{6,}|GTM-[A-Z0-9]+|googletagmanager\.com|google-analytics\.com|plausible\.io|posthog/gi) ?? [])];
      record.contacts = [...new Set(record.contacts)];
      record.defects = [];
      if (response.status !== 200) record.defects.push("Final HTTP " + response.status);
      if (!record.canonical) record.defects.push("Missing canonical");
      else if (normalize(record.canonical) !== normalize(finalUrl)) record.defects.push("Canonical differs from final URL");
      if (!record.title) record.defects.push("Missing title");
      const indexable = response.status === 200 && !/noindex/i.test(record.robots);
      if (indexable && !sitemapUrls.has(normalize(finalUrl))) record.defects.push("Indexable final URL absent from sitemap");
      if (record.expectedDestination && new URL(finalUrl).pathname !== new URL(record.expectedDestination).pathname) record.defects.push("Unexpected redirect destination");
      record.verification = record.defects.length ? "needs repair" : "unchecked interactions";
    } catch (error) { record.error = error.message + (error.cause?.code ? " (" + error.cause.code + ")" : ""); record.verification = "blocked"; }
    checked++;
  }));
  if (checked % 30 === 0) console.log("Checked " + checked + " of " + records.size + " discovered URLs");
}
await fs.mkdir("audit", { recursive: true });
const rows = [...records.values()].map(record => ({
  discoveredAt, ...record, sources: [...record.sources], incoming: [...record.incoming],
  sitemapIncluded: sitemapUrls.has(record.url),
  expectedStatus: record.expectedDestination ? "permanent redirect to 200" : "200 unless reviewed for removal",
  task: /^\/(products|offers|iptv)\//.test(new URL(record.url).pathname) ? "Review item and inquire" : "Find information or a service and inquire",
  priority: record.clicks > 0 || /\/(satellite-service|internet-services|iptv\/spider)/.test(new URL(record.url).pathname) ? 1 : 2,
  repair: "", interactionVerification: "pending",
}));
const summary = { discoveredAt, fixedRoutes: routeFiles.length - 3, detailTemplates: 3, databaseCounts,
  totalUrls: rows.length, checked, needingRepair: rows.filter(row => row.defects?.length).length,
  blocked: rows.filter(row => row.error).length, issues, robots };
await fs.writeFile("audit/visitor-pages.json", JSON.stringify({ summary, rows }, null, 2) + "\n");
const columns = ["discoveredAt", "url", "sources", "task", "priority", "expectedStatus", "status", "chain", "finalUrl", "canonical", "robots", "sitemapIncluded", "incoming", "contacts", "clicks", "impressions", "defects", "error", "repair", "verification", "interactionVerification"];
const cell = value => '"' + String(Array.isArray(value) ? value.map(item => typeof item === "object" ? JSON.stringify(item) : item).join(" | ") : value ?? "").replaceAll('"', '""') + '"';
await fs.writeFile("audit/visitor-pages.csv", [columns.join(","), ...rows.map(row => columns.map(key => cell(row[key])).join(","))].join("\n") + "\n");
console.log(JSON.stringify(summary, null, 2));
