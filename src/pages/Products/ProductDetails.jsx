// import { useEffect, useMemo, useState } from "react";
// import { useParams, Link } from "react-router-dom";
// import { Button } from "antd";
// import {
//   WhatsAppOutlined,
//   PhoneOutlined,
//   ArrowLeftOutlined,
//   CheckCircleFilled,
//   ToolOutlined,
// } from "@ant-design/icons";

// import Seo from "../../components/common/Seo";
// import Loader from "../../components/common/Loader";
// import ErrorState from "../../components/common/ErrorState";
// import ShareProduct from "../../components/common/ShareProduct";
// import { useProduct, useProducts } from "../../hooks/useProducts";
// import { formatCurrency } from "../../utils/format";
// import { SITE } from "../../config/constants";
// import { ROUTES } from "../../config/routes";
// import ProductCard from "../../components/cards/ProductCard";
// import { extractList, getFileUrl, PLACEHOLDER_IMAGE } from "../../utils/fileUrl";
// import ProductLikeButton from "../../components/product/ProductLikeButton";
// import WishlistButton from "../../components/product/WishlistButton";
// import ProductReviewForm from "../../components/product/ProductReviewForm";
// import ProductReviewList from "../../components/product/ProductReviewList";
// import useProductLike from "../../hooks/useProductLike";
// import useProductReviews from "../../hooks/useProductReviews";
// import CouponApplyBox from "../../components/coupon/CouponApplyBox";
// import { slugify } from "../../utils/seo";
// import { trackEvent } from "../../utils/analytics";
// import useAuth from "../../hooks/useAuth";

// // Standard size bands we can craft to order, from small home-worship
// // pieces up to full temple installations. "Custom" opens a bespoke
// // crafting conversation instead of a fixed size.
// const SIZE_OPTIONS = [
//   "1 - 3 inch",
//   "3 - 6 inch",
//   "6 - 9 inch",
//   "9 - 12 inch",
//   "1 - 2 ft",
//   "2 - 3 ft",
//   "3 - 5 ft",
//   "5 - 8 ft",
//   "8 - 12 ft",
//   "12 - 18 ft",
//   "18 - 24 ft",
// ];

// export default function ProductDetails() {
//   const { id } = useParams();
//   const isNumericId = /^\d+$/.test(String(id || ""));
//   // Only fetch a catalog lookup list when the URL param is a slug rather than a numeric ID.
//   const { data: catalogData } = useProducts(
//     { limit: 100 },
//     { enabled: Boolean(id) && !isNumericId },
//   );
//   const catalog = extractList(catalogData, ["products"]);
//   const matchedCatalogProduct = isNumericId
//     ? null
//     : catalog.find((item) =>
//         [item.slug, item._id, item.id].some((value) => value && String(value) === id),
//       ) || catalog.find((item) => item.name && slugify(item.name) === id);
//   const productIdentifier = matchedCatalogProduct?._id || matchedCatalogProduct?.id || id;
//   const { data: product, isLoading, isError, error, refetch } = useProduct(productIdentifier);
//   const { data: relatedData } = useProducts(
//     {
//       category: product?.category,
//       limit: 4,
//     },
//     { enabled: Boolean(product?.category) },
//   );

//   const gallery = useMemo(() => {
//     const images = [];

//     if (product?.image) {
//       images.push(getFileUrl(product.image));
//     }

//     if (Array.isArray(product?.gallery)) {
//       images.push(...product.gallery.map(getFileUrl));
//     }

//     return images;
//   }, [product]);

//   const [activeImage, setActiveImage] = useState(0);
//   const [selectedSize, setSelectedSize] = useState(null);
//   const [isCustomSize, setIsCustomSize] = useState(false);
//   const [appliedCoupon, setAppliedCoupon] = useState(null);
//   const [editingReview, setEditingReview] = useState(false);
//   const { user } = useAuth();

//   useEffect(() => {
//     setActiveImage(0);
//     setSelectedSize(null);
//     setIsCustomSize(false);
//     setAppliedCoupon(null);
//     setEditingReview(false);
//   }, [id]);

//   // IMPORTANT: all hooks must run on every render.
//   // Use the resolved numeric identifier when available.
//   const productId = product?._id || product?.id || (isNumericId ? id : null);

//   useProductLike(productId, { realtime: true });

//   const {
//     reviews,
//     stats,
//     myReview,
//     myReviewLoading,
//     loading: reviewsLoading,
//     submitting,
//     addReview,
//     updateReview,
//   } = useProductReviews(productId);

//   // Keep these returns AFTER every hook to avoid:
//   // "Rendered more hooks than during the previous render"
//   if (isLoading) return <Loader fullScreen label="Loading product..." />;
//   if (isError) return <ErrorState message={error?.message} onRetry={refetch} />;
//   if (!product) return <ErrorState message="Product not found." />;

//   //const wishlisted = isWishlisted(id);

//   const sizeText = isCustomSize
//     ? "a custom size (please advise on options up to 24 ft)"
//     : selectedSize
//       ? `size ${selectedSize}`
//       : null;

//   const whatsappMessage = sizeText
//     ? `Namaste, I'm interested in "${product.name}" (${SITE.name}) in ${sizeText}. Please share more details.`
//     : `Namaste, I'm interested in "${product.name}" (${SITE.name}). Please share more details.`;

