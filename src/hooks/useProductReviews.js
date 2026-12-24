import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";
import reviewService from "../services/reviewService";
import { acquireSocket, releaseSocket } from "../services/socket";
import useAuth from "./useAuth";

function computeStats(reviews) {
  const distribution = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
  let sum = 0;
  for (const r of reviews) {
    const val = Math.min(5, Math.max(1, Math.round(Number(r?.rating) || 0)));
    distribution[val] += 1;
    sum += Number(r?.rating) || 0;
  }
  return {
    count: reviews.length,
    rating: reviews.length ? Number((sum / reviews.length).toFixed(1)) : 0,
    distribution,
  };
}

export default function useProductReviews(productId) {
  const { isAuthenticated, user } = useAuth();
  const [reviews, setReviews] = useState([]);
  const [myReview, setMyReview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [myReviewLoading, setMyReviewLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const loadReviews = useCallback(
    async (signal) => {
      if (!productId) {
        setReviews([]);
        return;
      }
      try {
        setLoading(true);
        const response = await reviewService.list(productId, { signal });
        if (signal?.aborted) return;
        setReviews(Array.isArray(response?.reviews) ? response.reviews : []);
      } catch (error) {
        if (error?.cancelled || signal?.aborted) return;
        setReviews([]);
      } finally {
        if (!signal?.aborted) setLoading(false);
      }
    },
    [productId],
  );

  const loadMyReview = useCallback(
    async (signal) => {
      if (!productId || !isAuthenticated) {
        setMyReview(null);
        return;
      }
      try {
        setMyReviewLoading(true);
        const response = await reviewService.getMine(productId, { signal });
        if (signal?.aborted) return;
        setMyReview(response?.review || null);
      } catch (error) {
        if (error?.cancelled || signal?.aborted) return;
        setMyReview(null);
      } finally {
        if (!signal?.aborted) setMyReviewLoading(false);
      }
    },
    [productId, isAuthenticated],
  );

  useEffect(() => {
    const controller = new AbortController();
    loadReviews(controller.signal);
    return () => controller.abort();
  }, [loadReviews]);

  useEffect(() => {
    const controller = new AbortController();
    loadMyReview(controller.signal);
    return () => controller.abort();
  }, [loadMyReview]);

  useEffect(() => {
    if (!productId) return undefined;
    const socket = acquireSocket();
    socket.emit("product:join", productId);

    const onNew = (review) => {
      if (
        String(review?.product_id) !== String(productId) ||
        review?.status !== "approved"
      ) {
        return;
      }
      setReviews((prev) =>
        prev.some((x) => String(x.id) === String(review.id))
          ? prev
          : [review, ...prev],
      );
    };

    const onUpdated = (review) => {
      if (String(review?.product_id) !== String(productId)) return;

      // Sync the authenticated owner's private review state too.
      if (user?.id && String(review?.user_id) === String(user.id)) {
        setMyReview(review);
      }

      setReviews((prev) => {
        if (review?.status !== "approved") {
          return prev.filter((x) => String(x.id) !== String(review.id));
        }
        const exists = prev.some((x) => String(x.id) === String(review.id));
        return exists
          ? prev.map((x) => (String(x.id) === String(review.id) ? review : x))
          : [review, ...prev];
      });
    };

    const onDeleted = (reviewId) => {
      setReviews((prev) => prev.filter((x) => String(x.id) !== String(reviewId)));
      setMyReview((prev) =>
        prev && String(prev.id) === String(reviewId) ? null : prev,
      );
    };

    socket.on("product:review:new", onNew);
    socket.on("product:review:updated", onUpdated);
    socket.on("product:review:deleted", onDeleted);

    return () => {
      socket.off("product:review:new", onNew);
      socket.off("product:review:updated", onUpdated);
      socket.off("product:review:deleted", onDeleted);
      socket.emit("product:leave", productId);
      releaseSocket();
    };
  }, [productId, user?.id]);

  const addReview = useCallback(
    async (payload) => {
      if (!productId || submitting) return null;
      try {
        setSubmitting(true);
        const response = await reviewService.create(productId, payload);
        if (response?.review) {
          setMyReview(response.review);
          if (response.review.status === "approved") {
            setReviews((prev) =>
              prev.some((x) => String(x.id) === String(response.review.id))
                ? prev
                : [response.review, ...prev],
            );
          }
        }
        toast.success(response?.message || "Review published successfully.");
        return response;
      } catch (error) {
        toast.error(error?.message || "Unable to submit review.");
        throw error;
      } finally {
        setSubmitting(false);
      }
    },
    [productId, submitting],
  );

  const updateReview = useCallback(
    async (reviewId, payload) => {
      if (!reviewId || submitting) return null;
      try {
        setSubmitting(true);
        const response = await reviewService.update(reviewId, payload);
        if (response?.review) {
          setMyReview(response.review);
          // Edited reviews return to pending approval — remove from public list until approved.
          setReviews((prev) =>
            prev.filter((x) => String(x.id) !== String(response.review.id)),
          );
        }
        toast.success(
          response?.message ||
            "Review updated successfully and submitted for approval.",
        );
        return response;
      } catch (error) {
        toast.error(error?.message || "Unable to update review.");
        throw error;
      } finally {
        setSubmitting(false);
      }
    },
    [submitting],
  );

  return {
    reviews,
    stats: computeStats(reviews),
    myReview,
    loading,
    myReviewLoading,
    submitting,
    addReview,
    updateReview,
    refreshReviews: () => {
      loadReviews();
      loadMyReview();
    },
  };
}
