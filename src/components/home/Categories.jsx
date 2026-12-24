// import { motion } from "framer-motion";
// import Container from "./Container";
// import SectionTitle from "./SectionTitle";
// import CategoryCard from "../cards/CategoryCard";
// import { useCategories } from "../../hooks/useCategories";
// import Loader from "../common/Loader";
// import EmptyState from "../common/EmptyState";
// import { CATEGORIES_CONTENT } from "../../config/content";
// import { useContent } from "../../context/LanguageContext";
// import { extractList } from "../../utils/fileUrl";

// export default function Categories() {
//   const { data, isLoading, isError, refetch } = useCategories();
//   const categories = [...extractList(data, ["categories"])].reverse();
//   const t = useContent(CATEGORIES_CONTENT);

//   return (
//     <section className="relative overflow-hidden py-6">
//       {/* Background Glow */}
//       <div className="pointer-events-none absolute -top-20 left-0 h-56 w-56 rounded-full bg-[#D4AF6A]/[0.10] blur-[90px] sm:h-72 sm:w-72 sm:blur-[120px]" />
//       <div className="pointer-events-none absolute bottom-0 right-0 h-64 w-64 rounded-full bg-[#C9A227]/[0.08] blur-[100px] sm:h-80 sm:w-80 sm:blur-[140px]" />

//       <Container>
//         <SectionTitle title={t.title} subtitle={t.subtitle} />

//         {isLoading && <Loader label="Loading categories..." />}

//         {!isLoading && (isError || categories.length === 0) && (
//           <EmptyState
//             title={t.emptyTitle}
//             description={t.emptyDescription}
//             onRetry={isError ? refetch : undefined}
//           />
//         )}

//         {!isLoading && categories.length > 0 && (
//           <motion.div
//             initial={false}
//             whileInView="show"
//             viewport={{ once: true, amount: "some" }}
//             variants={{
//               hidden: {},
//               show: { transition: { staggerChildren: 0.06 } },
//             }}
//             className="mt-10 grid gap-4 sm:mt-16 sm:gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
//           >
//             {categories.map((item) => (
//               <motion.div
//                 key={item._id || item.id || item.name}
//                 variants={{
//                   hidden: { opacity: 0, y: 28, scale: 0.98 },
//                   show: { opacity: 1, y: 0, scale: 1 },
//                 }}
//                 transition={{ duration: 0.5, ease: "easeOut" }}
//               >
//                 <CategoryCard category={item} />
//               </motion.div>
//             ))}
//           </motion.div>
//         )}
//       </Container>
//     </section>
//   );
// }



import { motion } from "framer-motion";
import { FiLayers } from "react-icons/fi";
import { FaOm } from "react-icons/fa";

import Container from "./Container";
import SectionTitle from "./SectionTitle";
import CategoryCard from "../cards/CategoryCard";
import { useCategories } from "../../hooks/useCategories";
import Loader from "../common/Loader";
import EmptyState from "../common/EmptyState";
import { CATEGORIES_CONTENT } from "../../config/content";
import { useContent } from "../../context/LanguageContext";
import { extractList } from "../../utils/fileUrl";

const gridVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 24,
    scale: 0.98,
  },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: "easeOut",
    },
  },
};