//   const whatsappHref = `${SITE.social.whatsapp}?text=${encodeURIComponent(whatsappMessage)}`;

//   const customCraftMessage = `Namaste, I'd like to enquire about a custom-crafted "${product.name}"-style Shivling — a bespoke size or design. Could you please guide me on options?`;
//   const customCraftHref = `${SITE.social.whatsapp}?text=${encodeURIComponent(customCraftMessage)}`;

//   const related = extractList(relatedData, ["products"]).filter(
//     (p) => String(p._id || p.id) !== String(productId),
//   );

//   const trustFeatures = [
//     "100% Authentic Product",
//     "Premium Handcrafted Finish",
//     "Secure Packaging",
//     "Trusted Customer Support",
//   ];

//   const productUrl = `${SITE.url}/products/${encodeURIComponent(product.slug || productId)}`;
//   const productSchema = {
//     "@context": "https://schema.org",
//     "@type": "Product",
//     name: product.name,
//     description: product.description || undefined,
//     image: gallery,
//     sku: product.sku || product._id || product.id,
//     brand: { "@type": "Brand", name: SITE.name },
//     offers: typeof product.price === "number" ? {
//       "@type": "Offer",
//       url: productUrl,
//       priceCurrency: "INR",
//       price: product.price,
//       availability: product.stock === 0 ? "https://schema.org/OutOfStock" : "https://schema.org/InStock",
//     } : undefined,
//   };
//   const breadcrumbSchema = {
//     "@context": "https://schema.org",
//     "@type": "BreadcrumbList",
//     itemListElement: [
//       { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
//       { "@type": "ListItem", position: 2, name: "Products", item: `${SITE.url}/products` },
//       { "@type": "ListItem", position: 3, name: product.name, item: productUrl },
//     ],
//   };

//   return (
//     <>
//       <Seo
//         title={product.name}
//         description={product.description || `${product.name} — ${SITE.name}`}
//         path={`/products/${encodeURIComponent(product.slug || productId)}`}
//         image={gallery[0]}
//         type="product"
//         schema={[productSchema, breadcrumbSchema]}
//       />

//       <section className="relative overflow-hidden bg-gradient-to-b from-[#FBF7EF] via-white to-white px-4 py-16 sm:px-6 sm:py-20 lg:px-10 lg:py-28">
//         {/* Background Glow */}
//         <div className="pointer-events-none absolute left-0 top-0 h-56 w-56 rounded-full bg-[#D4AF6A]/[0.07] blur-[100px] sm:h-80 sm:w-80 sm:blur-[130px]" />
//         <div className="pointer-events-none absolute bottom-0 right-0 h-56 w-56 rounded-full bg-[#C9A227]/[0.06] blur-[100px] sm:h-80 sm:w-80 sm:blur-[130px]" />

//         <div className="container mx-auto max-w-7xl px-0 sm:px-5 mt-4 sm:mt-0">
//           <Link
//             to={ROUTES.products}
//             className="mb-8 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#1C1A17] transition-all hover:-translate-x-1 hover:text-[#A8823C] sm:mb-10 sm:text-sm"
//           >
//             <ArrowLeftOutlined aria-hidden="true" /> Collection
//           </Link>

//           <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
//             {/* Gallery */}
//             <div className="rounded-[4px] border border-[#1C1A17]/[0.06] bg-white p-6 shadow-[0_20px_60px_rgba(28,26,23,0.08)] sm:rounded-[8px] sm:p-10">
//               <div className="overflow-hidden rounded-[4px] bg-[#F7F2E7] sm:rounded-[8px]">
//                 <img
//                   src={gallery[activeImage] || PLACEHOLDER_IMAGE}
//                   alt={`${product.name} — ${product.category || "Namdev sacred sculpture"} view ${activeImage + 1}`}
//                   decoding="async"
//                   fetchPriority="high"
//                   onError={(e) => {
//                     if (e.currentTarget.src !== PLACEHOLDER_IMAGE) {
//                       e.currentTarget.src = PLACEHOLDER_IMAGE;
//                     }
//                   }}
//                   className="h-[320px] w-full object-cover transition duration-700 hover:scale-[1.04] sm:h-[450px] lg:h-[600px]"
//                 />
//               </div>

//               {gallery.length > 1 && (
//                 <div className="mt-4 grid grid-cols-4 gap-3 p-2 sm:mt-6 sm:grid-cols-5 sm:gap-4 sm:p-0">
//                   {gallery.map((img, i) => (
//                     <button
//                       key={img + i}
//                       onClick={() => setActiveImage(i)}
//                       aria-label={`View image ${i + 1}`}
//                       aria-current={activeImage === i}
//                       className={`group overflow-hidden rounded-xl border-2 transition-all duration-300 sm:rounded-2xl ${
//                         activeImage === i
//                           ? "border-[#A8823C] shadow-sm"
//                           : "border-[#1C1A17]/[0.08] hover:border-[#D4AF6A]/50"
//                       }`}
//                     >
//                       <img
//                         src={img}
//                         alt={`${product.name} thumbnail ${i + 1}`}
//                         loading="lazy"
//                         decoding="async"
//                         className="aspect-square w-full rounded-lg object-cover transition duration-500 group-hover:scale-105 sm:rounded-xl"
//                       />
//                     </button>
//                   ))}
//                 </div>
//               )}

