// import { Link } from "react-router-dom";
// import { motion } from "framer-motion";
// import { WhatsAppOutlined, ArrowRightOutlined } from "@ant-design/icons";
// import { Tooltip } from "antd";

// import { ROUTES } from "../../config/routes";
// import { SITE } from "../../config/constants";
// import { formatCurrency } from "../../utils/format";
// import { getFileUrl, PLACEHOLDER_IMAGE } from "../../utils/fileUrl";

// import ShareProduct from "../common/ShareProduct";
// import ProductLikeButton from "../product/ProductLikeButton";
// import WishlistButton from "../product/WishlistButton";
// import { productPath } from "../../utils/seo";

// export default function ProductCard({ product }) {
//   const id = product?._id || product?.id;

//   const image = getFileUrl(product?.image);

//   const inStock = product?.stock !== 0;

//   const detailsUrl = productPath(product);

//   const absoluteUrl =
//     typeof window !== "undefined"
//       ? `${window.location.origin}${detailsUrl}`
//       : detailsUrl;

//   const whatsappHref = `${SITE.social.whatsapp}?text=${encodeURIComponent(
//     `Namaste, I'm interested in "${product?.name}" (${SITE.name}).`,
//   )}`;

//   return (
//     <motion.div
//       whileHover={{ y: -6 }}
//       transition={{ duration: 0.3, ease: "easeOut" }}
//       className="group h-full min-w-0 w-full"
//     >
//       <div className="flex h-full flex-col overflow-hidden rounded-md border border-[#1C1A17]/[0.06] bg-white shadow-[0_4px_20px_rgba(28,26,23,0.05)] transition-all duration-300 hover:shadow-[0_20px_48px_rgba(28,26,23,0.12)]">
//         {/* =====================================================
//             IMAGE
//         ====================================================== */}
//         <div className="relative w-full overflow-hidden bg-[#F7F2E7]">
//           <Link to={detailsUrl} className="block">
//             <img
//               src={image}
//               alt={product?.name || "Narmadeshwar Shivling"}
//               onError={(e) => {
//                 if (e.currentTarget.src !== PLACEHOLDER_IMAGE) {
//                   e.currentTarget.src = PLACEHOLDER_IMAGE;
//                 }
//               }}
//               loading="lazy"
//               decoding="async"
//               className="aspect-square w-full object-cover object-center transition duration-700 group-hover:scale-[1.045]"
//             />
//           </Link>

//           {/* =================================================
//               CATEGORY
//           ================================================== */}
//           {product?.category && (
//             <div className="absolute left-3 top-3 rounded-full border border-white/15 bg-[#1C1A17]/45 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#F2E3C8] backdrop-blur-md sm:left-4 sm:top-4 sm:px-3.5 sm:text-[11px]">
//               {product.category}
//             </div>
//           )}

//           {/* =================================================
//               STOCK
//           ================================================== */}
//           {!inStock && (
//             <div className="absolute right-3 top-3 flex items-center gap-1.5 rounded-full border border-white/15 bg-[#1C1A17]/70 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-[#E8B4B4] backdrop-blur-md sm:right-4 sm:top-4 sm:px-3.5 sm:text-[11px]">
//               <span
//                 className="h-1.5 w-1.5 rounded-full bg-[#E8B4B4]"
//                 aria-hidden="true"
//               />
//               Out of Stock
//             </div>
//           )}

//           {/* =================================================
//               WISHLIST + SHARE — floating action rail
//           ================================================== */}
//           <div
//             className="
//               absolute
//               bottom-3
//               left-3
//               z-10
//               flex
//               rounded-xl
//               border
//               border-white/40
//               bg-white/70
//               opacity-100
//               shadow-sm
//               backdrop-blur-md
//               transition
//               sm:opacity-0
//               sm:group-hover:opacity-100
//             "
//           >
//             <WishlistButton product={product} />
//           </div>
//           <div
//             className="
//               absolute
//               bottom-3
//               right-3
//               z-10
//               flex
//               rounded-xl
//               border
//               border-white/40
//               bg-white/70
//               opacity-100
//               shadow-sm
//               backdrop-blur-md
//               transition
//               sm:opacity-0
//               sm:group-hover:opacity-100
//             "
//           >
//             <ShareProduct url={absoluteUrl} title={product?.name} />
//           </div>
//         </div>

