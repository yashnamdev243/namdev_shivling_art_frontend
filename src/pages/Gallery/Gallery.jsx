// import { useMemo, useState } from "react";
// import { Image, Pagination } from "antd";
// import { motion } from "framer-motion";
// import { EyeOutlined } from "@ant-design/icons";

// import Seo from "../../components/common/Seo";
// import Loader from "../../components/common/Loader";
// import ErrorState from "../../components/common/ErrorState";
// import EmptyState from "../../components/common/EmptyState";
// import { useProducts } from "../../hooks/useProducts";
// import { extractList, getFileUrl, PLACEHOLDER_IMAGE } from "../../utils/fileUrl";
// import { GALLERY_PAGE_CONTENT, SEO_CONTENT } from "../../config/content";

// import { useContent } from "../../context/LanguageContext";
// const PAGE_SIZE = 12;

// export default function Gallery() {
//   const { data, isLoading, isError, error, refetch } = useProducts({
//     limit: 24,
//   });
//   const [page, setPage] = useState(1);

//   const products = extractList(data, ["products"]);
//   const t = useContent(GALLERY_PAGE_CONTENT);
//   const seo = useContent(SEO_CONTENT.gallery);
//   const images = useMemo(() => {
//     return products.flatMap((product) => {
//       const list = [];

//       if (product.image) {
//         list.push(getFileUrl(product.image));
//       }

//       if (product.gallery) {
//         try {
//           const gallery = Array.isArray(product.gallery)
//             ? product.gallery
//             : JSON.parse(product.gallery);

//           gallery.forEach((img) => {
//             if (img) list.push(getFileUrl(img));
//           });
//         } catch {
//           // Skip malformed gallery JSON safely.
//         }
//       }

//       return list;
//     });
//   }, [products]);

//   const totalPages = Math.max(1, Math.ceil(images.length / PAGE_SIZE));
//   const pageImages = images.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

//   const seoNode = (
//     <Seo
//       title={seo.title}
//       description={seo.description}
//       keywords={seo.keywords}
//     />
//   );

//   if (isLoading) {
//     return (
//       <>
//         {seoNode}
//         <div className="flex min-h-[80vh] items-center justify-center px-4">
//           <Loader label="Loading gallery..." />
//         </div>
//       </>
//     );
//   }

//   if (isError) {
//     return (
//       <>
//         {seoNode}
//         <div className="px-4">
//           <ErrorState message={error?.message} onRetry={refetch} />
//         </div>
//       </>
//     );
//   }

//   return (
//     <>
//       {seoNode}

//       <section className="relative overflow-hidden bg-gradient-to-b from-[#FBF7EF] via-white to-white py-12 sm:py-16 md:py-24 lg:py-28 px-4 sm:px-6 lg:px-8 mt-8 sm:mt-0">
//         {/* Background Glow */}
//         <div className="pointer-events-none absolute left-0 top-0 h-56 w-56 rounded-full bg-[#D4AF6A]/[0.07] blur-[100px] sm:h-80 sm:w-80 sm:blur-[130px]" />
//         <div className="pointer-events-none absolute bottom-0 right-0 h-56 w-56 rounded-full bg-[#C9A227]/[0.06] blur-[100px] sm:h-80 sm:w-80 sm:blur-[130px]" />

//         <div className="container mx-auto max-w-7xl px-0 sm:px-5">
//           <div className="mb-12 text-center sm:mb-14">
//             <span className="inline-flex items-center gap-2 rounded-full border border-[#D4AF6A]/25 bg-[#A8823C]/[0.05] px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#A8823C] sm:px-5 sm:text-sm">
//               {t.badge}
//             </span>

//             <h1 className="mt-5 text-3xl font-bold text-[#1C1A17] sm:mt-6 sm:text-4xl md:text-6xl">
//               {t.title}
//             </h1>

//             <span className="mx-auto mt-6 block h-px w-16 bg-[#D4AF6A]/40" aria-hidden="true" />
//           </div>

