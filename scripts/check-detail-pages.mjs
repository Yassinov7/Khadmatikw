// Run against a local production build or a deployment preview.
// node scripts/check-detail-pages.mjs https://your-preview.example
import assert from "node:assert/strict";

assert.ok(process.argv[2], "Pass the site origin, for example http://localhost:3000");
const origin = new URL(process.argv[2]).origin;

async function pageBody(url) {
  const response = await fetch(url, { redirect: "manual", signal: AbortSignal.timeout(30000) });
  const location = response.headers.get("location");
  assert.equal(response.status, 200, `${url} returned ${response.status}${location ? " -> " + location : ""}`);
  const html = await response.text();
  return html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "").split(/<body\b[^>]*>/i)[1] ?? "";
}

for (const family of ["products", "offers", "blog"]) {
  const catalog = await pageBody(`${origin}/${family}`);
  const links = Array.from(catalog.matchAll(/<a\b[^>]*?\shref="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi), match => ({
    url: new URL(match[1], origin),
    text: match[2].replace(/<[^>]+>/g, "").trim(),
  }));
  const detailPath = new RegExp(`^/${family}/[^/]+-\\d+$`);
  const details = links.filter(({ url }) => url.origin === origin && detailPath.test(url.pathname));
  if (!details.length) {
    console.error(`No detail links on /${family}. This catalog still needs verification.`);
    process.exitCode = 1;
    continue;
  }
  const { url } = details.find(({ url }) => /[\u0600-\u06ff]/u.test(decodeURIComponent(url.pathname))) ?? details[0];
  const body = await pageBody(url);
  const heading = body.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i)?.[1].replace(/<[^>]+>/g, "").trim();
  assert.ok(heading, `Missing detail heading on ${url}`);
  assert.ok(details.some(link => link.url.href === url.href && link.text === heading), `Card title differs from detail heading on ${url}`);
  console.log(`200  /${family}  ${heading}`);
}
