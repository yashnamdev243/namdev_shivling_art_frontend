// import { motion } from "framer-motion";
// import Container from "./Container";
// import SectionTitle from "./SectionTitle";
// import { useProducts } from "../../hooks/useProducts";
// import { extractList, getFileUrl, PLACEHOLDER_IMAGE } from "../../utils/fileUrl";
// import Loader from "../common/Loader";
// import EmptyState from "../common/EmptyState";
// import { GALLERY_PREVIEW_CONTENT } from "../../config/content";
// import { useContent } from "../../context/LanguageContext";

// export default function GallerySection() {
//   const { data, isLoading, isError, refetch } = useProducts({ limit: 24 });
//   const t = useContent(GALLERY_PREVIEW_CONTENT);

//   const products = extractList(data, ["products"]);

//   const images = products.flatMap((product) => {
//     const list = [];

//     if (product.image) {
//       list.push(getFileUrl(product.image));
//     }

//     if (product.gallery) {
//       try {
//         const gallery = Array.isArray(product.gallery)
//           ? product.gallery
//           : JSON.parse(product.gallery);

//         gallery.forEach((img) => {
//           if (img) list.push(getFileUrl(img));
//         });
//       } catch {
//         // Skip malformed gallery JSON safely.
//       }
//     }

//     return list;
//   });

//   // A gallery of 24 products x gallery images can get very long on a
//   // homepage — cap what we render here and let people browse the rest on
//   // the products page.
//   const visibleImages = images.slice(0, 9);

//   return (
//     <section className="relative overflow-hidden py-6">
//       <Container>
//         <SectionTitle subtitle={t.subtitle} title={t.title} />

//         {isLoading && <Loader label="Loading gallery..." />}

//         {!isLoading && (isError || visibleImages.length === 0) && (
//           <EmptyState
//             title={t.emptyTitle}
//             description={t.emptyDescription}
//             onRetry={isError ? refetch : undefined}
//           />
//         )}

//         {!isLoading && visibleImages.length > 0 && (
//           <motion.div
//             initial={false}
//             whileInView="show"
//             viewport={{ once: true, amount: "some" }}
//             variants={{
//               hidden: {},
//               show: { transition: { staggerChildren: 0.05 } },
//             }}
//             className="mt-10 grid grid-cols-1 gap-4 sm:mt-16 sm:grid-cols-2 sm:gap-3 lg:grid-cols-3 lg:auto-rows-[19rem] lg:grid-flow-dense"
//           >
//             {visibleImages.map((img, index) => (
//               <motion.div
//                 key={`${img}-${index}`}
//                 variants={{
//                   hidden: { opacity: 0, y: 24 },
//                   show: { opacity: 1, y: 0 },
//                 }}
//                 whileHover={{ y: -6 }}
//                 transition={{ duration: 0.3 }}
//                 className={`group relative overflow-hidden rounded-[4px] border border-[#D4AF6A] bg-[#15130F] sm:rounded-[8px] ${
//                   index === 0 ? "lg:row-span-2" : ""
//                 }`}
//               >
//                 <div className="relative h-64 overflow-hidden sm:h-72 lg:h-full">
//                   <img
//                     src={img}
//                     alt={`Handcrafted Narmadeshwar Shivling — gallery item ${index + 1}`}
//                     loading="lazy"
//                     decoding="async"
//                     onError={(e) => {
//                       if (e.currentTarget.src !== PLACEHOLDER_IMAGE) {
//                         e.currentTarget.src = PLACEHOLDER_IMAGE;
//                       }
//                     }}
//                     className="h-full w-full object-cover transition-all duration-500 group-hover:scale-[1.05]"
//                   />

//                   <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent opacity-60 transition duration-500 group-hover:opacity-90" />

//                   <div className="absolute inset-0 flex items-end p-4 opacity-0 transition-all duration-400 group-hover:opacity-100 sm:p-5">
//                     <div>
//                       <h3 className="text-[15px] font-semibold text-[#F8F4EA] sm:text-base">
//                         {t.cardTitle}
//                       </h3>
//                       <p className="mt-0.5 text-xs text-[#D4AF6A] sm:text-sm">
//                         {t.cardSubtitle}
//                       </p>
//                     </div>
//                   </div>

