import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { createClient } from "@sanity/client";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, "..");
const publicDir = path.join(projectRoot, "public");
const sitemapPath = path.join(publicDir, "sitemap.xml");

function loadEnv() {
  const envPath = path.join(projectRoot, ".env");
  if (!fs.existsSync(envPath)) return;
  const content = fs.readFileSync(envPath, "utf8");
  content
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line && !line.startsWith("#"))
    .forEach((line) => {
      const match = line.match(/^([A-Za-z_][A-Za-z0-9_]*)=(.*)$/);
      if (match) {
        const [, key, rawValue] = match;
        const value = rawValue.replace(/^['"]|['"]$/g, "");
        if (!process.env[key]) {
          process.env[key] = value;
        }
      }
    });
}

loadEnv();

const SITE_URL =
  (process.env.SITE_URL || "https://www.vijaywade.com").replace(/\/$/, "");
const projectId =
  process.env.VITE_SANITY_PROJECT_ID || process.env.SANITY_PROJECT_ID;
const dataset =
  process.env.VITE_SANITY_DATASET || process.env.SANITY_DATASET || "production";
const apiVersion =
  process.env.VITE_SANITY_API_VERSION || process.env.SANITY_API_VERSION || "2024-01-01";

const client =
  projectId && dataset
    ? createClient({
        projectId,
        dataset,
        apiVersion,
        useCdn: true,
      })
    : null;

const staticRoutes = [
  { path: "/", changefreq: "weekly", priority: 1.0 },
  { path: "/ai-products", changefreq: "weekly", priority: 0.9 },
  { path: "/blogs", changefreq: "weekly", priority: 0.8 },
  { path: "/case-studies", changefreq: "weekly", priority: 0.8 },
  { path: "/hobbies-interests", changefreq: "monthly", priority: 0.5 },
  { path: "/talkshow-engagements", changefreq: "monthly", priority: 0.5 },
];

async function fetchProductSlugs() {
  if (!client) return [];
  const query =
    '*[_type == "aiProduct" && defined(slug.current)]{ "slug": slug.current, "lastmod": coalesce(_updatedAt, publishedAt) }';
  try {
    return await client.fetch(query);
  } catch (err) {
    console.warn(
      "[sitemap] Skipping aiProduct detail URLs; Sanity fetch failed:",
      err.message || err,
    );
    return [];
  }
}

function formatDate(value) {
  if (!value) return null;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date.toISOString().split("T")[0];
}

function buildXml(urls) {
  const entries = urls
    .map((u) => {
      const lastmod = formatDate(u.lastmod);
      return [
        "  <url>",
        `    <loc>${SITE_URL}${u.path}</loc>`,
        lastmod ? `    <lastmod>${lastmod}</lastmod>` : null,
        u.changefreq ? `    <changefreq>${u.changefreq}</changefreq>` : null,
        typeof u.priority === "number"
          ? `    <priority>${u.priority.toFixed(1)}</priority>`
          : null,
        "  </url>",
      ]
        .filter(Boolean)
        .join("\n");
    })
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`;
}

async function main() {
  const productSlugs = await fetchProductSlugs();
  const productRoutes = productSlugs.map((item) => ({
    path: `/ai-products/${item.slug}`,
    changefreq: "monthly",
    priority: 0.7,
    lastmod: item.lastmod,
  }));

  const urls = [...staticRoutes, ...productRoutes];

  if (!fs.existsSync(publicDir)) {
    fs.mkdirSync(publicDir, { recursive: true });
  }

  const xml = buildXml(urls);
  fs.writeFileSync(sitemapPath, xml, "utf8");

  console.log(
    `[sitemap] Generated ${urls.length} URL${
      urls.length === 1 ? "" : "s"
    } at ${path.relative(projectRoot, sitemapPath)}`,
  );
}

main().catch((err) => {
  console.error("[sitemap] Unhandled error:", err);
  process.exitCode = 1;
});
