import axios from "axios";
import { API_BASE_URL } from "../config/api";
import { STORAGE_KEYS } from "../config/constants";

export const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 20000,
  headers: { Accept: "application/json" },
});

function isAdminRequest(config) {
  if (config?.skipAuth) return false;
  if (config?.forceUserAuth) return false;
  const url = String(config?.url || "");
  const method = String(config?.method || "get").toLowerCase();

  if (url.startsWith("/admin") || url.startsWith("/dashboard")) return true;
  if (
    url.startsWith("/products") &&
    ["post", "put", "patch", "delete"].includes(method)
  ) {
    // Product interaction routes remain customer-authenticated.
    if (/\/products\/[^/]+\/(like|reviews)(\/|$)/.test(url)) return false;
    return true;
  }
  if (
    url.startsWith("/categories") &&
    ["post", "put", "patch", "delete"].includes(method)
  ) {
    return true;
  }
  if (url.startsWith("/upload") && method !== "get") return true;
  return false;
}

function defaultMessageForStatus(status, fallback) {
  if (status === 400) return fallback || "Invalid request. Please check your input.";
  if (status === 401) return fallback || "Your session has expired. Please login again.";
  if (status === 403) return fallback || "You do not have permission to perform this action.";
  if (status === 404) return fallback || "The requested resource was not found.";
  if (status === 429) return fallback || "Too many requests. Please wait a moment and try again.";
  if (status >= 500) return fallback || "Server error. Please try again shortly.";
  return fallback || "Something went wrong. Please try again.";
}

api.interceptors.request.use((config) => {
  if (config.skipAuth) return config;

  const key = isAdminRequest(config)
    ? STORAGE_KEYS.adminToken
    : STORAGE_KEYS.token;
  let token = null;
  try {
    token = localStorage.getItem(key);
  } catch {
    token = null;
  }

  if (token) {
    config.headers = config.headers || {};
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Preserve request cancellation semantics for AbortController / React Query.
    if (axios.isCancel(error) || error?.code === "ERR_CANCELED") {
      return Promise.reject({ cancelled: true, message: "Request cancelled.", raw: error });
    }

    const config = error?.config || {};
    const status = error?.response?.status;
    const serverMessage =
      error?.response?.data?.message || error?.response?.data?.error;
    const isNetworkError = !error?.response && error?.code !== "ECONNABORTED";
    const isTimeout = error?.code === "ECONNABORTED";

    const message = isTimeout
      ? "Request timed out. Please check your connection and try again."
      : isNetworkError
        ? "Network error. Please check your internet connection."
        : defaultMessageForStatus(status, serverMessage || error?.message);

    if (status === 401 && !config?.skipAuth) {
      const admin = isAdminRequest(config);
      const key = admin ? STORAGE_KEYS.adminToken : STORAGE_KEYS.token;
      const userKey = admin ? STORAGE_KEYS.adminUser : STORAGE_KEYS.user;
      try {
        localStorage.removeItem(key);
        localStorage.removeItem(userKey);
      } catch {
        // ignore storage errors
      }
      if (typeof window !== "undefined") {
        window.dispatchEvent(
          new CustomEvent("auth:expired", { detail: { isAdmin: admin } }),
        );
      }
    }

    return Promise.reject({ status, message, raw: error });
  },
);

export async function apiGet(url, config) {
  return (await api.get(url, config)).data;
}
export async function apiPost(url, body, config) {
  return (await api.post(url, body, config)).data;
}
export async function apiPut(url, body, config) {
  return (await api.put(url, body, config)).data;
}
export async function apiPatch(url, body, config) {
  return (await api.patch(url, body, config)).data;
}
export async function apiDelete(url, config) {
  return (await api.delete(url, config)).data;
}
export default api;
