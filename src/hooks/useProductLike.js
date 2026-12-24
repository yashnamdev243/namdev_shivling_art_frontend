import { useCallback, useEffect, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import likeService from "../services/likeService";
import { acquireSocket, releaseSocket } from "../services/socket";

export default function useProductLike(productId, { realtime = false } = {}) {
  const queryClient = useQueryClient();
  const [loading, setLoading] = useState(false);
  const queryKey = ["product-likes", String(productId || "")];

  const { data, refetch } = useQuery({
    queryKey,
    queryFn: ({ signal }) => likeService.getProductLikes(productId, { signal }),
    enabled: Boolean(productId),
    staleTime: 1000 * 60, // 1 minute cache across cards & details
  });

  useEffect(() => {
    if (!realtime || !productId) return undefined;

    const socket = acquireSocket();
    socket.emit("product:join", productId);

    const handleLikes = (payload) => {
      if (String(payload?.productId) !== String(productId)) return;
      queryClient.setQueryData(queryKey, (prev) => ({
        ...(prev || {}),
        likeCount: Number(payload?.likeCount ?? prev?.likeCount ?? 0),
        // Preserve the current user's personal `liked` state so another user's
        // broadcast never flips this user's button.
        liked: Boolean(prev?.liked),
        users: Array.isArray(payload?.users) ? payload.users : prev?.users || [],
      }));
    };

    socket.on("product:likes", handleLikes);

    return () => {
      socket.off("product:likes", handleLikes);
      socket.emit("product:leave", productId);
      releaseSocket();
    };
  }, [realtime, productId, queryClient]);

  const toggleLike = useCallback(async () => {
    if (!productId || loading) return null;
    try {
      setLoading(true);
      const response = await likeService.toggle(productId);
      queryClient.setQueryData(queryKey, {
        likeCount: Number(response?.likeCount || 0),
        liked: Boolean(response?.liked),
        users: Array.isArray(response?.users) ? response.users : [],
      });
      toast.success(
        response?.message || (response?.liked ? "Product liked." : "Like removed."),
      );
      return response;
    } catch (error) {
      toast.error(error?.message || "Unable to update like.");
      throw error;
    } finally {
      setLoading(false);
    }
  }, [productId, loading, queryClient]);

  return {
    liked: Boolean(data?.liked),
    likeCount: Number(data?.likeCount || 0),
    users: Array.isArray(data?.users) ? data.users : [],
    loading,
    toggleLike,
    refreshLikes: refetch,
  };
}
