import { apiGet, apiPost } from "../api/axios";

const likeService = {
  async getProductLikes(productId, config = {}) {
    return apiGet(`/products/${productId}/like`, config);
  },

  async toggle(productId) {
    return apiPost(`/products/${productId}/like`);
  },
};

export default likeService;