//               {product.video && (
//                 <div className="mt-6 overflow-hidden rounded-[4px] border border-[#1C1A17]/[0.06] sm:mt-8 sm:rounded-[8px]">
//                   <video
//                     src={getFileUrl(product.video)}
//                     controls
//                     className="h-[260px] w-full object-cover sm:h-[400px] lg:h-[500px]"
//                   />
//                 </div>
//               )}
//               {/* Size selector */}
//               <div className="mt-6 rounded-sm border border-[#1C1A17]/[0.06] bg-[#FBF7EF] p-4 sm:mt-8 sm:rounded-md sm:p-5">
//                 <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A8823C] sm:text-sm">
//                   Available Sizes
//                 </h3>
//                 <p className="mt-2 text-xs text-[#6B6459] sm:text-sm">
//                   Handcrafted to order from 1 inch home-worship pieces up to 24
//                   ft temple installations.
//                 </p>

//                 <div className="mt-4 flex flex-wrap gap-2">
//                   {SIZE_OPTIONS.map((size) => (
//                     <button
//                       key={size}
//                       type="button"
//                       onClick={() => {
//                         setSelectedSize(size);
//                         setIsCustomSize(false);
//                       }}
//                       aria-pressed={selectedSize === size && !isCustomSize}
//                       className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition sm:px-4 sm:py-2 sm:text-sm ${
//                         selectedSize === size && !isCustomSize
//                           ? "border-[#1C1A17] bg-[#1C1A17] text-[#F2E3C8]"
//                           : "border-[#1C1A17]/15 bg-white text-[#4A453D] hover:border-[#A8823C]/50"
//                       }`}
//                     >
//                       {size}
//                     </button>
//                   ))}

//                   <button
//                     type="button"
//                     onClick={() => {
//                       setIsCustomSize(true);
//                       setSelectedSize(null);
//                     }}
//                     aria-pressed={isCustomSize}
//                     className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition sm:px-4 sm:py-2 sm:text-sm ${
//                       isCustomSize
//                         ? "border-[#1C1A17] bg-[#1C1A17] text-[#F2E3C8]"
//                         : "border-dashed border-[#D4AF6A]/50 bg-white text-[#A8823C] hover:border-[#A8823C]"
//                     }`}
//                   >
//                     <ToolOutlined aria-hidden="true" />
//                     Custom Size
//                   </button>
//                 </div>

//                 {isCustomSize && (
//                   <div className="mt-3 rounded-xl border border-dashed border-[#D4AF6A]/40 bg-white p-3 text-xs leading-6 text-[#6B6459] sm:text-sm">
//                     <span className="mb-1 block text-[10px] font-semibold uppercase tracking-[0.14em] text-[#A8823C]">
//                       Bespoke Crafting
//                     </span>
//                     We handcraft bespoke Shivlings to any dimension — from
//                     miniature 1-inch pieces to 24 ft temple centerpieces.
//                     Message our artisans below with your exact requirement and
//                     we'll guide you through material, timeline, and pricing.
//                   </div>
//                 )}
//               </div>

//               {Array.isArray(product.highlights) &&
//                 product.highlights.length > 0 && (
//                   <div className="mt-6 grid gap-3 sm:mt-8 sm:grid-cols-2">
//                     {product.highlights.map((item) => (
//                       <div key={item} className="flex items-center gap-2.5">
//                         <CheckCircleFilled
//                           className="text-base text-[#A8823C]"
//                           aria-hidden="true"
//                         />
//                         <span className="text-sm font-medium text-[#1C1A17] sm:text-base">
//                           {item}
//                         </span>
//                       </div>
//                     ))}
//                   </div>
//                 )}

//               <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:gap-4">
//                 <Button
//                   size="large"
//                   type="primary"
//                   icon={<WhatsAppOutlined />}
//                   href={whatsappHref}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   onClick={() => trackEvent("whatsapp_enquiry", { product_name: product.name })}
//                   className="!flex !h-11 !w-full !items-center !justify-center !gap-2 !rounded-2xl !border-none !bg-gradient-to-br !from-[#123524] !to-[#1A4A33] !px-6 !font-medium !text-[#F2E3C8] !shadow-none sm:!h-12 sm:!w-auto"
//                 >
//                   {selectedSize || isCustomSize
//                     ? "WhatsApp with Selection"
//                     : "WhatsApp"}
//                 </Button>

//                 {SITE.phoneRaw && (
//                   <Button
//                     size="large"
//                     icon={<PhoneOutlined />}
//                     href={`tel:${SITE.phoneRaw}`}
//                     onClick={() => trackEvent("phone_enquiry", { product_name: product.name })}
//                     className="!flex !h-11 !w-full !items-center !justify-center !gap-2 !rounded-2xl !border !border-[#1C1A17]/15 !px-6 !font-medium !text-[#1C1A17] !shadow-none hover:!border-[#A8823C]/50 hover:!text-[#A8823C] sm:!h-12 sm:!w-auto"
//                   >
//                     Call Now
//                   </Button>
//                 )}
//               </div>

