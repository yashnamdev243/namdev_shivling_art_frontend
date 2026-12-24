import { apiDelete, apiGet, apiPatch, apiPost } from "../api/axios";
import { ENDPOINTS } from "../config/api";

const reviewService = {
  async testimonials(config = {}) {
    return apiGet(ENDPOINTS.reviews.testimonials, config);
  },
  async list(productId, config = {}) {
    return apiGet(`/products/${productId}/reviews`, config);
  },
  async getMine(productId, config = {}) {
    return apiGet(ENDPOINTS.reviews.mine(productId), config);
  },
  async create(productId, payload) {
    return apiPost(`/products/${productId}/reviews`, payload);
  },
  async update(reviewId, payload) {
    return apiPatch(ENDPOINTS.reviews.update(reviewId), payload);
  },
  async remove(reviewId) {
    return apiDelete(`/reviews/${reviewId}`);
  },
};

export default reviewService;