//         {/* =====================================================
//             CONTENT
//         ====================================================== */}
//         <div className="flex min-w-0 flex-1 flex-col justify-between p-3 sm:p-6">
//           <div>
//             {/* =================================================
//                 CATEGORY
//             ================================================== */}

//             {product?.category && (
//               <div className="mb-2 inline-flex items-center gap-1.5 sm:mb-0">
//                 <span className="h-1.5 w-1.5 rounded-full bg-[#A8823C]" />

//                 <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#A8823C] sm:text-[11px]">
//                   {product.category}
//                 </span>
//               </div>
//             )}
//             {/* =================================================
//                 LIKE
//             ================================================== */}
//             <div className="my-2 flex justify-between gap-4">
//               <ProductLikeButton productId={id} realtime={false} />
//             </div>

//             {/* =================================================
//                 PRODUCT NAME
//             ================================================== */}
//             <Link
//               to={detailsUrl}
//               className="block min-h-[24px] sm:min-h-[32px] md:min-h-[42px] lg:min-h-[42px] "
//             >
//               <Tooltip
//                 title={product?.name}
//                 placement="top"
//                 mouseEnterDelay={0.3}
//               >
//                 <h3 className="line-clamp-2  min-w-0 break-words text-sm font-bold leading-5 tracking-tight transition-colors duration-300 text-[#A8823C] sm:min-h-[40px] sm:text-lg sm:leading-6">
//                   {product?.name}
//                 </h3>
//               </Tooltip>
//             </Link>

//             {/* =================================================
//                 DESCRIPTION
//             ================================================== */}
//             {product?.description && (
//               <Tooltip
//                 title={product.description}
//                 placement="top"
//                 mouseEnterDelay={0.3}
//               >
//                 <p className="mt-2 line-clamp-2 min-w-0 break-words text-xs leading-5 text-[#6B6459] sm:mt-0   sm:text-sm sm:leading-7">
//                   {product.description}
//                 </p>
//               </Tooltip>
//             )}

//             {/* =================================================
//                 PRICE
//             ================================================== */}
//             <div className="mt-4 flex items-center justify-between gap-3 sm:mt-5">
//               <div>
//                 <p className="text-[10px] uppercase tracking-[0.2em] text-[#8A8377] sm:text-[11px] sm:tracking-[0.25em]">
//                   Starting From
//                 </p>

//                 <h4 className="mt-1 text-2xl font-semibold text-[#1C1A17] sm:text-3xl">
//                   {formatCurrency(product?.price)}
//                 </h4>
//               </div>

//               {inStock && (
//                 <span className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-emerald-700 sm:text-[11px]">
//                   <span
//                     className="h-1.5 w-1.5 rounded-full bg-emerald-600"
//                     aria-hidden="true"
//                   />
//                   In Stock
//                 </span>
//               )}
//             </div>
//           </div>

//           {/* =====================================================
//               BUTTONS
//           ====================================================== */}
//           <div className="mt-5 flex gap-2.5 sm:mt-6 sm:gap-3">
//             {/* WhatsApp */}
//             <a
//               href={whatsappHref}
//               target="_blank"
//               rel="noopener noreferrer"
//               aria-label={`Enquire about ${product?.name} on WhatsApp`}
//               className="
//                 group/wa
//                 flex
//                 h-11
//                 w-11
//                 shrink-0
//                 items-center
//                 justify-center
//                 rounded-xl
//                 border
//                 border-[#1C1A17]/10
//                 bg-[#1C1A17]/[0.04]
//                 text-[#1C1A17]
//                 transition-all
//                 duration-300
//                 hover:-translate-y-1
//                 hover:border-transparent
//                 hover:bg-gradient-to-br
//                 hover:from-[#123524]
//                 hover:to-[#1A4A33]
//                 hover:text-[#F2E3C8]
//                 hover:shadow-lg
//                 sm:h-12
//                 sm:w-12
//               "
//             >
//               <WhatsAppOutlined
//                 className="text-lg transition group-hover/wa:scale-110 sm:text-xl"
//                 aria-hidden="true"
//               />
//             </a>