//               {/* Custom crafting CTA */}
//               <a
//                 href={customCraftHref}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="mt-6 flex items-center gap-4 rounded-sm border border-dashed border-[#D4AF6A]/40 bg-[#FBF7EF] p-4 transition hover:border-[#A8823C]/60 sm:mt-8 sm:rounded-md sm:p-5"
//               >
//                 <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#D4AF6A]/25 bg-white text-lg text-[#A8823C] sm:h-12 sm:w-12 sm:text-xl">
//                   <ToolOutlined aria-hidden="true" />
//                 </div>
//                 <div>
//                   <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#A8823C]">
//                     Bespoke Crafting
//                   </span>
//                   <h4 className="mt-0.5 text-sm font-bold text-[#1C1A17] sm:text-base">
//                     Need something fully custom?
//                   </h4>
//                   <p className="mt-0.5 text-xs text-[#6B6459] sm:text-sm">
//                     Talk to our artisans about a specially crafted Shivling —
//                     any size, finish, or design.
//                   </p>
//                 </div>
//               </a>

//               <div className="mt-8 grid gap-3 border-t border-[#1C1A17]/[0.06] pt-6 sm:mt-10 sm:grid-cols-2 sm:gap-4">
//                 {trustFeatures.map((item) => (
//                   <div key={item} className="flex items-center gap-2.5">
//                     <CheckCircleFilled
//                       className="text-[#A8823C]"
//                       aria-hidden="true"
//                     />
//                     <span className="text-sm text-[#4A453D] sm:text-base">
//                       {item}
//                     </span>
//                   </div>
//                 ))}
//               </div>
//             </div>

//             {/* Info */}
//             <div className="rounded-[4px] border border-[#1C1A17]/[0.06] bg-white p-6 shadow-[0_20px_60px_rgba(28,26,23,0.08)] sm:rounded-[8px] sm:p-10">
//               <div className="flex items-start justify-between gap-3">
//                 {product.category && (
//                   <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF6A]/25 bg-[#A8823C]/[0.06] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#A8823C] sm:px-5 sm:py-2">
//                     {product.category}
//                   </span>
//                 )}

//                 <div className="flex shrink-0 items-center gap-1">
//                   <ProductLikeButton productId={productId} realtime />
//                   <WishlistButton product={product} size="middle" />

//                   <ShareProduct
//                     url={
//                       typeof window !== "undefined" ? window.location.href : ""
//                     }
//                     title={product.name}
//                   />
//                 </div>
//               </div>

//               <h1 className="mt-4 text-2xl font-bold leading-tight tracking-tight text-[#1C1A17] sm:text-4xl">
//                 {product.name}
//               </h1>

//               <div className="mt-5">
//                 <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8A8377] sm:tracking-[0.25em]">
//                   Starting From
//                 </p>
//                 <h2 className="mt-2 text-3xl font-bold text-[#1C1A17] sm:text-4xl">
//                   {formatCurrency(product.price)}
//                 </h2>
//               </div>
//               <CouponApplyBox product={product} onApplied={setAppliedCoupon} />

//               {product.description && (
//                 <div className="mt-6 border-t border-[#1C1A17]/[0.06] pt-6">
//                   <h3 className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#A8823C] sm:text-sm">
//                     About This Piece
//                   </h3>
//                   <p className="text-sm leading-7 text-[#4A453D] sm:text-base sm:leading-8">
//                     {product.description}
//                   </p>
//                 </div>
//               )}
//             </div>
//           </div>
//           {/* =========================================================
//     REVIEWS
// ========================================================= */}

//           <div className="mt-14 sm:mt-20">
//             <div className="mb-8 flex flex-col gap-4 border-t border-[#1C1A17]/[0.06] pt-10 sm:flex-row sm:items-end sm:justify-between">
//               <div>
//                 <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A8823C]">
//                   Customer Journal
//                 </span>

//                 <h2 className="mt-2 text-2xl font-bold text-[#1C1A17] sm:text-3xl">
//                   What Collectors Are Saying
//                 </h2>

//                 <p className="mt-2 text-sm leading-6 text-[#6B6459] sm:text-base">
//                   Share your experience with this product.
//                 </p>
//               </div>

//               <div className="flex items-center gap-2 text-right">
//                 <span className="text-2xl font-bold text-[#A8823C]">
//                   {stats?.count ?? reviews?.length ?? 0}
//                 </span>
//                 <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8A8377]">
//                   Reviews
//                 </span>
//               </div>
//             </div>

//             {/* Review Form + Reviews */}
//             <div className="grid gap-8 lg:grid-cols-[380px_1fr]">
//               {/* Review Form */}
//               <div className="h-fit rounded-3xl border border-[#1C1A17]/[0.06] bg-white p-5 shadow-[0_4px_20px_rgba(28,26,23,0.05)] sm:p-7">
//                 <ProductReviewForm
//                   key={`${productId}-${user?.id ?? "guest"}`}
//                   product={product}
//                   myReview={myReview}
//                   myReviewLoading={myReviewLoading}
//                   onSubmit={addReview}
//                   onUpdate={updateReview}
//                   submitting={submitting}
//                   editing={editingReview}
//                   onEditingChange={setEditingReview}
//                 />
//               </div>

//               {/* Review List */}
//               <div>
//                 <ProductReviewList
//                   product={product}
//                   reviews={reviews}
//                   stats={stats}
//                   loading={reviewsLoading}
//                   currentUserId={user?.id}
//                   onEditOwnReview={
//                     myReview ? () => setEditingReview(true) : undefined
//                   }
//                 />
//               </div>
//             </div>
//           </div>

