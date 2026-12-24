import { apiDelete, apiGet, apiPatch } from "../api/axios";
import { ENDPOINTS } from "../config/api";

const adminReviewService = {
  list: (params = {}, config = {}) =>
    apiGet(ENDPOINTS.admin.reviews, { ...config, params }),
  getOne: (id, config = {}) =>
    apiGet(ENDPOINTS.admin.reviewDetail(id), config),
  updateStatus: (id, status) =>
    apiPatch(ENDPOINTS.admin.reviewStatus(id), { status }),
  feature: (id, is_featured) =>
    apiPatch(
      ENDPOINTS.admin.reviewFeature(id),
      typeof is_featured === "boolean" ? { is_featured } : {},
    ),
  remove: (id) => apiDelete(ENDPOINTS.admin.reviewDelete(id)),
};

export default adminReviewService;