//           {images.length === 0 ? (
//             <div className="flex min-h-[50vh] items-center justify-center">
//               <EmptyState
//                 title={t.emptyTitle}
//                 description={t.emptyDescription}
//               />
//             </div>
//           ) : (
//             <>
//               <Image.PreviewGroup>
//                 <motion.div
//                   key={page}
//                   initial="hidden"
//                   animate="show"
//                   variants={{
//                     hidden: {},
//                     show: { transition: { staggerChildren: 0.05 } },
//                   }}
//                   className="grid grid-cols-2 gap-2 sm:grid-cols-2 sm:gap-2 lg:grid-cols-3 xl:grid-cols-4"
//                 >
//                   {pageImages.map((src, index) => {
//                     const globalIndex = (page - 1) * PAGE_SIZE + index;

//                     return (
//                       <motion.div
//                         key={src + globalIndex}
//                         variants={{
//                           hidden: { opacity: 0, y: 24 },
//                           show: { opacity: 1, y: 0 },
//                         }}
//                         transition={{ duration: 0.35 }}
//                         whileHover={{ y: -6 }}
//                         className="group overflow-hidden rounded-[4px] border border-[#1C1A17]/[0.06] bg-white p-1.5 shadow-[0_4px_20px_rgba(28,26,23,0.05)] transition-shadow duration-300 hover:shadow-[0_20px_50px_rgba(28,26,23,0.12)] sm:rounded-[8px] sm:p-2"
//                       >
//                         <div className="relative h-40 overflow-hidden rounded-sm bg-[#F7F2E7] sm:h-64 sm:rounded-md lg:h-80">
//                           <Image
//                             src={src}
//                             alt={`${t.imageAlt} ${globalIndex + 1}`}
//                             loading="lazy"
//                             wrapperClassName="!block !h-full !w-full"
//                             className="!h-full !w-full !object-cover transition duration-700 group-hover:scale-[1.05]"
//                             fallback={PLACEHOLDER_IMAGE}
//                             preview={{
//                               mask: (
//                                 <span className="flex items-center gap-2 text-xs font-medium text-[#F2E3C8] sm:text-sm">
//                                   <EyeOutlined aria-hidden="true" /> {t.view}
//                                 </span>
//                               ),
//                             }}
//                           />

//                           <div className="pointer-events-none absolute left-2 top-2 flex h-7 w-7 items-center justify-center rounded-full border border-white/20 bg-[#1C1A17]/50 text-[10px] font-semibold text-[#F2E3C8] backdrop-blur-md sm:left-4 sm:top-4 sm:h-9 sm:w-9 sm:text-xs">
//                             {String(globalIndex + 1).padStart(2, "0")}
//                           </div>
//                         </div>
//                       </motion.div>
//                     );
//                   })}
//                 </motion.div>
//               </Image.PreviewGroup>

//               {totalPages > 1 && (
//                 <div className="mt-10 flex justify-center sm:mt-14 [&_.ant-pagination-item-active]:!border-[#1C1A17] [&_.ant-pagination-item-active]:!bg-[#1C1A17] [&_.ant-pagination-item-active_a]:!text-[#F2E3C8] [&_.ant-pagination-item:hover]:!border-[#A8823C]/50">
//                   <Pagination
//                     current={page}
//                     pageSize={PAGE_SIZE}
//                     total={images.length}
//                     onChange={(p) => {
//                       setPage(p);
//                       window.scrollTo({ top: 0, behavior: "smooth" });
//                     }}
//                     showSizeChanger={false}
//                   />
//                 </div>
//               )}
//             </>
//           )}
//         </div>
//       </section>
//     </>
//   );
// }

import { useMemo, useState } from "react";
import { Image, Pagination } from "antd";
import { motion } from "framer-motion";
import { FiMaximize2, FiImage } from "react-icons/fi";
import { FaOm } from "react-icons/fa";

import Seo from "../../components/common/Seo";
import Loader from "../../components/common/Loader";
import ErrorState from "../../components/common/ErrorState";
import EmptyState from "../../components/common/EmptyState";

import { useProducts } from "../../hooks/useProducts";

