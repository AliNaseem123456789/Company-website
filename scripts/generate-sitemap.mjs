import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const BASE_URL = "https://3spros.com";

const STATIC_PATHS = [
  "/",
  "/services",
  "/about",
  "/training",
  "/contact",
  "/blog",
  "/careers",
  "/case-studies",
  "/privacy-policy",
  "/terms-and-conditions",
  "/cookie-policy",
];

function escapeXml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

function buildUrlEntry(loc) {
  return `  <url><loc>${escapeXml(loc)}</loc></url>`;
}

function getBlogSlugs() {
  const blogContentPath = path.join(ROOT, "src", "data", "blogContent.ts");
  const source = fs.readFileSync(blogContentPath, "utf8");
  const slugs = [];
  const re = /slug:\s*"([^"]+)"/g;
  for (let match = re.exec(source); match; match = re.exec(source)) {
    slugs.push(match[1]);
  }
  return Array.from(new Set(slugs));
}

const blogSlugs = getBlogSlugs();
const allPaths = [
  ...STATIC_PATHS,
  ...blogSlugs.map((slug) => `/blog/${slug}`),
];

const xml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="https://www.sitemaps.org/schemas/sitemap/0.9">',
  ...allPaths.map((p) => buildUrlEntry(`${BASE_URL}${p}`)),
  "</urlset>",
  "",
].join("\n");

const outPath = path.join(ROOT, "public", "sitemap.xml");
fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, xml, "utf8");

console.log(`Generated sitemap with ${allPaths.length} URLs -> public/sitemap.xml`);