//           {/* Related */}
//           {related.length > 0 && (
//             <div className="mt-14 border-t border-[#1C1A17]/[0.06] pt-10 sm:mt-20">
//               <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A8823C]">
//                 You May Also Like
//               </span>
//               <h2 className="mb-6 mt-2 text-xl font-bold text-[#1C1A17] sm:mb-8 sm:text-2xl">
//                 Curated pieces from the same collection
//               </h2>
//               <div className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-3">
//                 {related.slice(0, 4).map((p) => (
//                   <ProductCard key={p._id || p.id} product={p} />
//                 ))}
//               </div>
//             </div>
//           )}
//         </div>
//       </section>
//     </>
//   );
// }


import { useEffect, useMemo, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Button, Image } from "antd";
import { FiMaximize2 } from "react-icons/fi";
import {
  WhatsAppOutlined,
  PhoneOutlined,
  ArrowLeftOutlined,
  CheckCircleFilled,
  ToolOutlined,
} from "@ant-design/icons";

import Seo from "../../components/common/Seo";
import Loader from "../../components/common/Loader";
import ErrorState from "../../components/common/ErrorState";
import ShareProduct from "../../components/common/ShareProduct";
import { useProduct, useProducts } from "../../hooks/useProducts";
import { formatCurrency } from "../../utils/format";
import { SITE } from "../../config/constants";
import { ROUTES } from "../../config/routes";
import ProductCard from "../../components/cards/ProductCard";
import { extractList, getFileUrl, PLACEHOLDER_IMAGE } from "../../utils/fileUrl";
import ProductLikeButton from "../../components/product/ProductLikeButton";
import WishlistButton from "../../components/product/WishlistButton";
import ProductReviewForm from "../../components/product/ProductReviewForm";
import ProductReviewList from "../../components/product/ProductReviewList";
import useProductLike from "../../hooks/useProductLike";
import useProductReviews from "../../hooks/useProductReviews";
import CouponApplyBox from "../../components/coupon/CouponApplyBox";
import { slugify } from "../../utils/seo";
import { trackEvent } from "../../utils/analytics";
import useAuth from "../../hooks/useAuth";

// Standard size bands we can craft to order, from small home-worship
// pieces up to full temple installations. "Custom" opens a bespoke
// crafting conversation instead of a fixed size.
const SIZE_OPTIONS = [
  "1 - 3 inch",
  "3 - 6 inch",
  "6 - 9 inch",
  "9 - 12 inch",
  "1 - 2 ft",
  "2 - 3 ft",
  "3 - 5 ft",
  "5 - 8 ft",
  "8 - 12 ft",
  "12 - 18 ft",
  "18 - 24 ft",
];

