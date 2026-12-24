import { useCallback, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";
import { fetchWishlist, removeWishlist, toggleWishlist } from "../redux/wishlistSlice";
import useAuth from "./useAuth";

const getProductId = (product) =>
  Number(product?._id || product?.id || product?.product_id);

export function useWishlist() {
  const dispatch = useDispatch();
  const { items, loading, status, error } = useSelector((state) => state.wishlist);
  const { isAuthenticated, loading: authLoading } = useAuth();

  useEffect(() => {
    if (authLoading || !isAuthenticated) return;
    // Deduplicate across Navbar, MobileDrawer, WishlistButton, and ProductCards:
    // only fetch once per login session (reset to "idle" on logout).
    if (status === "idle") {
      dispatch(fetchWishlist());
    }
  }, [isAuthenticated, authLoading, status, dispatch]);

  const isWishlisted = useCallback(
    (productId) => items.some((item) => getProductId(item) === Number(productId)),
    [items],
  );

  const toggle = useCallback(
    async (product) => {
      if (!isAuthenticated) {
        toast.error("Please login to use your wishlist.");
        return null;
      }
      const productId = getProductId(product);
      if (!productId) return null;

      try {
        const response = await dispatch(toggleWishlist(productId)).unwrap();
        toast.success(
          response?.message ||
            (response?.wishlisted ? "Added to wishlist." : "Removed from wishlist."),
        );
        return response;
      } catch (err) {
        toast.error(String(err || "Unable to update wishlist."));
        throw err;
      }
    },
    [isAuthenticated, dispatch],
  );

  const remove = useCallback(
    async (productId) => {
      try {
        const response = await dispatch(removeWishlist(productId)).unwrap();
        toast.success(response?.message || "Removed from wishlist.");
        return response;
      } catch (err) {
        toast.error(String(err || "Unable to remove wishlist."));
        throw err;
      }
    },
    [dispatch],
  );

  return {
    items,
    loading,
    status,
    error,
    wishlistCount: items.length,
    isWishlisted,
    toggleWishlist: toggle,
    removeFromWishlist: remove,
  };
}

export default useWishlist;
