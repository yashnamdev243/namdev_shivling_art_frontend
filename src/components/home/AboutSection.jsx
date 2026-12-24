// import { Button, Skeleton } from "antd";
// import { ArrowRightOutlined } from "@ant-design/icons";
// import { motion } from "framer-motion";
// import { useMemo, useState } from "react";
// import { useNavigate } from "react-router-dom";

// import Container from "./Container";
// import { useRandomProducts } from "../../hooks/useProducts";
// import { extractList, getFileUrl, PLACEHOLDER_IMAGE } from "../../utils/fileUrl";
// import { ABOUT_PREVIEW_CONTENT } from "../../config/content";
// import { useContent } from "../../context/LanguageContext";

// export default function AboutSection() {
//   const navigate = useNavigate();
//   const { data, isLoading } = useRandomProducts(24);
//   const [imageFailed, setImageFailed] = useState(false);
//   const t = useContent(ABOUT_PREVIEW_CONTENT);

//   const products = extractList(data, ["products"]);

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

//   const randomImage = useMemo(() => {
//     if (!images.length) return PLACEHOLDER_IMAGE;
//     return images[Math.floor(Math.random() * images.length)];
//   }, [images]);

//   const heroImageSrc = imageFailed ? PLACEHOLDER_IMAGE : randomImage;

//   return (
//     <section className="relative overflow-hidden py-6">
//       <Container>
//         <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
//           {/* Left — image */}
//           <motion.div
//             initial={{ opacity: 0, x: -40 }}
//             whileInView={{ opacity: 1, x: 0 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.65, ease: "easeOut" }}
//             className="relative"
//           >
//             {/* Subtle offset frame */}
//             <div className="pointer-events-none absolute -bottom-3 -right-3 h-full w-full rounded-[24px] border border-[#D4AF6A]/25 sm:rounded-[32px]" />

//             {/* Image */}
//             <div className="relative overflow-hidden rounded-[24px] border border-[#1C1A17]/[0.06] bg-white p-2 shadow-[0_25px_70px_rgba(28,26,23,0.14)] sm:rounded-[32px] sm:p-3">
//               {isLoading ? (
//                 <Skeleton.Image active className="!h-[320px] !w-full sm:!h-[450px] lg:!h-[620px]" />
//               ) : (
//                 <img
//                   src={heroImageSrc}
//                   onError={() => setImageFailed(true)}
//                   loading="lazy"
//                   decoding="async"
//                   alt="Namdev Narmadeshwar Shivling Art workshop in Mardana, Barwah, Khargone, Madhya Pradesh"
//                   className="h-[320px] w-full rounded-[18px] object-cover transition duration-700 hover:scale-[1.03] sm:h-[450px] sm:rounded-[24px] lg:h-[620px]"
//                 />
//               )}
//             </div>

//             {/* Floating CTA */}
//             <motion.div
//               whileHover={{ y: -4 }}
//               className="absolute -bottom-5 left-4 sm:-bottom-6 sm:left-8"
//             >
//               <Button
//                 size="large"
//                 onClick={() => navigate("/about")}
//                 className="!flex !h-12 !items-center !gap-2 !rounded-2xl !border-none !bg-[#1C1A17] !px-6 !text-sm !font-medium !text-[#F2E3C8] !shadow-[0_14px_34px_rgba(28,26,23,0.25)] transition-all duration-200 hover:!-translate-y-0.5 hover:!bg-[#2A2620] sm:!h-14 sm:!px-8 sm:!text-base"
//               >
//                 {t.cta}
//                 <ArrowRightOutlined className="text-[#D4AF6A]" />
//               </Button>
//             </motion.div>
//           </motion.div>

//           {/* Right — story */}
//           <motion.div
//             initial={{ opacity: 0, x: 40 }}
//             whileInView={{ opacity: 1, x: 0 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.65, ease: "easeOut" }}
//             className="mt-10 lg:mt-0"
//           >
//             <span className="inline-flex items-center gap-2 rounded-full border border-[#D4AF6A]/25 bg-[#A8823C]/[0.06] px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A8823C] sm:px-5 sm:tracking-[0.25em]">
//               {t.badge}
//             </span>

//             <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-[#1C1A17] sm:mt-6 sm:text-4xl lg:text-5xl">
//               {t.titleLine1}
//               <span className="block text-[#A8823C]">{t.titleLine2}</span>
//             </h2>

//             <p className="mt-6 text-base leading-8 text-[#6B6459] sm:mt-8 sm:text-lg sm:leading-9">
//                 {t.paragraph1}
//             </p>

//             <p className="mt-5 text-base leading-8 text-[#6B6459] sm:mt-6 sm:text-lg sm:leading-9">
//              {t.paragraph1}
//             </p>