export default function Categories() {
  const { data, isLoading, isError, refetch } = useCategories();

  const categories = [...extractList(data, ["categories"])].reverse();

  const t = useContent(CATEGORIES_CONTENT);

  return (
    <section className="relative isolate overflow-hidden py-8 sm:py-12 lg:py-16">

      {/* ================= BACKGROUND ================= */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-0 h-[350px] w-[350px] rounded-full bg-[#D4AF6A]/10 blur-[130px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 bottom-0 h-[400px] w-[400px] rounded-full bg-[#A8823C]/[0.07] blur-[140px]"
      />

      {/* Decorative Circles */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-28 top-10 hidden h-72 w-72 rounded-full border border-[#D4AF6A]/15 lg:block"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-20 top-18 hidden h-56 w-56 rounded-full border border-[#D4AF6A]/15 lg:block"
      />

      {/* Decorative Om */}
      <FaOm
        aria-hidden="true"
        className="pointer-events-none absolute -right-8 top-4 hidden rotate-[-12deg] text-[220px] text-[#A8823C]/[0.035] lg:block"
      />

      <Container>
        <div className="relative">

          {/* ================= SECTION HEADER ================= */}

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.5,
              ease: "easeOut",
            }}
          >
            <SectionTitle
              title={t.title}
              subtitle={t.subtitle}
            />
          </motion.div>

          {/* ================= LOADING ================= */}

          {isLoading && (
            <div className="py-10">
              <Loader label="Loading categories..." />
            </div>
          )}

          {/* ================= EMPTY / ERROR ================= */}

          {!isLoading &&
            (isError || categories.length === 0) && (
              <div className="mt-8 rounded-2xl border border-[#D4AF6A]/20 bg-white/50 p-5 sm:p-8">
                <EmptyState
                  title={t.emptyTitle}
                  description={t.emptyDescription}
                  onRetry={isError ? refetch : undefined}
                />
              </div>
            )}

          {/* ================= CATEGORY COLLECTION ================= */}

          {!isLoading && !isError && categories.length > 0 && (
            <div className="relative mt-8 sm:mt-12">

              {/* Collection Toolbar */}
              <div className="mb-5 flex items-center justify-between gap-3 sm:mb-7">

                <div className="flex min-w-0 items-center gap-3">

                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#D4AF6A]/25 bg-[#D4AF6A]/10 text-[#A8823C] sm:h-12 sm:w-12">
                    <FiLayers className="text-lg sm:text-xl" />
                  </div>

                  <div className="min-w-0">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#A8823C] sm:text-xs">
                      {t.subtitle}
                    </p>

                    <p className="mt-0.5 text-sm font-medium text-[#6B6459] sm:text-base">
                      {t.title}
                    </p>
                  </div>
                </div>

                {/* Decorative Line */}
                <div
                  aria-hidden="true"
                  className="mx-3 hidden h-px flex-1 bg-gradient-to-r from-[#D4AF6A]/30 to-transparent md:block"
                />

                {/* Category Count */}
                <div className="flex shrink-0 items-center gap-2 rounded-full border border-[#D4AF6A]/25 bg-white/60 px-3 py-1.5 sm:px-4 sm:py-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#A8823C]" />

                  <span className="text-xs font-semibold tabular-nums text-[#A8823C]">
                    {String(categories.length).padStart(2, "0")}
                  </span>
                </div>
              </div>

              {/* ================= CATEGORY GRID ================= */}

              <motion.div
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: "some" }}
                variants={gridVariants}
                className="grid grid-cols-1 items-stretch gap-4 min-[480px]:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4 xl:gap-6"
              >
                {categories.map((item, index) => (
                  <motion.div
                    key={item._id || item.id || item.name}
                    variants={cardVariants}
                    whileHover={{ y: -5 }}
                    className="group relative min-w-0"
                  >
                    {/* Outer Category Frame */}
                    <div className="relative h-full overflow-hidden rounded-2xl border border-[#D4AF6A]/25 bg-gradient-to-br from-white/80 via-[#FBF7EF] to-[#EFE4D1]/50 p-1.5 shadow-[0_5px_20px_rgba(28,26,23,0.05)] transition-all duration-500 group-hover:border-[#D4AF6A]/70 group-hover:shadow-[0_15px_35px_rgba(28,26,23,0.12)] sm:rounded-[20px] sm:p-2">

                      {/* Top Animated Gold Line */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-center scale-x-0 bg-gradient-to-r from-transparent via-[#D4AF6A] to-transparent transition-transform duration-500 group-hover:scale-x-100"
                      />

                      {/* Category Card */}
                      <div className="relative h-full overflow-hidden rounded-xl sm:rounded-2xl">
                        <CategoryCard category={item} />

                        {/* Category Number */}
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute left-2.5 top-2.5 z-10 sm:left-3 sm:top-3"
                        >
                          <span className="flex h-7 min-w-7 items-center justify-center rounded-lg border border-[#D4AF6A]/40 bg-[#15130F]/75 px-2 text-[10px] font-semibold tracking-wider text-[#F2E3C8] shadow-sm backdrop-blur-md sm:h-8 sm:min-w-8 sm:text-xs">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>

              {/* ================= BOTTOM DECORATION ================= */}

              <div
                aria-hidden="true"
                className="mt-8 flex items-center justify-center gap-3 sm:mt-10"
              >
                <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#D4AF6A]/60 sm:w-24" />

                <span className="h-1 w-1 rotate-45 bg-[#D4AF6A]/50" />

                <div className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D4AF6A]/30 bg-[#D4AF6A]/10 text-sm text-[#A8823C]">
                  <FaOm />
                </div>

                <span className="h-1 w-1 rotate-45 bg-[#D4AF6A]/50" />

                <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#D4AF6A]/60 sm:w-24" />
              </div>
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}