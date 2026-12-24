import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import categoryService from "../services/categoryService";

const KEY = "categories";

export function useCategories(filters = {}, options = {}) {
  return useQuery({
    queryKey: [KEY, filters],
    queryFn: ({ signal }) => categoryService.getAll(filters, { signal }),
    staleTime: 1000 * 60 * 10,
    ...options,
  });
}

export function useCategory(id, options = {}) {
  return useQuery({
    queryKey: [KEY, id],
    queryFn: ({ signal }) => categoryService.getById(id, { signal }),
    enabled: Boolean(id),
    ...options,
  });
}

function invalidateCategoryCaches(queryClient) {
  queryClient.invalidateQueries({ queryKey: [KEY] });
  queryClient.invalidateQueries({ queryKey: ["dashboard-stats"] });
}

export function useCreateCategory() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload) => categoryService.create(payload),
    onSuccess: () => {
      toast.success("Category created");
      invalidateCategoryCaches(queryClient);
    },
    onError: (err) => toast.error(err.message || "Failed to create category"),
  });
}

export function useUpdateCategory() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, payload }) => categoryService.update(id, payload),
    onSuccess: () => {
      toast.success("Category updated");
      invalidateCategoryCaches(queryClient);
    },
    onError: (err) => toast.error(err.message || "Failed to update category"),
  });
}

export function useDeleteCategory() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id) => categoryService.remove(id),
    onSuccess: () => {
      toast.success("Category deleted");
      invalidateCategoryCaches(queryClient);
    },
    onError: (err) => toast.error(err.message || "Failed to delete category"),
  });
}