//             <div className="mt-10 grid grid-cols-2 gap-6 sm:mt-12 sm:gap-10">
//               {t.stats.map(([value, label], i) => (
//                 <motion.div
//                   key={label}
//                   initial={{ opacity: 0, y: 16 }}
//                   whileInView={{ opacity: 1, y: 0 }}
//                   viewport={{ once: true }}
//                   transition={{ duration: 0.4, delay: i * 0.08 }}
//                 >
//                   <h3 className="text-2xl font-bold text-[#A8823C] sm:text-4xl">{value}</h3>
//                   <span className="mt-2 mb-2 block h-px w-8 bg-[#D4AF6A]/40" aria-hidden="true" />
//                   <p className="text-sm text-[#6B6459] sm:text-base">{label}</p>
//                 </motion.div>
//               ))}
//             </div>
//           </motion.div>
//         </div>
//       </Container>
//     </section>
//   );
// }


import { Button, Skeleton } from "antd";
import { motion } from "framer-motion";
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiArrowUpRight, FiMapPin } from "react-icons/fi";
import { FaOm } from "react-icons/fa";

import Container from "./Container";
import { useRandomProducts } from "../../hooks/useProducts";
import {
  extractList,
  getFileUrl,
  PLACEHOLDER_IMAGE,
} from "../../utils/fileUrl";
import { ABOUT_PREVIEW_CONTENT } from "../../config/content";
import { useContent } from "../../context/LanguageContext";

