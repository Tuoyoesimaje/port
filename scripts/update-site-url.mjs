import { readFile, writeFile } from "node:fs/promises";

// Usage after editing siteUrl in assets/js/site-config.js:
//   node scripts/update-site-url.mjs
const config = await readFile(new URL("../assets/js/site-config.js", import.meta.url), "utf8");
const match = config.match(/siteUrl:\s*"([^"]+)"/);

if (!match) {
  throw new Error("Could not read siteUrl from assets/js/site-config.js");
}

const siteUrl = new URL(match[1]);
if (!["http:", "https:"].includes(siteUrl.protocol)) {
  throw new Error("siteUrl must use http or https");
}
siteUrl.pathname = `${siteUrl.pathname.replace(/\/+$/, "")}/`;
siteUrl.search = "";
siteUrl.hash = "";

const rootUrl = siteUrl.href;
const privacyUrl = new URL("privacy/", rootUrl).href;
const socialImageUrl = new URL("assets/img/og-image.png", rootUrl).href;

async function updatePage(fileUrl, canonicalUrl, title, description) {
  let html = await readFile(fileUrl, "utf8");
  html = html.replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${canonicalUrl}$2`);
  html = html.replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${canonicalUrl}$2`);
  html = html.replace(/(<meta property="og:image" content=")[^"]*(")/, `$1${socialImageUrl}$2`);
  html = html.replace(/(<meta name="twitter:image" content=")[^"]*(")/, `$1${socialImageUrl}$2`);
  html = html.replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${title}$2`);
  html = html.replace(/(<meta name="twitter:title" content=")[^"]*(")/, `$1${title}$2`);
  html = html.replace(/(<meta property="og:description" content=")[^"]*(")/, `$1${description}$2`);
  html = html.replace(/(<meta name="twitter:description" content=")[^"]*(")/, `$1${description}$2`);

  if (
    fileUrl.pathname.endsWith("/index.html") &&
    !fileUrl.pathname.endsWith("/privacy/index.html")
  ) {
    html = html.replace(/"url":\s*"[^"]*"/, `"url": "${rootUrl}"`);
  }
  await writeFile(fileUrl, html);
}

await updatePage(
  new URL("../index.html", import.meta.url),
  rootUrl,
  "Tuoyo Esimaje | Websites for growing businesses",
  "Business websites, landing pages and online stores. Based in Warri, Nigeria.",
);
await updatePage(
  new URL("../privacy/index.html", import.meta.url),
  privacyUrl,
  "Privacy Notice | Tuoyo Esimaje",
  "Learn what information is collected through this portfolio and how it is used.",
);

const sitemapUrl = new URL("../sitemap.xml", import.meta.url);
await writeFile(
  sitemapUrl,
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${rootUrl}</loc></url>\n  <url><loc>${privacyUrl}</loc></url>\n</urlset>\n`,
);

const robotsUrl = new URL("../robots.txt", import.meta.url);
let robots = await readFile(robotsUrl, "utf8");
robots = robots.replace(/^Sitemap:.*$/m, `Sitemap: ${new URL("sitemap.xml", rootUrl).href}`);
await writeFile(robotsUrl, robots);

console.log(`Updated canonical, sharing, JSON-LD, sitemap, and robots URLs to ${rootUrl}`);
