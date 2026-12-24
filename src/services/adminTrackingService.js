
import { apiDelete, apiGet } from "../api/axios";
import { ENDPOINTS } from "../config/api";

const adminTrackingService = {
  likes: (params = {}, config = {}) =>
    apiGet(ENDPOINTS.admin.likes, { ...config, params }),
  deleteLike: (id) => apiDelete(ENDPOINTS.admin.likeDelete(id)),
  wishlists: (params = {}, config = {}) =>
    apiGet(ENDPOINTS.admin.wishlists, { ...config, params }),
};

export default adminTrackingService;