export default function AboutSection() {
  const navigate = useNavigate();
  const { data, isLoading } = useRandomProducts(24);
  const [imageFailed, setImageFailed] = useState(false);
  const t = useContent(ABOUT_PREVIEW_CONTENT);

  const products = useMemo(
    () => extractList(data, ["products"]),
    [data],
  );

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

          gallery.forEach((img) => {
            if (img) list.push(getFileUrl(img));
          });
        } catch {
          // Skip malformed gallery JSON safely.
        }
      }

      return list;
    });
  }, [products]);

  const randomImage = useMemo(() => {
    if (!images.length) return PLACEHOLDER_IMAGE;

    return images[Math.floor(Math.random() * images.length)];
  }, [images]);

  const heroImageSrc = imageFailed
    ? PLACEHOLDER_IMAGE
    : randomImage;

  return (
    <section className="relative isolate overflow-hidden py-10 sm:py-14 lg:py-20">
      {/* Ambient Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-0 h-[420px] w-[420px] rounded-full bg-[#D4AF6A]/[0.10] blur-[140px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 bottom-0 h-[420px] w-[420px] rounded-full bg-[#A8823C]/[0.08] blur-[140px]"
      />

      {/* Decorative Om */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 top-8 hidden rotate-[-12deg] text-[260px] text-[#A8823C]/[0.035] lg:block"
      >
        <FaOm />
      </div>

      <Container>
        <div className="relative grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16 xl:gap-24">

          {/* ================= IMAGE SECTION ================= */}

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="relative min-w-0 pb-5 pr-3 sm:pb-7 sm:pr-5"
          >
            {/* Decorative Offset Frame */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 right-0 top-5 w-[calc(100%-20px)] rounded-[20px] border border-[#D4AF6A]/50 sm:rounded-[28px]"
            />

            {/* Main Image Card */}
            <div className="group relative isolate overflow-hidden rounded-[18px] border border-[#D4AF6A]/20 bg-[#15130F] p-1.5 shadow-[0_20px_60px_rgba(28,26,23,0.16)] sm:rounded-[24px] sm:p-2">

              <div className="relative h-[340px] overflow-hidden rounded-[13px] sm:h-[460px] sm:rounded-[18px] lg:h-[580px]">

                {isLoading ? (
                  <Skeleton.Image
                    active
                    className="!h-full !w-full"
                  />
                ) : (
                  <img
                    src={heroImageSrc}
                    onError={() => setImageFailed(true)}
                    loading="lazy"
                    decoding="async"
                    alt="Handcrafted products by Namdev Narmadeshwar Shivling Art"
                    className="h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.06]"
                  />
                )}

                {/* Image Overlay */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/5 to-black/10" />

                {/* Inner Border */}
                <div className="pointer-events-none absolute inset-3 rounded-lg border border-white/20 sm:inset-4 sm:rounded-xl" />

                {/* Top Brand Icon */}
                <div className="absolute left-6 top-6 sm:left-8 sm:top-8">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#D4AF6A]/50 bg-[#15130F]/70 text-xl text-[#D4AF6A] backdrop-blur-md sm:h-14 sm:w-14 sm:text-2xl">
                    <FaOm />
                  </div>
                </div>

                {/* Image Bottom Content */}
                <div className="absolute inset-x-0 bottom-0 p-7 sm:p-10">
                  <div className="mb-4 h-[2px] w-12 bg-[#D4AF6A]" />

                  <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#D4AF6A] sm:text-xs">
                    Sacred Craftsmanship
                  </span>

                  <h3 className="mt-2 text-xl font-semibold leading-snug text-[#F8F4EA] sm:text-3xl">
                    Namdev Narmadeshwar
                  </h3>

                  <p className="mt-1 text-xs uppercase tracking-[0.3em] text-[#E3C48C] sm:text-sm">
                    Shivling Art
                  </p>

                  <div className="mt-5 flex items-center gap-2 text-xs text-[#F2E3C8]/80 sm:text-sm">
                    <FiMapPin className="shrink-0 text-[#D4AF6A]" />
                    <span>
                      Mardana, Barwah, Madhya Pradesh
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Decorative Seal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="absolute -right-1 bottom-12 hidden h-24 w-24 items-center justify-center rounded-full border border-[#D4AF6A] bg-[#FBF7EF] p-2 shadow-[0_10px_30px_rgba(28,26,23,0.15)] sm:flex lg:-right-5 lg:h-28 lg:w-28"
            >
              <div className="flex h-full w-full flex-col items-center justify-center rounded-full border border-dashed border-[#A8823C]/50 text-[#A8823C]">
                <FaOm className="text-2xl lg:text-3xl" />

                <span className="mt-1.5 text-[8px] font-semibold uppercase tracking-[0.15em]">
                  Handcrafted
                </span>
              </div>
            </motion.div>
          </motion.div>

          {/* ================= STORY SECTION ================= */}

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: 0.7,
              delay: 0.12,
              ease: "easeOut",
            }}
            className="relative min-w-0"
          >
            {/* Section Badge */}
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#A8823C] sm:w-12" />

              <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#A8823C] sm:text-xs">
                {t.badge}
              </span>
            </div>

            {/* Heading */}
            <h2 className="mt-5 text-[32px] font-bold leading-[1.15] tracking-[-0.035em] text-[#1C1A17] sm:text-[42px] lg:text-[46px] xl:text-[54px]">
              {t.titleLine1}

              <span className="mt-1 block bg-gradient-to-r from-[#8A6428] via-[#A8823C] to-[#C39C55] bg-clip-text text-transparent">
                {t.titleLine2}
              </span>
            </h2>

            {/* Decorative Divider */}
            <div
              aria-hidden="true"
              className="mt-6 flex items-center gap-2.5"
            >
              <span className="h-px w-12 bg-[#D4AF6A]/60" />

              <span className="h-1.5 w-1.5 rotate-45 bg-[#A8823C]" />

              <span className="h-px w-5 bg-[#D4AF6A]/60" />
            </div>

            {/* Description */}
            <div className="mt-6 space-y-4 sm:mt-7 sm:space-y-5">
              <p className="text-[15px] leading-[1.9] text-[#6B6459] sm:text-base lg:text-[17px]">
                {t.paragraph1}
              </p>

              {t.paragraph2 && (
                <p className="text-[15px] leading-[1.9] text-[#6B6459] sm:text-base lg:text-[17px]">
                  {t.paragraph2}
                </p>
              )}
            </div>

            {/* ================= STATISTICS ================= */}

            <div className="mt-7 grid grid-cols-2 gap-3 sm:mt-9 sm:gap-4">
              {t.stats.map(([value, label], i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.4,
                    delay: i * 0.08,
                  }}
                  whileHover={{ y: -4 }}
                  className="group relative isolate overflow-hidden rounded-xl border border-[#D4AF6A]/25 bg-white/60 p-4 shadow-[0_4px_18px_rgba(28,26,23,0.03)] transition-colors duration-300 hover:border-[#D4AF6A]/70 hover:bg-white sm:rounded-2xl sm:p-5"
                >
                  {/* Decorative Corner */}
                  <div className="pointer-events-none absolute -right-5 -top-5 h-16 w-16 rounded-full bg-[#D4AF6A]/10 transition-transform duration-500 group-hover:scale-150" />

                  <span className="absolute right-3 top-3 text-[10px] font-medium tracking-wider text-[#A8823C]/50">
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  <h3 className="relative text-2xl font-bold tracking-tight text-[#A8823C] sm:text-3xl xl:text-4xl">
                    {value}
                  </h3>

                  <span
                    aria-hidden="true"
                    className="my-2.5 block h-[2px] w-6 bg-[#D4AF6A]/60 transition-all duration-300 group-hover:w-12"
                  />

                  <p className="relative break-words text-xs font-medium leading-relaxed text-[#6B6459] sm:text-sm">
                    {label}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* ================= CTA ================= */}

            <div className="mt-8 flex flex-wrap items-center gap-4 sm:mt-10">
              <Button
                size="large"
                onClick={() => navigate("/about")}
                className="group !flex !h-12 !w-full !items-center !justify-between !gap-6 !rounded-xl !border-none !bg-[#1C1A17] !px-5 !text-sm !font-medium !text-[#F2E3C8] !shadow-[0_8px_24px_rgba(28,26,23,0.15)] transition-all duration-300 hover:!-translate-y-0.5 hover:!bg-[#30291F] sm:!h-14 sm:!w-auto sm:!px-6 sm:!text-base"
              >
                {t.cta}

                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#D4AF6A]/30 bg-[#D4AF6A]/10 text-[#D4AF6A] transition-all duration-300 group-hover:bg-[#D4AF6A] group-hover:text-[#1C1A17]">
                  <FiArrowUpRight
                    size={17}
                    className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </span>
              </Button>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}