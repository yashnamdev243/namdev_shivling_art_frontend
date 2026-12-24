import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";
import ScrollToTop from "../layouts/ScrollToTop";
import ErrorBoundary from "../components/common/ErrorBoundary";

// Admin shell and guard are lazy-loaded so public visitors never download admin code.
const AdminLayout = lazy(() => import("../layouts/AdminLayout"));
const ProtectedRoute = lazy(() => import("../components/common/ProtectedRoute"));

const Home = lazy(() => import("../pages/Home/Home"));
const About = lazy(() => import("../pages/About/About"));
const Products = lazy(() => import("../pages/Products/Products"));
const ProductDetails = lazy(() => import("../pages/Products/ProductDetails"));
const Gallery = lazy(() => import("../pages/Gallery/Gallery"));
const Contact = lazy(() => import("../pages/Contact/Contact"));
const Wishlist = lazy(() => import("../pages/Products/Wishlist"));
const NotFound = lazy(() => import("../pages/NotFound/NotFound"));
const SEOInfoPage = lazy(() => import("../pages/Info/SEOInfoPage"));

const Login = lazy(() => import("../pages/Auth/Login"));
const Register = lazy(() => import("../pages/Auth/Register"));
const AdminLogin = lazy(() => import("../pages/Auth/AdminLogin"));

const Dashboard = lazy(() => import("../pages/Admin/Dashboard"));
const ProductList = lazy(() => import("../pages/Admin/Products/ProductList"));
const CategoryList = lazy(() => import("../pages/Admin/Categories/CategoryList"));
const UserList = lazy(() => import("../pages/Admin/Users/UserList"));
const ReviewList = lazy(() => import("../pages/Admin/Reviews/ReviewList"));
const ActivityList = lazy(() => import("../pages/Admin/Activity/ActivityList"));
const WishlistTracking = lazy(() => import("../pages/Admin/Wishlists/WishlistTracking"));
const LikeTracking = lazy(() => import("../pages/Admin/Likes/LikeTracking"));
const CouponList = lazy(() => import("../pages/Admin/Coupons/CouponList"));
const AdminHeroSliderPage = lazy(() => import("../components/admin/AdminHeroSliderPage"));

function RouteFallback() {
  return (
    <div className="flex min-h-[55vh] items-center justify-center" role="status" aria-label="Loading page">
      <div className="h-9 w-9 animate-spin rounded-full border-4 border-[#D4AF6A]/20 border-t-[#D4AF6A]" />
    </div>
  );
}

function AppRoutesInner() {
  const location = useLocation();
  const backgroundLocation = location.state?.backgroundLocation;
  const isAuthPath = location.pathname === "/login" || location.pathname === "/register";

  const routesLocation =
    backgroundLocation ||
    (isAuthPath
      ? { ...location, pathname: "/", search: "", state: null }
      : location);

  return (
    <ErrorBoundary>
      <Suspense fallback={<RouteFallback />}>
        <Routes location={routesLocation}>
          <Route path="/" element={<MainLayout />}>
            <Route index element={<Home />} />
            <Route path="about" element={<About />} />
            <Route path="products">
              <Route index element={<Products />} />
              <Route path=":id" element={<ProductDetails />} />
            </Route>
            <Route path="categories/:slug" element={<Products />} />
            <Route path="gallery" element={<Gallery />} />
            <Route path="contact" element={<Contact />} />
            <Route path="wishlist" element={<Wishlist />} />
            <Route path=":slug" element={<SEOInfoPage />} />
          </Route>

          <Route path="/admin-login" element={<AdminLogin />} />

          <Route element={<ProtectedRoute />}>
            <Route path="/admin" element={<AdminLayout />}>
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="products" element={<ProductList />} />
              <Route path="categories" element={<CategoryList />} />
              <Route path="users" element={<UserList />} />
              <Route path="reviews" element={<ReviewList />} />
              <Route path="activity" element={<ActivityList />} />
              <Route path="wishlists" element={<WishlistTracking />} />
              <Route path="likes" element={<LikeTracking />} />
              <Route path="coupons" element={<CouponList />} />
              <Route path="hero-slider" element={<AdminHeroSliderPage />} />
            </Route>
          </Route>

          <Route path="*" element={<NotFound />} />
        </Routes>

        {isAuthPath && (
          <Routes location={location}>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Routes>
        )}
      </Suspense>
    </ErrorBoundary>
  );
}

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <AppRoutesInner />
    </BrowserRouter>
  );
}