//                   <div className="absolute left-3 top-3 flex h-8 w-8 items-center justify-center rounded-full border border-[#D4AF6A] bg-[#15130F] text-[11px] font-semibold text-[#D4AF6A] backdrop-blur-md sm:left-4 sm:top-4 sm:h-9 sm:w-9 sm:text-xs">
//                     {String(index + 1).padStart(2, "0")}
//                   </div>
//                 </div>
//               </motion.div>
//             ))}
//           </motion.div>
//         )}
//       </Container>
//     </section>
//   );
// }





import { motion } from "framer-motion";
import { Image } from "antd";
import { FiMaximize2, FiImage } from "react-icons/fi";

import Container from "./Container";
import SectionTitle from "./SectionTitle";
import { useProducts } from "../../hooks/useProducts";
import {
  extractList,
  getFileUrl,
  PLACEHOLDER_IMAGE,
} from "../../utils/fileUrl";
import Loader from "../common/Loader";
import EmptyState from "../common/EmptyState";
import { GALLERY_PREVIEW_CONTENT } from "../../config/content";
import { useContent } from "../../context/LanguageContext";

export default function GallerySection() {
  const { data, isLoading, isError, refetch } = useProducts({
    limit: 24,
  });

  const t = useContent(GALLERY_PREVIEW_CONTENT);

  const products = extractList(data, ["products"]);

  const images = products.flatMap((product) => {
    const list = [];

    if (product.image) {
      list.push(getFileUrl(product.image));
    }

    if (product.gallery) {
      try {
        const gallery = Array.isArray(product.gallery)
          ? product.gallery
          : JSON.parse(product.gallery);

        gallery.forEach((img) => {
          if (img) list.push(getFileUrl(img));
        });
      } catch {
        // Skip malformed gallery JSON safely.
      }
    }

    return list;
  });

  const visibleImages = images.slice(0, 9);

  return (
    <section className="relative overflow-hidden py-8 sm:py-12">
      {/* Background Decoration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-20 h-80 w-80 rounded-full bg-[#D4AF6A]/10 blur-[120px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-[#A8823C]/10 blur-[120px]"
      />

      <Container>
        <SectionTitle
          subtitle={t.subtitle}
          title={t.title}
        />

        {isLoading && <Loader label="Loading gallery..." />}

        {!isLoading &&
          (isError || visibleImages.length === 0) && (
            <EmptyState
              title={t.emptyTitle}
              description={t.emptyDescription}
              onRetry={isError ? refetch : undefined}
            />
          )}

        {!isLoading && !isError && visibleImages.length > 0 && (
          <div className="relative mt-8 sm:mt-12">

            {/* Gallery Header */}
            <div className="mb-5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#D4AF6A]/30 bg-[#D4AF6A]/10 text-[#A8823C]">
                  <FiImage size={16} />
                </span>

                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#A8823C]">
                    Our Collection
                  </p>

                  <p className="text-xs text-[#8A8377]">
                    {visibleImages.length} photographs
                  </p>
                </div>
              </div>

              <span className="hidden items-center gap-2 text-xs text-[#8A8377] sm:flex">
                <FiMaximize2 size={13} />
                Click to explore
              </span>
            </div>

            {/* Gallery Grid */}
            <Image.PreviewGroup>
              <motion.div
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.1 }}
                variants={{
                  hidden: {},
                  show: {
                    transition: {
                      staggerChildren: 0.07,
                    },
                  },
                }}
                className="grid grid-cols-2 auto-rows-[150px] gap-2.5 sm:auto-rows-[220px] sm:gap-4 lg:grid-cols-4 lg:auto-rows-[240px]"
              >
                {visibleImages.map((img, index) => {
                  const isFeatured = index === 0;
                  const isWide = index === 5;

                  return (
                    <motion.div
                      key={`${img}-${index}`}
                      variants={{
                        hidden: {
                          opacity: 0,
                          y: 25,
                          scale: 0.98,
                        },
                        show: {
                          opacity: 1,
                          y: 0,
                          scale: 1,
                        },
                      }}
                      transition={{
                        duration: 0.45,
                        ease: "easeOut",
                      }}
                      className={`group relative isolate min-w-0 overflow-hidden rounded-xl border border-[#D4AF6A]/25 bg-[#15130F] shadow-[0_4px_18px_rgba(28,26,23,0.06)] transition-all duration-300 hover:border-[#D4AF6A] hover:shadow-[0_12px_35px_rgba(28,26,23,0.15)] sm:rounded-2xl ${
                        isFeatured
                          ? "col-span-2 row-span-2"
                          : isWide
                            ? "col-span-2"
                            : ""
                      }`}
                    >
                      <Image
                        src={img}
                        alt={`Handcrafted Narmadeshwar Shivling — gallery item ${index + 1}`}
                        fallback={PLACEHOLDER_IMAGE}
                        loading="lazy"
                        decoding="async"
                        width="100%"
                        height="100%"
                        wrapperClassName="!block !h-full !w-full"
                        className="!h-full !w-full !object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                        preview={{
                          mask: (
                            <div className="flex h-full w-full items-center justify-center">
                              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/40 bg-white/15 text-white backdrop-blur-md">
                                <FiMaximize2 size={18} />
                              </span>
                            </div>
                          ),
                        }}
                      />

                      {/* Gradient Overlay */}
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/5 to-black/10 transition-opacity duration-500 group-hover:opacity-60" />

                      {/* Image Number */}
                      <div className="pointer-events-none absolute left-2.5 top-2.5 sm:left-4 sm:top-4">
                        <span className="inline-flex h-7 min-w-7 items-center justify-center rounded-lg border border-white/20 bg-black/35 px-2 text-[10px] font-medium tracking-wider text-[#F2E3C8] backdrop-blur-md sm:h-8 sm:min-w-8 sm:text-xs">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                      </div>

                      {/* Featured Label */}
                      {isFeatured && (
                        <div className="pointer-events-none absolute right-3 top-3 sm:right-5 sm:top-5">
                          <span className="rounded-full border border-[#D4AF6A]/40 bg-[#15130F]/60 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.15em] text-[#F2E3C8] backdrop-blur-md sm:text-[10px]">
                            Collection
                          </span>
                        </div>
                      )}

                      {/* Bottom Content */}
                      <div
                        className={`pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 ${
                          isFeatured
                            ? "p-4 sm:p-7"
                            : "p-3 sm:p-4"
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="mb-2 h-[2px] w-6 bg-[#D4AF6A] transition-all duration-500 group-hover:w-12" />

                          <h3
                            className={`font-semibold leading-snug text-[#F8F4EA] ${
                              isFeatured
                                ? "text-lg sm:text-2xl"
                                : "text-[11px] sm:text-sm"
                            }`}
                          >
                            {t.cardTitle}
                          </h3>

                          <p
                            className={`mt-1 text-[#E3C48C] ${
                              isFeatured
                                ? "text-xs sm:text-sm"
                                : "text-[9px] sm:text-xs"
                            }`}
                          >
                            {t.cardSubtitle}
                          </p>
                        </div>

                        <span className="hidden h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 text-[#F2E3C8] backdrop-blur-md transition-all duration-300 group-hover:bg-[#D4AF6A] group-hover:text-[#15130F] sm:flex">
                          <FiMaximize2 size={13} />
                        </span>
                      </div>
                    </motion.div>
                  );
                })}
              </motion.div>
            </Image.PreviewGroup>

            {/* Bottom Decoration */}
            <div className="mt-8 flex items-center justify-center gap-3">
              <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#D4AF6A]/60 sm:w-24" />

              <span className="h-2 w-2 rotate-45 border border-[#A8823C] bg-[#D4AF6A]/20" />

              <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#D4AF6A]/60 sm:w-24" />
            </div>
          </div>
        )}
      </Container>
    </section>
  );
}