// // Pass the same authenticated axios instance used by your other admin pages.
// // If its baseURL already ends with /api, use the default endpoint.
// export function createHeroSliderApi(client, endpoint = "/admin/hero-slides") {
//   if (!client) throw new Error("An authenticated API client is required");
//   const root = endpoint.replace(/\/$/, "");

//   return {
//     async list({ page = 1, limit = 12, search = "", status = "all", signal } = {}) {
//       const params = { page, limit };
//       if (search.trim()) params.search = search.trim();
//       if (status !== "all") params.isActive = status === "active";
//       const { data } = await client.get(root, { params, signal });
//       return data;
//     },

//     async create(formData, onUploadProgress) {
//       const { data } = await client.post(root, formData, {
//         // Let the browser/axios generate the multipart boundary, even when
//         // the shared client has a default JSON content-type.
//         headers: { "Content-Type": undefined },
//         onUploadProgress,
//       });
//       return data;
//     },

//     async update(id, formData, onUploadProgress) {
//       const { data } = await client.patch(`${root}/${id}`, formData, {
//         headers: { "Content-Type": undefined },
//         onUploadProgress,
//       });
//       return data;
//     },

//     async setActive(id, isActive) {
//       const { data } = await client.patch(`${root}/${id}`, { isActive });
//       return data;
//     },

//     async remove(id) {
//       const { data } = await client.delete(`${root}/${id}`);
//       return data;
//     },
//   };
// }

import { ENDPOINTS } from "../../config/api";

export function createHeroSliderApi(
  client,
  endpoint = ENDPOINTS.heroSlides.adminList
) {
  if (!client) {
    throw new Error("An authenticated API client is required");
  }

  const root = endpoint.replace(/\/$/, "");

  return {
    // Public homepage slides
    async getPublicSlides() {
      const { data } = await client.get(
        ENDPOINTS.heroSlides.list,
        { skipAuth: true }
      );

      return data;
    },

    // Admin slides with filters and pagination
    async list({
      page = 1,
      limit = 12,
      search = "",
      status = "all",
      signal,
    } = {}) {
      const params = { page, limit };

      if (search.trim()) {
        params.search = search.trim();
      }

      if (status !== "all") {
        params.isActive = status === "active";
      }

      const { data } = await client.get(root, {
        params,
        signal,
      });

      return data;
    },

    // Single slide
    async getSlide(id) {
      const { data } = await client.get(`${root}/${id}`);
      return data;
    },

    // Create slide
    async create(formData, onUploadProgress) {
      const { data } = await client.post(root, formData, {
        timeout: 180000,
        headers: { "Content-Type": undefined },
        onUploadProgress,
      });

      return data;
    },

    // Update slide
    async update(id, formData, onUploadProgress) {
      const { data } = await client.patch(
        `${root}/${id}`,
        formData,
        {
          timeout: 180000,
          headers: { "Content-Type": undefined },
          onUploadProgress,
        }
      );

      return data;
    },

    // Publish / Unpublish
    async setActive(id, isActive) {
      const { data } = await client.patch(`${root}/${id}`, {
        isActive,
      });

      return data;
    },

    // Delete slide
    async remove(id) {
      const { data } = await client.delete(`${root}/${id}`);
      return data;
    },
  };
}