//             {/* Details */}
//             <Link
//               to={detailsUrl}
//               className="
//                 group/cta
//                 flex
//                 flex-1
//                 items-center
//                 justify-center
//                 gap-2
//                 rounded-xl
//                 border
//                 border-transparent
//                 bg-[#1C1A17]
//                 py-2.5
//                 text-sm
//                 font-medium
//                 text-[#F2E3C8]
//                 transition-all
//                 duration-300
//                 hover:-translate-y-0.5
//                 hover:bg-[#2A2620]
//                 sm:py-3
//                 sm:text-base
//               "
//             >
//               View Details
//               <ArrowRightOutlined
//                 className="text-[#D4AF6A] transition group-hover/cta:translate-x-1"
//                 aria-hidden="true"
//               />
//             </Link>
//           </div>
//         </div>
//       </div>
//     </motion.div>
//   );
// }


import { Link } from "react-router-dom";
import { WhatsAppOutlined } from "@ant-design/icons";
import { Tooltip } from "antd";
import { FiArrowUpRight } from "react-icons/fi";

import { SITE } from "../../config/constants";
import { formatCurrency } from "../../utils/format";
import { getFileUrl, PLACEHOLDER_IMAGE } from "../../utils/fileUrl";
import { productPath } from "../../utils/seo";

import ShareProduct from "../common/ShareProduct";
import ProductLikeButton from "../product/ProductLikeButton";
import WishlistButton from "../product/WishlistButton";

/* ================= PRODUCT CARD ================= */

