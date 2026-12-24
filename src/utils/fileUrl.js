import { FILE_BASE_URL } from "../config/api";

// Lightweight inline SVG placeholder so broken images never hit an external server.
export const PLACEHOLDER_IMAGE =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='600' viewBox='0 0 600 600'%3E%3Crect width='600' height='600' fill='%23F7F2E7'/%3E%3Ccircle cx='300' cy='260' r='90' fill='%230B0D16' stroke='%23D4AF6A' stroke-width='4'/%3E%3Ctext x='300' y='278' dominant-baseline='middle' text-anchor='middle' font-family='serif' font-size='80' fill='%23D4AF6A'%3E%E0%A5%90%3C/text%3E%3Ctext x='300' y='425' text-anchor='middle' font-family='Arial,sans-serif' font-size='18' fill='%238A8377'%3ENamdev Narmadeshwar Shivling Art%3C/text%3E%3C/svg%3E";

export const getFileUrl = (path) => {
  if (!path) return PLACEHOLDER_IMAGE;

  const value = String(path).trim();
  if (!value) return PLACEHOLDER_IMAGE;

  // Already a full URL or data/blob URI
  if (/^(https?:\/\/|data:|blob:)/i.test(value)) {
    return value;
  }

  // Already starts with uploads/
  if (value.startsWith("uploads/")) {
    return `${FILE_BASE_URL}/${value}`;
  }

  // Already starts with /uploads/
  if (value.startsWith("/uploads/")) {
    return `${FILE_BASE_URL}${value}`;
  }

  // Only filename
  return `${FILE_BASE_URL}/uploads/${value}`;
};

export function extractList(data, keys = []) {
  if (Array.isArray(data)) return data;
  for (const key of keys) {
    if (Array.isArray(data?.[key])) return data[key];
    if (Array.isArray(data?.data?.[key])) return data.data[key];
  }
  if (Array.isArray(data?.data)) return data.data;
  return [];
}
