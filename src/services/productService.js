import { apiGet, apiPost, apiPut, apiDelete } from "../api/axios";
import { ENDPOINTS } from "../config/api";

export const productService = {
  async getAll(params = {}, config = {}) {
    return apiGet(ENDPOINTS.products.list, { ...config, params });
  },

  async getById(id, config = {}) {
    return apiGet(ENDPOINTS.products.detail(id), config);
  },

  async create(payload) {
    return apiPost(ENDPOINTS.products.create, payload);
  },

  async update(id, payload) {
    return apiPut(ENDPOINTS.products.update(id), payload);
  },

  async remove(id) {
    return apiDelete(ENDPOINTS.products.remove(id));
  },

  async getRandom(limit = 8, config = {}) {
    return apiGet(ENDPOINTS.products.random, {
      ...config,
      params: { limit },
    });
  },
};

export default productService;