export default function ProductCard({ product }) {
  const id = product?._id || product?.id;

  const image = getFileUrl(product?.image);

  const inStock = product?.stock !== 0;

  const detailsUrl = productPath(product);

  const absoluteUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}${detailsUrl}`
      : detailsUrl;

  const whatsappHref = `${SITE.social.whatsapp}?text=${encodeURIComponent(
    `Namaste, I'm interested in "${product?.name}" (${SITE.name}).`
  )}`;

  return (
    <article className="group/product flex h-full w-full min-w-0 flex-col overflow-hidden rounded-xl bg-white sm:rounded-2xl">

      {/* ================= PRODUCT IMAGE ================= */}

      <div className="relative isolate w-full overflow-hidden rounded-lg bg-[#F5EDDF] sm:rounded-xl">

        {/* Product Image */}
        <Link
          to={detailsUrl}
          aria-label={`View ${product?.name}`}
          className="block overflow-hidden"
        >
          <img
            src={image}
            alt={product?.name || "Narmadeshwar Shivling"}
            onError={(e) => {
              const img = e.currentTarget;

              if (img.dataset.fallbackApplied) return;

              img.dataset.fallbackApplied = "true";
              img.src = PLACEHOLDER_IMAGE;
            }}
            loading="lazy"
            decoding="async"
            className="aspect-square w-full object-cover object-center transition-transform duration-700 ease-out motion-safe:group-hover/product:scale-[1.07]"
          />
        </Link>

        {/* Image Gradient */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-black/10"
        />

        {/* Decorative Inner Frame */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-1.5 rounded-lg border border-white/20 sm:inset-2.5"
        />

        {/* ================= CATEGORY BADGE ================= */}

        {product?.category && (
          <div className="pointer-events-none absolute left-2 top-2 max-w-[calc(100%-16px)] sm:left-3 sm:top-3">
            <span className="inline-flex max-w-full items-center gap-1.5 rounded-md border border-white/20 bg-[#15130F]/75 px-2 py-1.5 text-[9px] font-medium leading-4 tracking-wide text-[#F2E3C8] shadow-sm backdrop-blur-md sm:rounded-lg sm:px-3 sm:py-2 sm:text-[11px]">

              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 shrink-0 rotate-45 bg-[#D4AF6A]"
              />

              <span className="truncate">
                {product.category}
              </span>
            </span>
          </div>
        )}

        {/* ================= OUT OF STOCK ================= */}

        {!inStock && (
          <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-lg border border-white/20 bg-[#15130F]/85 px-3 py-2 text-[10px] font-semibold text-[#FECACA] shadow-lg backdrop-blur-md sm:px-4 sm:text-xs">
            Out of Stock
          </div>
        )}

        {/* ================= WISHLIST ================= */}

        <div className="absolute bottom-2 left-2 z-10 flex items-center justify-center rounded-lg border border-white/50 bg-white/90 shadow-[0_4px_15px_rgba(0,0,0,0.12)] backdrop-blur-md transition-colors duration-300 hover:bg-white sm:bottom-3 sm:left-3 sm:rounded-xl">
          <WishlistButton product={product} />
        </div>

        {/* ================= SHARE ================= */}

        <div className="absolute bottom-2 right-2 z-10 flex items-center justify-center rounded-lg border border-white/50 bg-white/90 shadow-[0_4px_15px_rgba(0,0,0,0.12)] backdrop-blur-md transition-colors duration-300 hover:bg-white sm:bottom-3 sm:right-3 sm:rounded-xl">
          <ShareProduct
            url={absoluteUrl}
            title={product?.name}
          />
        </div>
      </div>

      {/* ================= PRODUCT CONTENT ================= */}

      <div className="flex min-w-0 flex-1 flex-col p-2.5 sm:p-4 lg:p-5">

        {/* ================= CATEGORY + LIKES ================= */}

        <div className="mb-2 flex min-h-[28px] flex-wrap items-center justify-between gap-x-2 gap-y-1 sm:mb-3">

          {product?.category && (
            <div className="flex min-w-0 flex-1 items-center gap-1.5">

              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#C29C54]"
              />

              <span className="truncate text-[9px] font-semibold uppercase tracking-wide text-[#A8823C] sm:text-[11px] sm:tracking-wider">
                {product.category}
              </span>
            </div>
          )}

          <div className="ml-auto shrink-0">
            <ProductLikeButton
              productId={id}
              realtime={false}
            />
          </div>
        </div>

        {/* ================= PRODUCT NAME ================= */}

        <Link
          to={detailsUrl}
          className="block min-w-0 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF6A]"
        >
          <Tooltip
            title={product?.name}
            placement="top"
            mouseEnterDelay={0.3}
          >
            <h3 className="line-clamp-2 min-h-[40px] break-words text-[14px] font-semibold leading-5 tracking-tight text-[#1C1A17] transition-colors duration-300 hover:text-[#A8823C] sm:min-h-[48px] sm:text-lg sm:leading-6 lg:text-xl">
              {product?.name}
            </h3>
          </Tooltip>
        </Link>

        {/* ================= DESCRIPTION ================= */}

        <div className="mt-1.5 min-h-[36px] sm:mt-2 sm:min-h-[44px]">
          {product?.description && (
            <Tooltip
              title={product.description}
              placement="top"
              mouseEnterDelay={0.3}
            >
              <p className="line-clamp-2 break-words text-[11px] leading-[18px] text-[#8A8377] sm:text-[13px] sm:leading-[22px]">
                {product.description}
              </p>
            </Tooltip>
          )}
        </div>

        {/* Push price and actions to bottom */}
        <div className="mt-auto pt-3 sm:pt-4">

          {/* ================= DECORATIVE DIVIDER ================= */}

          <div
            aria-hidden="true"
            className="mb-3 flex items-center gap-1.5 sm:mb-4"
          >
            <span className="h-px flex-1 bg-gradient-to-r from-[#D4AF6A]/35 to-[#D4AF6A]/10" />

            <span className="h-1 w-1 rotate-45 bg-[#D4AF6A]/60" />

            <span className="h-px flex-1 bg-gradient-to-l from-[#D4AF6A]/35 to-[#D4AF6A]/10" />
          </div>

          {/* ================= PRICE SECTION ================= */}

          <div className="rounded-lg border border-[#D4AF6A]/15 bg-gradient-to-br from-[#FBF7EF] to-[#F5EDDF]/60 p-2.5 sm:rounded-xl sm:p-3.5">

            {/* Price Label + Stock */}
            <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1">

              <p className="text-[9px] font-medium uppercase tracking-wider text-[#8A8377] sm:text-[10px]">
                Starting From
              </p>

              <span
                className={`inline-flex shrink-0 items-center gap-1 rounded-full px-1.5 py-1 text-[9px] font-medium sm:px-2 sm:text-[10px] ${
                  inStock
                    ? "bg-emerald-100/70 text-emerald-700"
                    : "bg-red-100/70 text-red-600"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                    inStock
                      ? "bg-emerald-500"
                      : "bg-red-500"
                  }`}
                />

                {inStock ? "In Stock" : "Out of Stock"}
              </span>
            </div>

            {/* Price Value */}
            <div className="mt-1.5 sm:mt-2">
              <p className="break-words text-xl font-bold leading-tight tracking-tight text-[#1C1A17] sm:text-2xl lg:text-[28px]">
                {formatCurrency(product?.price)}
              </p>
            </div>
          </div>

          {/* ================= ACTION BUTTONS ================= */}

          <div className="mt-3 flex min-w-0 items-stretch gap-1.5 sm:mt-4 sm:gap-2.5">

            {/* WhatsApp Enquiry */}
            <Tooltip title="Enquire on WhatsApp">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Enquire about ${product?.name} on WhatsApp`}
                className="group/wa flex min-h-[40px] w-10 shrink-0 items-center justify-center rounded-lg border border-emerald-600/20 bg-emerald-50 !text-emerald-700 transition-all duration-300 hover:border-emerald-600 hover:bg-emerald-600 hover:!text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 sm:min-h-[48px] sm:w-12 sm:rounded-xl"
              >
                <WhatsAppOutlined
                  aria-hidden="true"
                  className="text-lg transition-transform duration-300 motion-safe:group-hover/wa:scale-110 sm:text-xl"
                />
              </a>
            </Tooltip>

            {/* View Details */}
            <Link
              to={detailsUrl}
              className="group/cta relative isolate flex min-h-[40px] min-w-0 flex-1 items-center justify-center gap-1 overflow-hidden rounded-lg border border-[#1C1A17] bg-gradient-to-r from-[#1C1A17] to-[#30291F] px-1.5 py-2 text-[11px] font-semibold !text-[#F2E3C8] transition-all duration-300 hover:border-[#A8823C] hover:shadow-[0_5px_18px_rgba(168,130,60,0.20)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF6A] sm:min-h-[48px] sm:gap-2 sm:rounded-xl sm:px-3 sm:text-sm"
            >

              {/* Button Hover Background */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-[#A8823C] to-[#C29C54] opacity-0 transition-opacity duration-300 group-hover/cta:opacity-100"
              />

              <span className="text-center leading-tight">
                View Details
              </span>

              <span className="flex shrink-0 items-center justify-center text-[#D4AF6A] transition-all duration-300 group-hover/cta:-translate-y-0.5 group-hover/cta:translate-x-0.5 group-hover/cta:text-white sm:h-7 sm:w-7 sm:rounded-lg sm:border sm:border-white/10 sm:bg-white/10">
                <FiArrowUpRight
                  size={15}
                  aria-hidden="true"
                />
              </span>
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
