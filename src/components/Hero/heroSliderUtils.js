const MB = 1024 * 1024;
export const IMAGE_ACCEPT = ".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp";
export const MEDIA_ACCEPT = IMAGE_ACCEPT + ",.mp4,.webm,video/mp4,video/webm";

export function getFileKind(file) {
  if (!file) return null;
  if (["image/jpeg", "image/png", "image/webp"].includes(file.type)) return "image";
  if (["video/mp4", "video/webm"].includes(file.type)) return "video";
  // Some browser/OS combinations do not provide a MIME type.
  if (!file.type || file.type === "application/octet-stream") {
    if (/\.(jpe?g|png|webp)$/i.test(file.name)) return "image";
    if (/\.(mp4|webm)$/i.test(file.name)) return "video";
  }
  return null;
}

export function validateMedia(file, posterOnly = false) {
  const kind = getFileKind(file);
  if (!kind || (posterOnly && kind !== "image")) {
    return posterOnly ? "Choose a JPG, PNG or WebP image." : "Choose JPG, PNG, WebP, MP4 or WebM.";
  }
  if (file.size === 0) return "This file is empty.";
  const limit = kind === "image" ? 8 : 35;
  if (file.size > limit * MB) return `This ${kind} exceeds the ${limit} MB limit.`;
  return null;
}

export function mediaSrc(origin, relativeUrl) {
  if (!relativeUrl || !relativeUrl.startsWith("/") || relativeUrl.startsWith("//")) return "";
  return `${(origin || "").replace(/\/+$/, "")}${relativeUrl}`;
}

export function makeInitialValues(slide) {
  return {
    title: slide?.title ?? "",
    productName: slide?.productName ?? "",
    size: slide?.size ?? "",
    description: slide?.description ?? "",
    altText: slide?.altText ?? "",
    seoTitle: slide?.seoTitle ?? "",
    seoDescription: slide?.seoDescription ?? "",
    keywords: Array.isArray(slide?.keywords) ? slide.keywords : [],
    buttonText: slide?.buttonText ?? "",
    buttonLink: slide?.buttonLink ?? "",
    displayOrder: slide?.displayOrder ?? 0,
    durationSeconds: (slide?.durationMs ?? 5000) / 1000,
    isActive: slide?.isActive ?? false,
  };
}

export function makeSlideFormData(values, { media, poster, removePoster = false } = {}) {
  const formData = new FormData();
  for (const key of [
    "title", "productName", "size", "description", "altText", "seoTitle",
    "seoDescription", "buttonText", "buttonLink",
  ]) {
    formData.append(key, (values[key] || "").trim());
  }
  formData.append("keywords", JSON.stringify((values.keywords || []).map(x => x.trim()).filter(Boolean)));
  formData.append("displayOrder", String(values.displayOrder ?? 0));
  formData.append("durationMs", String(Math.round((values.durationSeconds ?? 5) * 1000)));
  formData.append("isActive", values.isActive ? "true" : "false");
  if (media) formData.append("media", media);
  if (poster) formData.append("poster", poster);
  else if (removePoster) formData.append("removePoster", "true");
  return formData;
}

export function validButtonLink(value) {
  return !value || (/^\/(?!\/)/.test(value.trim()) && !/[\\\s\x00-\x1f\x7f]/.test(value.trim()));
}

export function errorMessage(error, fallback = "Something went wrong. Please try again.") {
  const message = error?.response?.data?.message;
  return typeof message === "string" && message ? message : fallback;
}
