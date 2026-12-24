import { mkdir, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";

const siteUrl = (
  process.env.VITE_SITE_URL || "https://namdevnarmdeshwarshivling.com"
).replace(/\/$/, "");
const apiUrl = (
  process.env.VITE_API_BASE_URL || "https://api.namdevnarmdeshwarshivling.com/api"
).replace(/\/$/, "");

const staticRoutes = [
  "/",
  "/about",
  "/products",
  "/gallery",
  "/contact",
  "/narmadeshwar-shivling-guide",
  "/faq",
  "/shipping-policy",
  "/custom-temple-bulk-orders",
];

function escapeXml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function slugify(value = "") {
  return String(value)
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

async function fetchJson(path) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);
  try {
    const response = await fetch(`${apiUrl}${path}`, { signal: controller.signal });
    if (!response.ok) return null;
    return await response.json();
  } catch {
    return null;
  } finally {
    clearTimeout(timeout);
  }
}

const [productData, categoryData] = await Promise.all([
  fetchJson("/products?limit=100"),
  fetchJson("/categories"),
]);

const products = Array.isArray(productData?.products)
  ? productData.products
  : Array.isArray(productData?.data?.products)
    ? productData.data.products
    : Array.isArray(productData?.data)
      ? productData.data
      : [];

const categories = Array.isArray(categoryData?.categories)
  ? categoryData.categories
  : Array.isArray(categoryData?.data)
    ? categoryData.data
    : Array.isArray(categoryData)
      ? categoryData
      : [];

const routes = new Set(staticRoutes);
for (const product of products) {
  const id = product?.slug || product?._id || product?.id;
  if (id) routes.add(`/products/${encodeURIComponent(id)}`);
}
for (const category of categories) {
  const id = category?.slug || category?.name || category?._id || category?.id;
  if (id) routes.add(`/categories/${encodeURIComponent(slugify(id))}`);
}

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[...routes].map((route) => `  <url><loc>${escapeXml(siteUrl + route)}</loc></url>`).join("\n")}
</urlset>
`;

const output = resolve("public/sitemap.xml");
await mkdir(dirname(output), { recursive: true });
await writeFile(output, xml);