import {
  extractList,
  getFileUrl,
  PLACEHOLDER_IMAGE,
} from "../../utils/fileUrl";

import {
  GALLERY_PAGE_CONTENT,
  SEO_CONTENT,
} from "../../config/content";

import {
  useContent,
  useLanguage,
} from "../../context/LanguageContext";

const PAGE_SIZE = 12;

/* ================= ANIMATIONS ================= */

const galleryVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.07,
    },
  },
};

const imageVariants = {
  hidden: {
    opacity: 0,
    y: 20,
    scale: 0.98,
  },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.45,
      ease: "easeOut",
    },
  },
};

/* ================= GALLERY CARD ================= */

function GalleryCard({
  src,
  index,
  globalIndex,
  t,
  featured,
}) {
  return (
    <motion.div
      variants={imageVariants}
      className={`group relative isolate min-w-0 overflow-hidden rounded-xl border border-[#D4AF6A]/20 bg-[#EDE5D7] shadow-[0_4px_20px_rgba(28,26,23,0.06)] transition-shadow duration-500 hover:shadow-[0_15px_35px_rgba(28,26,23,0.14)] sm:rounded-2xl ${
        featured ? "col-span-2 row-span-2" : ""
      }`}
    >
      {/* Image */}
      <Image
        src={src}
        alt={`${t.imageAlt} ${globalIndex + 1}`}
        loading="lazy"
        decoding="async"
        fallback={PLACEHOLDER_IMAGE}
        wrapperClassName="!block !h-full !w-full"
        className="!h-full !w-full !object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
        preview={{
          mask: (
            <div className="flex flex-col items-center justify-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/30 bg-white/10 text-xl text-white backdrop-blur-md sm:h-14 sm:w-14 sm:text-2xl">
                <FiMaximize2 />
              </span>

              <span className="text-xs font-medium text-[#F2E3C8] sm:text-sm">
                {t.view}
              </span>
            </div>
          ),
        }}
      />

      {/* Image Gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/15"
      />

      {/* Inner Frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-2 rounded-lg border border-white/20 opacity-0 transition-opacity duration-500 group-hover:opacity-100 sm:inset-3 sm:rounded-xl"
      />

      {/* Image Number */}
      <div className="pointer-events-none absolute left-2.5 top-2.5 flex min-w-[30px] items-center justify-center rounded-lg border border-white/20 bg-[#15130F]/60 px-2 py-1.5 text-[10px] font-semibold tracking-wider text-[#F2E3C8] backdrop-blur-md sm:left-4 sm:top-4 sm:min-w-[38px] sm:px-3 sm:py-2 sm:text-xs">
        {String(globalIndex + 1).padStart(2, "0")}
      </div>

      {/* Featured Image Decoration */}
      {featured && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border border-[#D4AF6A]/50 bg-[#15130F]/60 text-base text-[#D4AF6A] backdrop-blur-md sm:right-5 sm:top-5 sm:h-12 sm:w-12 sm:text-xl"
        >
          <FaOm />
        </div>
      )}

      {/* Bottom Image Details */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-3 sm:p-4">
        <div className="min-w-0">
          <div className="mb-1.5 h-px w-5 bg-[#D4AF6A] transition-all duration-500 group-hover:w-10 sm:w-7" />

          <p
            className={`truncate font-medium text-[#F8F4EA] ${
              featured
                ? "text-sm sm:text-lg"
                : "text-[10px] sm:text-xs"
            }`}
          >
            {t.imageAlt} {globalIndex + 1}
          </p>
        </div>

        {/* Preview Indicator */}
        <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-white/20 bg-white/10 text-xs text-white backdrop-blur-md transition-all duration-300 group-hover:border-[#D4AF6A] group-hover:bg-[#D4AF6A] group-hover:text-[#15130F] sm:h-9 sm:w-9 sm:text-base">
          <FiMaximize2 />
        </div>
      </div>
    </motion.div>
  );
}

/* ================= GALLERY PAGE ================= */

export default function Gallery() {
  const { data, isLoading, isError, error, refetch } =
    useProducts({
      limit: 24,
    });

  const [page, setPage] = useState(1);

  const { language } = useLanguage();

  const t = useContent(GALLERY_PAGE_CONTENT);
  const seo = useContent(SEO_CONTENT.gallery);

  const products = useMemo(
    () => extractList(data, ["products"]),
    [data]
  );

  /* ================= EXISTING IMAGE LOGIC ================= */

  const images = useMemo(() => {
    return products.flatMap((product) => {
      const list = [];

      if (product.image) {
        list.push(getFileUrl(product.image));
      }

      if (product.gallery) {
        try {
          const gallery = Array.isArray(product.gallery)
            ? product.gallery
            : JSON.parse(product.gallery);

          if (Array.isArray(gallery)) {
            gallery.forEach((img) => {
              if (img) {
                list.push(getFileUrl(img));
              }
            });
          }
        } catch {
          // Skip malformed gallery JSON safely.
        }
      }

      return list;
    });
  }, [products]);

  /* ================= PAGINATION ================= */

  const totalPages = Math.max(
    1,
    Math.ceil(images.length / PAGE_SIZE)
  );

  const currentPage = Math.min(page, totalPages);

  const pageImages = images.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  const firstImage =
    images.length > 0
      ? (currentPage - 1) * PAGE_SIZE + 1
      : 0;

  const lastImage = Math.min(
    currentPage * PAGE_SIZE,
    images.length
  );

  const handlePageChange = (nextPage) => {
    setPage(nextPage);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  /* ================= BILINGUAL UI LABELS ================= */

  const labels = {
    photographs:
      language === "hi" ? "तस्वीरें" : "Photographs",

    collection:
      language === "hi" ? "हमारा संग्रह" : "Our Collection",

    preview:
      language === "hi"
        ? "देखने के लिए तस्वीर पर क्लिक करें"
        : "Click any image to explore",

    showing:
      language === "hi" ? "दिखा रहे हैं" : "Showing",

    of:
      language === "hi" ? "में से" : "of",

    page:
      language === "hi" ? "पृष्ठ" : "Page",

    loading:
      language === "hi"
        ? "गैलरी लोड हो रही है..."
        : "Loading gallery...",
  };

  /* ================= SEO ================= */

  const seoNode = (
    <Seo
      title={seo.title}
      description={seo.description}
      keywords={seo.keywords}
    />
  );

  /* ================= LOADING ================= */

  if (isLoading) {
    return (
      <>
        {seoNode}

        <div className="flex min-h-[75vh] items-center justify-center bg-[#FBF7EF] px-4">
          <Loader label={labels.loading} />
        </div>
      </>
    );
  }

  /* ================= ERROR ================= */

  if (isError) {
    return (
      <>
        {seoNode}

        <div className="min-h-[60vh] bg-[#FBF7EF] px-4 py-10">
          <ErrorState
            message={error?.message}
            onRetry={refetch}
          />
        </div>
      </>
    );
  }

  /* ================= PAGE UI ================= */

  return (
    <>
      {seoNode}

      <section className="relative isolate min-h-screen overflow-hidden bg-gradient-to-b from-[#FBF7EF] via-[#FFFCF7] to-[#F5EDDF] px-3 py-6 sm:px-6 sm:py-10 lg:px-8 lg:py-14">

        {/* ================= BACKGROUND ================= */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
        >
          <div className="absolute -left-40 top-0 h-96 w-96 rounded-full bg-[#D4AF6A]/10 blur-[130px]" />

          <div className="absolute -right-40 top-1/3 h-96 w-96 rounded-full bg-[#A8823C]/[0.07] blur-[140px]" />

          <div className="absolute -left-40 bottom-0 h-96 w-96 rounded-full bg-[#D4AF6A]/10 blur-[130px]" />
        </div>

        <div className="relative mx-auto max-w-7xl">

          {/* ================= GALLERY HERO ================= */}

          <motion.header
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="relative isolate overflow-hidden rounded-2xl border border-[#D4AF6A]/25 bg-gradient-to-br from-white/80 via-[#FBF7EF] to-[#EDE1CA]/70 px-5 py-10 text-center sm:rounded-[28px] sm:px-10 sm:py-14 lg:py-16"
          >
            {/* Decorative Om */}
            <FaOm
              aria-hidden="true"
              className="pointer-events-none absolute -right-10 -top-12 -z-10 rotate-[-12deg] text-[220px] text-[#A8823C]/[0.045] sm:text-[320px]"
            />

            {/* Decorative Rings */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-32 -left-32 -z-10 h-80 w-80 rounded-full border border-[#D4AF6A]/20"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -left-24 -z-10 h-64 w-64 rounded-full border border-[#D4AF6A]/15"
            />

            {/* Badge */}
            <span className="inline-flex items-center gap-2 rounded-full border border-[#D4AF6A]/30 bg-[#D4AF6A]/10 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#A8823C] sm:px-5 sm:text-xs">
              <FaOm className="text-sm" />

              {t.badge}
            </span>

            {/* Title */}
            <h1 className="mx-auto mt-5 max-w-4xl break-words text-3xl font-bold leading-tight tracking-tight text-[#1C1A17] sm:mt-6 sm:text-5xl lg:text-6xl">
              {t.title}
            </h1>

            {/* Decorative Divider */}
            <div
              aria-hidden="true"
              className="mt-5 flex items-center justify-center gap-2.5 sm:mt-6"
            >
              <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#D4AF6A]" />

              <span className="h-2 w-2 rotate-45 border border-[#A8823C] bg-[#D4AF6A]/20" />

              <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#D4AF6A]" />
            </div>

            {/* Preview Information */}
            <p className="mt-5 text-xs leading-relaxed text-[#6B6459] sm:text-sm">
              {labels.preview}
            </p>

            {/* Total Images */}
            {images.length > 0 && (
              <div className="mt-6 inline-flex items-center gap-2.5 rounded-xl border border-[#D4AF6A]/25 bg-white/70 px-4 py-2.5 shadow-sm backdrop-blur-sm">
                <FiImage className="text-lg text-[#A8823C]" />

                <span className="text-base font-bold text-[#1C1A17]">
                  {images.length}
                </span>

                <span className="text-xs font-medium text-[#6B6459] sm:text-sm">
                  {labels.photographs}
                </span>
              </div>
            )}
          </motion.header>

          {/* ================= EMPTY STATE ================= */}

          {images.length === 0 ? (
            <div className="mt-6 flex min-h-[45vh] items-center justify-center rounded-2xl border border-dashed border-[#D4AF6A]/30 bg-white/50 p-5">
              <EmptyState
                title={t.emptyTitle}
                description={t.emptyDescription}
              />
            </div>
          ) : (
            <>
              {/* ================= GALLERY TOOLBAR ================= */}

              <div className="mb-4 mt-8 flex flex-wrap items-center justify-between gap-3 border-b border-[#D4AF6A]/25 pb-4 sm:mb-6 sm:mt-10">

                {/* Collection Label */}
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#D4AF6A]/25 bg-[#D4AF6A]/10 text-lg text-[#A8823C] sm:h-12 sm:w-12 sm:text-xl">
                    <FiImage />
                  </div>

                  <div>
                    <h2 className="text-sm font-semibold text-[#1C1A17] sm:text-lg">
                      {labels.collection}
                    </h2>

                    <p className="mt-0.5 text-[11px] text-[#8A8377] sm:text-xs">
                      {labels.showing} {firstImage}–
                      {lastImage} {labels.of} {images.length}
                    </p>
                  </div>
                </div>

                {/* Page Information */}
                <div className="flex items-center gap-2 rounded-lg border border-[#D4AF6A]/20 bg-white/60 px-3 py-2 text-xs font-medium text-[#6B6459]">
                  {labels.page}

                  <span className="font-bold text-[#A8823C]">
                    {String(currentPage).padStart(2, "0")}
                  </span>

                  <span className="text-[#D4AF6A]">/</span>

                  <span>
                    {String(totalPages).padStart(2, "0")}
                  </span>
                </div>
              </div>

              {/* ================= IMAGE GALLERY ================= */}

              <Image.PreviewGroup>
                <motion.div
                  key={currentPage}
                  initial="hidden"
                  animate="show"
                  variants={galleryVariants}
                  className="grid auto-rows-[145px] grid-cols-2 gap-2.5 min-[400px]:auto-rows-[180px] sm:auto-rows-[230px] sm:gap-4 lg:grid-cols-3 lg:auto-rows-[250px] xl:grid-cols-4 xl:auto-rows-[270px]"
                >
                  {pageImages.map((src, index) => {
                    const globalIndex =
                      (currentPage - 1) * PAGE_SIZE + index;

                    // Use mosaic layout only when enough images
                    // are available for a balanced grid.
                    const featured =
                      pageImages.length === PAGE_SIZE &&
                      index === 0;

                    return (
                      <GalleryCard
                        key={`${src}-${globalIndex}`}
                        src={src}
                        index={index}
                        globalIndex={globalIndex}
                        t={t}
                        featured={featured}
                      />
                    );
                  })}
                </motion.div>
              </Image.PreviewGroup>

              {/* ================= PAGINATION ================= */}

              {totalPages > 1 && (
                <div className="mt-8 rounded-2xl border border-[#D4AF6A]/20 bg-white/65 px-3 py-5 shadow-[0_4px_20px_rgba(28,26,23,0.03)] sm:mt-10 sm:px-6 sm:py-6">

                  <div className="flex flex-col items-center justify-between gap-4 md:flex-row">

                    {/* Page Summary */}
                    <p className="text-xs font-medium text-[#6B6459] sm:text-sm">
                      {labels.showing}{" "}

                      <span className="font-semibold text-[#1C1A17]">
                        {firstImage}–{lastImage}
                      </span>{" "}

                      {labels.of}{" "}

                      <span className="font-semibold text-[#A8823C]">
                        {images.length}
                      </span>{" "}

                      {labels.photographs.toLowerCase()}
                    </p>

                    {/* Pagination Controls */}
                    <div
                      className="
                        max-w-full
                        [&_.ant-pagination]:!flex
                        [&_.ant-pagination]:!flex-wrap
                        [&_.ant-pagination]:!justify-center
                        [&_.ant-pagination]:!gap-y-2

                        [&_.ant-pagination-item]:!rounded-lg
                        [&_.ant-pagination-item]:!border-[#D4AF6A]/25
                        [&_.ant-pagination-item]:!bg-[#FBF7EF]

                        [&_.ant-pagination-item_a]:!text-[#6B6459]

                        [&_.ant-pagination-item-active]:!border-[#1C1A17]
                        [&_.ant-pagination-item-active]:!bg-[#1C1A17]

                        [&_.ant-pagination-item-active_a]:!text-[#F2E3C8]

                        [&_.ant-pagination-item:hover]:!border-[#A8823C]

                        [&_.ant-pagination-prev_button]:!rounded-lg
                        [&_.ant-pagination-next_button]:!rounded-lg

                        [&_.ant-pagination-prev_button]:!text-[#A8823C]
                        [&_.ant-pagination-next_button]:!text-[#A8823C]
                      "
                    >
                      <Pagination
                        current={currentPage}
                        pageSize={PAGE_SIZE}
                        total={images.length}
                        onChange={handlePageChange}
                        showSizeChanger={false}
                        showLessItems
                        responsive
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* ================= BOTTOM DECORATION ================= */}

              <div
                aria-hidden="true"
                className="mt-10 flex items-center justify-center gap-3 sm:mt-14"
              >
                <span className="h-px w-20 bg-gradient-to-r from-transparent to-[#D4AF6A]/50" />

                <FaOm className="text-xl text-[#A8823C]/70" />

                <span className="h-px w-20 bg-gradient-to-l from-transparent to-[#D4AF6A]/50" />
              </div>
            </>
          )}
        </div>
      </section>
    </>
  );
}

