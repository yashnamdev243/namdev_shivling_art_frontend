export function slugify(value = "") {
  return String(value)
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function entityId(entity) {
  return entity?.slug || entity?._id || entity?.id || "";
}

export function productPath(product) {
  const id = product?.slug || product?._id || product?.id;
  return id ? `/products/${encodeURIComponent(id)}` : "/products";
}

export function categoryPath(category) {
  const id = category?.slug || category?._id || category?.id || category?.name;
  return id ? `/categories/${encodeURIComponent(slugify(id))}` : "/products";
}