export default function ProductDetails() {
  const { id } = useParams();
  const isNumericId = /^\d+$/.test(String(id || ""));
  // Only fetch a catalog lookup list when the URL param is a slug rather than a numeric ID.
  const { data: catalogData } = useProducts(
    { limit: 100 },
    { enabled: Boolean(id) && !isNumericId },
  );
  const catalog = extractList(catalogData, ["products"]);
  const matchedCatalogProduct = isNumericId
    ? null
    : catalog.find((item) =>
        [item.slug, item._id, item.id].some((value) => value && String(value) === id),
      ) || catalog.find((item) => item.name && slugify(item.name) === id);
  const productIdentifier = matchedCatalogProduct?._id || matchedCatalogProduct?.id || id;
  const { data: product, isLoading, isError, error, refetch } = useProduct(productIdentifier);
  const { data: relatedData } = useProducts(
    {
      category: product?.category,
      limit: 4,
    },
    { enabled: Boolean(product?.category) },
  );

  const gallery = useMemo(() => {
    const images = [];

    if (product?.image) {
      images.push(getFileUrl(product.image));
    }

    if (Array.isArray(product?.gallery)) {
      images.push(...product.gallery.map(getFileUrl));
    }

    return images;
  }, [product]);

  const [activeImage, setActiveImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState(null);
  const [isCustomSize, setIsCustomSize] = useState(false);
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [editingReview, setEditingReview] = useState(false);
  const { user } = useAuth();

  useEffect(() => {
    setActiveImage(0);
    setSelectedSize(null);
    setIsCustomSize(false);
    setAppliedCoupon(null);
    setEditingReview(false);
  }, [id]);

  // IMPORTANT: all hooks must run on every render.
  // Use the resolved numeric identifier when available.
  const productId = product?._id || product?.id || (isNumericId ? id : null);

  useProductLike(productId, { realtime: true });

  const {
    reviews,
    stats,
    myReview,
    myReviewLoading,
    loading: reviewsLoading,
    submitting,
    addReview,
    updateReview,
  } = useProductReviews(productId);

  // Keep these returns AFTER every hook to avoid:
  // "Rendered more hooks than during the previous render"
  if (isLoading) return <Loader fullScreen label="Loading product..." />;
  if (isError) return <ErrorState message={error?.message} onRetry={refetch} />;
  if (!product) return <ErrorState message="Product not found." />;

  //const wishlisted = isWishlisted(id);

  const sizeText = isCustomSize
    ? "a custom size (please advise on options up to 24 ft)"
    : selectedSize
      ? `size ${selectedSize}`
      : null;

  const whatsappMessage = sizeText
    ? `Namaste, I'm interested in "${product.name}" (${SITE.name}) in ${sizeText}. Please share more details.`
    : `Namaste, I'm interested in "${product.name}" (${SITE.name}). Please share more details.`;

  const whatsappHref = `${SITE.social.whatsapp}?text=${encodeURIComponent(whatsappMessage)}`;

  const customCraftMessage = `Namaste, I'd like to enquire about a custom-crafted "${product.name}"-style Shivling — a bespoke size or design. Could you please guide me on options?`;
  const customCraftHref = `${SITE.social.whatsapp}?text=${encodeURIComponent(customCraftMessage)}`;

  const related = extractList(relatedData, ["products"]).filter(
    (p) => String(p._id || p.id) !== String(productId),
  );

  const trustFeatures = [
    "100% Authentic Product",
    "Premium Handcrafted Finish",
    "Secure Packaging",
    "Trusted Customer Support",
  ];

  const productUrl = `${SITE.url}/products/${encodeURIComponent(product.slug || productId)}`;
  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description || undefined,
    image: gallery,
    sku: product.sku || product._id || product.id,
    brand: { "@type": "Brand", name: SITE.name },
    offers: typeof product.price === "number" ? {
      "@type": "Offer",
      url: productUrl,
      priceCurrency: "INR",
      price: product.price,
      availability: product.stock === 0 ? "https://schema.org/OutOfStock" : "https://schema.org/InStock",
    } : undefined,
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
      { "@type": "ListItem", position: 2, name: "Products", item: `${SITE.url}/products` },
      { "@type": "ListItem", position: 3, name: product.name, item: productUrl },
    ],
  };

  return (
    <>
      <Seo
        title={product.name}
        description={product.description || `${product.name} — ${SITE.name}`}
        path={`/products/${encodeURIComponent(product.slug || productId)}`}
        image={gallery[0]}
        type="product"
        schema={[productSchema, breadcrumbSchema]}
      />

      <section className="relative isolate min-h-screen overflow-hidden bg-gradient-to-b from-[#FBF7EF] via-[#FFFCF7] to-[#F5EDDF] px-3 py-6 sm:px-6 sm:py-10 lg:px-8 lg:py-14">
        {/* Background Glow */}
        <div className="pointer-events-none absolute left-0 top-0 h-56 w-56 rounded-full bg-[#D4AF6A]/[0.07] blur-[100px] sm:h-80 sm:w-80 sm:blur-[130px]" />
        <div className="pointer-events-none absolute bottom-0 right-0 h-56 w-56 rounded-full bg-[#C9A227]/[0.06] blur-[100px] sm:h-80 sm:w-80 sm:blur-[130px]" />

        <div className="relative mx-auto max-w-7xl">
          <Link
            to={ROUTES.products}
            className="mb-5 inline-flex items-center gap-2 rounded-xl border border-[#D4AF6A]/25 bg-white/70 px-4 py-2.5 text-xs font-semibold text-[#A8823C] transition hover:bg-[#F5EDDF] sm:mb-7 sm:text-sm sm:mt-4 mt-12"
          >
            <ArrowLeftOutlined aria-hidden="true" /> Collection
          </Link>

          <div className="grid min-w-0 items-start gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-8">
            {/* Gallery */}
            <div className="min-w-0 rounded-2xl border border-[#D4AF6A]/25 bg-white/90 p-3 shadow-[0_8px_30px_rgba(28,26,23,0.06)] sm:rounded-[24px] sm:p-6">
              <div className="relative overflow-hidden rounded-xl bg-[#F7F2E7] sm:rounded-2xl">
                <Image
                  src={gallery[activeImage] || PLACEHOLDER_IMAGE}
                  alt={`${product.name} — ${product.category || "Namdev sacred sculpture"} view ${activeImage + 1}`}
                  decoding="async"
                  fetchPriority="high"
                  fallback={PLACEHOLDER_IMAGE}
                  wrapperClassName="!block !w-full"
                  preview={{ mask: <span className="flex items-center gap-2"><FiMaximize2 /> View image</span> }}
                  className="!aspect-square !h-auto !w-full !object-contain"
                />
                <span className="pointer-events-none absolute bottom-3 right-3 rounded-lg bg-[#15130F]/75 px-3 py-1.5 text-xs text-[#F2E3C8]">{activeImage + 1} / {Math.max(1, gallery.length)}</span>
              </div>

              {gallery.length > 1 && (
                <div className="mt-3 flex gap-2 overflow-x-auto pb-2 sm:mt-4 sm:gap-3">
                  {gallery.map((img, i) => (
                    <button
                      key={img + i}
                      type="button"
                      onClick={() => setActiveImage(i)}
                      aria-label={`View image ${i + 1}`}
                      aria-current={activeImage === i}
                      className={`group w-16 shrink-0 overflow-hidden rounded-lg border-2 transition-all duration-300 sm:w-24 sm:rounded-xl ${
                        activeImage === i
                          ? "border-[#A8823C] shadow-sm"
                          : "border-[#1C1A17]/[0.08] hover:border-[#D4AF6A]/50"
                      }`}
                    >
                      <img
                        src={img}
                        alt={`${product.name} thumbnail ${i + 1}`}
                        loading="lazy"
                        decoding="async"
                        className="aspect-square w-full rounded-lg object-cover transition duration-500 group-hover:scale-105 sm:rounded-xl"
                      />
                    </button>
                  ))}
                </div>
              )}

              {product.video && (
                <div className="mt-5 overflow-hidden rounded-xl border border-[#D4AF6A]/20 sm:rounded-2xl">
                  <video
                    src={getFileUrl(product.video)}
                    controls
                    className="max-h-[500px] w-full bg-[#15130F] object-contain"
                  />
                </div>
              )}
            </div>

            {/* Info */}
            <div className="min-w-0 rounded-2xl border border-[#D4AF6A]/25 bg-white/90 p-3 shadow-[0_8px_30px_rgba(28,26,23,0.06)] sm:rounded-[24px] sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                {product.category && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF6A]/25 bg-[#A8823C]/[0.06] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#A8823C] sm:px-5 sm:py-2">
                    {product.category}
                  </span>
                )}

                <div className="flex shrink-0 items-center gap-1">
                  <ProductLikeButton productId={productId} realtime />
                  <WishlistButton product={product} size="middle" />

                  <ShareProduct
                    url={
                      typeof window !== "undefined" ? window.location.href : ""
                    }
                    title={product.name}
                  />
                </div>
              </div>

              <h1 className="mt-4 text-2xl font-bold leading-tight tracking-tight text-[#1C1A17] sm:text-4xl">
                {product.name}
              </h1>

              <div className="mt-5 rounded-xl border border-[#D4AF6A]/20 bg-gradient-to-br from-[#FBF7EF] to-[#F5EDDF] p-4 sm:p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8A8377] sm:tracking-[0.25em]">
                  Starting From
                </p>
                <h2 className="mt-2 text-3xl font-bold text-[#1C1A17] sm:text-4xl">
                  {formatCurrency(product.price)}
                </h2>
              </div>
              <CouponApplyBox product={product} onApplied={setAppliedCoupon} />

              {product.description && (
                <div className="mt-6 border-t border-[#1C1A17]/[0.06] pt-6">
                  <h3 className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#A8823C] sm:text-sm">
                    About This Piece
                  </h3>
                  <p className="text-sm leading-7 text-[#4A453D] sm:text-base sm:leading-8">
                    {product.description}
                  </p>
                </div>
              )}
              {/* Size selector */}
              <div className="mt-5 rounded-xl border border-[#D4AF6A]/25 bg-[#FBF7EF] p-4 sm:p-5">
                <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A8823C] sm:text-sm">
                  Available Sizes
                </h3>
                <p className="mt-2 text-xs text-[#6B6459] sm:text-sm">
                  Handcrafted to order from 1 inch home-worship pieces up to 24
                  ft temple installations.
                </p>

                <div className="mt-4 grid grid-cols-2 gap-2 min-[420px]:grid-cols-3">
                  {SIZE_OPTIONS.map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => {
                        setSelectedSize(size);
                        setIsCustomSize(false);
                      }}
                      aria-pressed={selectedSize === size && !isCustomSize}
                      className={`min-h-[42px] rounded-lg border px-2 py-2 text-xs font-medium transition sm:px-4 sm:py-2 sm:text-sm ${
                        selectedSize === size && !isCustomSize
                          ? "border-[#1C1A17] bg-[#1C1A17] text-[#F2E3C8]"
                          : "border-[#1C1A17]/15 bg-white text-[#4A453D] hover:border-[#A8823C]/50"
                      }`}
                    >
                      {size}
                    </button>
                  ))}

                  <button
                    type="button"
                    onClick={() => {
                      setIsCustomSize(true);
                      setSelectedSize(null);
                    }}
                    aria-pressed={isCustomSize}
                    className={`inline-flex items-center gap-1.5 min-h-[42px] rounded-lg border px-2 py-2 text-xs font-medium transition sm:px-4 sm:py-2 sm:text-sm ${
                      isCustomSize
                        ? "border-[#1C1A17] bg-[#1C1A17] text-[#F2E3C8]"
                        : "border-dashed border-[#D4AF6A]/50 bg-white text-[#A8823C] hover:border-[#A8823C]"
                    }`}
                  >
                    <ToolOutlined aria-hidden="true" />
                    Custom Size
                  </button>
                </div>

                {isCustomSize && (
                  <div className="mt-3 rounded-xl border border-dashed border-[#D4AF6A]/40 bg-white p-3 text-xs leading-6 text-[#6B6459] sm:text-sm">
                    <span className="mb-1 block text-[10px] font-semibold uppercase tracking-[0.14em] text-[#A8823C]">
                      Bespoke Crafting
                    </span>
                    We handcraft bespoke Shivlings to any dimension — from
                    miniature 1-inch pieces to 24 ft temple centerpieces.
                    Message our artisans below with your exact requirement and
                    we'll guide you through material, timeline, and pricing.
                  </div>
                )}
              </div>

              {Array.isArray(product.highlights) &&
                product.highlights.length > 0 && (
                  <div className="mt-6 grid gap-3 sm:mt-8 sm:grid-cols-2">
                    {product.highlights.map((item) => (
                      <div key={item} className="flex items-center gap-2.5">
                        <CheckCircleFilled
                          className="text-base text-[#A8823C]"
                          aria-hidden="true"
                        />
                        <span className="text-sm font-medium text-[#1C1A17] sm:text-base">
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

              <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Button
                  size="large"
                  type="primary"
                  icon={<WhatsAppOutlined />}
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent("whatsapp_enquiry", { product_name: product.name })}
                  className="!flex !h-11 !w-full !items-center !justify-center !gap-2 !rounded-2xl !border-none !bg-gradient-to-br !from-[#123524] !to-[#1A4A33] !px-6 !font-medium !text-[#F2E3C8] !shadow-none sm:!h-12 sm:!w-auto sm:!flex-1"
                >
                  {selectedSize || isCustomSize
                    ? "WhatsApp with Selection"
                    : "WhatsApp"}
                </Button>

                {SITE.phoneRaw && (
                  <Button
                    size="large"
                    icon={<PhoneOutlined />}
                    href={`tel:${SITE.phoneRaw}`}
                    onClick={() => trackEvent("phone_enquiry", { product_name: product.name })}
                    className="!flex !h-11 !w-full !items-center !justify-center !gap-2 !rounded-2xl !border !border-[#1C1A17]/15 !px-6 !font-medium !text-[#1C1A17] !shadow-none hover:!border-[#A8823C]/50 hover:!text-[#A8823C] sm:!h-12 sm:!w-auto sm:!flex-1"
                  >
                    Call Now
                  </Button>
                )}
              </div>

              {/* Custom crafting CTA */}
              <a
                href={customCraftHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-5 flex items-center gap-3 rounded-xl border border-[#D4AF6A]/25 bg-[#FBF7EF] p-4 transition hover:border-[#A8823C]/60 sm:p-5"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#D4AF6A]/25 bg-white text-lg text-[#A8823C] sm:h-12 sm:w-12 sm:text-xl">
                  <ToolOutlined aria-hidden="true" />
                </div>
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#A8823C]">
                    Bespoke Crafting
                  </span>
                  <h4 className="mt-0.5 text-sm font-bold text-[#1C1A17] sm:text-base">
                    Need something fully custom?
                  </h4>
                  <p className="mt-0.5 text-xs text-[#6B6459] sm:text-sm">
                    Talk to our artisans about a specially crafted Shivling —
                    any size, finish, or design.
                  </p>
                </div>
              </a>

              <div className="mt-5 grid gap-3 rounded-xl border border-[#D4AF6A]/15 bg-[#FBF7EF]/60 p-4 sm:grid-cols-2">
                {trustFeatures.map((item) => (
                  <div key={item} className="flex items-center gap-2.5">
                    <CheckCircleFilled
                      className="text-[#A8823C]"
                      aria-hidden="true"
                    />
                    <span className="text-sm text-[#4A453D] sm:text-base">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          {/* =========================================================
    REVIEWS
========================================================= */}

          <div className="mt-8 rounded-2xl border border-[#D4AF6A]/20 bg-white/70 p-3 sm:mt-12 sm:p-6 lg:p-8">
            <div className="mb-6 flex flex-col gap-4 border-b border-[#D4AF6A]/20 pb-5 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A8823C]">
                  Customer Journal
                </span>

                <h2 className="mt-2 text-2xl font-bold text-[#1C1A17] sm:text-3xl">
                  What Collectors Are Saying
                </h2>

                <p className="mt-2 text-sm leading-6 text-[#6B6459] sm:text-base">
                  Share your experience with this product.
                </p>
              </div>

              <div className="flex items-center gap-2 text-right">
                <span className="text-2xl font-bold text-[#A8823C]">
                  {stats?.count ?? reviews?.length ?? 0}
                </span>
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8A8377]">
                  Reviews
                </span>
              </div>
            </div>

            {/* Review Form + Reviews */}
            <div className="grid min-w-0 gap-5 lg:grid-cols-[minmax(0,360px)_minmax(0,1fr)]">
              {/* Review Form */}
              <div className="h-fit min-w-0 rounded-2xl border border-[#D4AF6A]/20 bg-white p-4 sm:p-6">
                <ProductReviewForm
                  key={`${productId}-${user?.id ?? "guest"}`}
                  product={product}
                  myReview={myReview}
                  myReviewLoading={myReviewLoading}
                  onSubmit={addReview}
                  onUpdate={updateReview}
                  submitting={submitting}
                  editing={editingReview}
                  onEditingChange={setEditingReview}
                />
              </div>

              {/* Review List */}
              <div>
                <ProductReviewList
                  product={product}
                  reviews={reviews}
                  stats={stats}
                  loading={reviewsLoading}
                  currentUserId={user?.id}
                  onEditOwnReview={
                    myReview ? () => setEditingReview(true) : undefined
                  }
                />
              </div>
            </div>
          </div>

          {/* Related */}
          {related.length > 0 && (
            <div className="mt-8 border-t border-[#D4AF6A]/25 pt-7 sm:mt-12">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A8823C]">
                You May Also Like
              </span>
              <h2 className="mb-6 mt-2 text-xl font-bold text-[#1C1A17] sm:mb-8 sm:text-2xl">
                Curated pieces from the same collection
              </h2>
              <div className="grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {related.slice(0, 4).map((p) => (
                  <div key={p._id || p.id} className="h-full min-w-0 rounded-2xl border border-[#D4AF6A]/25 bg-white p-1.5 shadow-sm"><ProductCard product={p} /></div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
