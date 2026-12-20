// Pure helpers for the public homepage media feed.
export function joinApiPath(base, path) {
  return `${String(base || "").replace(/\/+$/, "")}/${String(path || "").replace(/^\/+/, "")}`;
}

export function isInternalPath(value) {
  return typeof value === "string" &&
    /^\/(?!\/)/.test(value) &&
    !/[\\\s\x00-\x1f\x7f]/.test(value);
}

export function heroMediaSrc(origin, url) {
  if (!isInternalPath(url)) return "";
  return `${String(origin || "").replace(/\/+$/, "")}${url}`;
}

export function heroSlideDelay(value) {
  const duration = Number(value);
  return Number.isFinite(duration) && value != null
    ? Math.min(30000, Math.max(3000, Math.round(duration)))
    : 5000;
}

export function normalizeHeroSlides(payload) {
  if (payload?.success === false || !Array.isArray(payload?.data)) {
    throw new Error("Unexpected hero slides response");
  }

  const seen = new Set();
  return payload.data.filter(item => {
    if (!item || item.id == null || seen.has(String(item.id)) || item.isActive === false) return false;
    if (item.mediaType !== "image" && item.mediaType !== "video") return false;
    if (!isInternalPath(item.mediaUrl)) return false;
    seen.add(String(item.id));
    return true;
  }).map(item => ({
    ...item,
    durationMs: heroSlideDelay(item.durationMs),
  }));
}
