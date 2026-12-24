import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import productService from "../services/productService";

const KEY = "products";

function normalizeFilters(filters = {}) {
  const clean = {};
  for (const [k, v] of Object.entries(filters)) {
    if (v !== undefined && v !== null && v !== "") {
      clean[k] = v;
    }
  }
  return clean;
}

export function useProducts(filters = {}, options = {}) {
  const normalized = normalizeFilters(filters);
  return useQuery({
    queryKey: [KEY, normalized],
    queryFn: ({ signal }) => productService.getAll(normalized, { signal }),
    placeholderData: (previousData) => previousData,
    ...options,
  });
}

export function useProduct(id, options = {}) {
  return useQuery({
    queryKey: [KEY, "detail", String(id || "")],
    queryFn: async ({ signal }) => {
      const response = await productService.getById(id, { signal });

      if (response?.product) {
        return {
          ...response.product,
          stats: response.stats || {
            likes: 0,
            wishlist: 0,
            reviews: 0,
            rating: 0,
          },
        };
      }

      if (response?.data?.product) {
        return {
          ...response.data.product,
          stats: response.data.stats || {
            likes: 0,
            wishlist: 0,
            reviews: 0,
            rating: 0,
          },
        };
      }

      return response?.data || response;
    },
    enabled: Boolean(id),
    ...options,
  });
}

function invalidateProductCaches(queryClient) {
  queryClient.invalidateQueries({ queryKey: [KEY] });
  queryClient.invalidateQueries({ queryKey: ["random-products"] });
  queryClient.invalidateQueries({ queryKey: ["dashboard-stats"] });
}

export function useCreateProduct() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload) => productService.create(payload),
    onSuccess: () => {
      toast.success("Product created");
      invalidateProductCaches(queryClient);
    },
    onError: (err) => {
      toast.error(err?.message || "Failed to create product");
    },
  });
}

export function useUpdateProduct() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, payload }) => productService.update(id, payload),
    onSuccess: () => {
      toast.success("Product updated");
      invalidateProductCaches(queryClient);
    },
    onError: (err) => {
      toast.error(err?.message || "Failed to update product");
    },
  });
}

export function useDeleteProduct() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id) => productService.remove(id),
    onSuccess: () => {
      toast.success("Product deleted");
      invalidateProductCaches(queryClient);
    },
    onError: (err) => {
      toast.error(err?.message || "Failed to delete product");
    },
  });
}

export function useRandomProducts(limit = 8, options = {}) {
  return useQuery({
    queryKey: ["random-products", limit],
    queryFn: ({ signal }) => productService.getRandom(limit, { signal }),
    placeholderData: (previousData) => previousData,
    ...options,
  });
}
