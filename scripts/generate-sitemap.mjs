import { mkdir, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";

const siteUrl = (process.env.VITE_SITE_URL || "https://yourdomain.example").replace(/\/$/, "");
const apiUrl = process.env.VITE_API_BASE_URL || "http://localhost:5000/api";
const staticRoutes = ["/", "/about", "/products", "/gallery", "/contact"];

function escapeXml(value) {
  return String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function slugify(value = "") {
  return String(value).toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}

async function fetchJson(path) {
  try {
    const response = await fetch(`${apiUrl}${path}`);
    if (!response.ok) return null;
    return await response.json();
  } catch {
    return null;
  }
}

const productData = await fetchJson("/products?limit=1000");
const categoryData = await fetchJson("/categories");
const products = productData?.products || productData?.data?.products || productData?.data || [];
const categories = categoryData?.categories || categoryData?.data || categoryData || [];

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
