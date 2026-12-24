// import { Button } from "antd";
// import { ArrowRightOutlined } from "@ant-design/icons";
// import { motion } from "framer-motion";
// import Container from "./Container";
// import SectionTitle from "./SectionTitle";
// import { useProducts } from "../../hooks/useProducts";
// import ProductGrid from "../cards/ProductGrid";
// import { ROUTES } from "../../config/routes";
// import { Link } from "react-router-dom";
// import { FEATURED_PRODUCTS_CONTENT } from "../../config/content";
// import { useContent } from "../../context/LanguageContext";
// import { extractList } from "../../utils/fileUrl";

// export default function FeaturedProducts() {
//   const { data, isLoading, isError, error, refetch } = useProducts({
//     limit: 8,
//     sort: "-createdAt",
//   });

//   const products = extractList(data, ["products"]);
//   const t = useContent(FEATURED_PRODUCTS_CONTENT);

//   return (
//     <section className="relative overflow-hidden py-6">
//       {/* Kept deliberately minimal — the products should carry this section */}
//       <div className="pointer-events-none absolute -top-24 right-1/4 h-64 w-64 rounded-full bg-[#D4AF6A]/[0.05] blur-[120px]" />

//       <Container>
//         <div className="mb-10 flex flex-col items-center justify-between gap-6 sm:mb-16 sm:gap-8 lg:flex-row">
//           <SectionTitle title={t.title} subtitle={t.subtitle} />

//           <Link to={ROUTES.products} className="group w-full sm:w-auto">
//             <Button
//              // type="primary"
//               className="!flex !h-12 !w-full !items-center !justify-center !rounded-full !border-none !bg-[#1C1A17] !px-8 !font-medium !text-[#F2E3C8] !shadow-none transition-all duration-200 hover:!-translate-y-0.5 hover:!bg-[#2A2620] sm:!w-auto"
//             >
//               <span className="flex items-center gap-2">
//                 {t.viewAll}
//                 <ArrowRightOutlined className="text-[#D4AF6A] transition-transform duration-200 group-hover:translate-x-1" />
//               </span>
//             </Button>
//           </Link>
//         </div>

//         <motion.div
//           initial={false}
//           whileInView="show"
//           viewport={{ once: true, amount: "some" }}
//           variants={{
//             hidden: {},
//             show: { transition: { staggerChildren: 0.06 } },
//           }}
//         >
//           <ProductGrid
//             products={products}
//             isLoading={isLoading}
//             isError={isError}
//             error={error}
//             onRetry={refetch}
//           />
//         </motion.div>
//       </Container>
//     </section>
//   );
// }


import { motion } from "framer-motion";
import { FiArrowUpRight, FiGrid } from "react-icons/fi";

import Container from "./Container";
import SectionTitle from "./SectionTitle";
import { useProducts } from "../../hooks/useProducts";
import ProductGrid from "../cards/ProductGrid";
import { ROUTES } from "../../config/routes";
import { Link } from "react-router-dom";
import { FEATURED_PRODUCTS_CONTENT } from "../../config/content";
import { useContent } from "../../context/LanguageContext";
import { extractList } from "../../utils/fileUrl";

export default function FeaturedProducts() {
  const { data, isLoading, isError, error, refetch } = useProducts({
    limit: 8,
    sort: "-createdAt",
  });

  const products = extractList(data, ["products"]);
  const t = useContent(FEATURED_PRODUCTS_CONTENT);

  return (
    <section className="relative isolate overflow-hidden py-8 sm:py-12 lg:py-16">

      {/* Ambient Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-0 h-[380px] w-[380px] rounded-full bg-[#D4AF6A]/[0.08] blur-[130px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 bottom-0 h-[380px] w-[380px] rounded-full bg-[#A8823C]/[0.06] blur-[130px]"
      />

      {/* Decorative Background Circles */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 hidden h-72 w-72 rounded-full border border-[#D4AF6A]/15 lg:block"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-16 hidden h-56 w-56 rounded-full border border-[#D4AF6A]/15 lg:block"
      />

      <Container>
        <div className="relative">

          {/* ================= SECTION HEADER ================= */}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="mb-7 flex flex-col items-center justify-between gap-5 sm:mb-10 lg:flex-row lg:items-end"
          >
            <SectionTitle
              title={t.title}
              subtitle={t.subtitle}
            />

            {/* Desktop View All Button */}
            <Link
              to={ROUTES.products}
              className="group hidden shrink-0 items-center gap-4 rounded-xl border border-[#D4AF6A]/20 bg-[#1C1A17] py-2.5 pl-5 pr-2.5 text-sm font-medium text-[#F2E3C8] shadow-[0_6px_20px_rgba(28,26,23,0.12)] outline-none transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#30291F] hover:!text-[#F2E3C8] focus-visible:ring-2 focus-visible:ring-[#A8823C] lg:inline-flex"
            >
              <span>{t.viewAll}</span>

              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#D4AF6A]/25 bg-[#D4AF6A]/10 text-[#D4AF6A] transition-all duration-300 group-hover:bg-[#D4AF6A] group-hover:text-[#1C1A17]">
                <FiArrowUpRight
                  size={18}
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </span>
            </Link>
          </motion.div>

          {/* ================= COLLECTION CONTAINER ================= */}

          <div className="relative overflow-hidden rounded-2xl border border-[#D4AF6A]/20 bg-gradient-to-br from-white/70 via-[#FBF7EF] to-[#F5EDDF]/60 p-2.5 shadow-[0_8px_40px_rgba(28,26,23,0.04)] sm:rounded-[24px] sm:p-5 lg:p-6">

            {/* Subtle Inner Glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-0 h-64 w-64 -translate-x-1/2 rounded-full bg-[#D4AF6A]/[0.07] blur-[100px]"
            />

            {/* ================= COLLECTION TOOLBAR ================= */}

            <div className="relative mb-4 flex items-center justify-between gap-3 border-b border-[#D4AF6A]/20 pb-4 sm:mb-6 sm:pb-5">

              <div className="flex min-w-0 items-center gap-3">

                {/* Collection Icon */}
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#D4AF6A]/25 bg-[#D4AF6A]/10 text-[#A8823C] sm:h-11 sm:w-11">
                  <FiGrid size={19} />
                </div>

                <div className="min-w-0">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#A8823C] sm:text-xs">
                    {t.subtitle}
                  </p>

                  <p className="mt-0.5 text-xs font-medium text-[#6B6459] sm:text-sm">
                    {t.title}
                  </p>
                </div>
              </div>

              {/* Product Count */}
              {!isLoading && !isError && products.length > 0 && (
                <div className="flex shrink-0 items-center gap-2 rounded-full border border-[#D4AF6A]/25 bg-white/70 px-3 py-1.5 sm:px-4 sm:py-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#A8823C]" />

                  <span className="text-[11px] font-semibold tabular-nums text-[#A8823C] sm:text-xs">
                    {String(products.length).padStart(2, "0")}
                  </span>
                </div>
              )}
            </div>

            {/* ================= PRODUCT GRID ================= */}

            <motion.div
              initial={false}
              whileInView="show"
              viewport={{ once: true, amount: "some" }}
              variants={{
                hidden: {},
                show: {
                  transition: {
                    staggerChildren: 0.06,
                  },
                },
              }}
              className="relative"
            >
              <ProductGrid
                products={products}
                isLoading={isLoading}
                isError={isError}
                error={error}
                onRetry={refetch}
              />
            </motion.div>

            {/* ================= MOBILE VIEW ALL ================= */}

            <div className="relative mt-5 border-t border-[#D4AF6A]/20 pt-5 sm:mt-7 lg:hidden">
              <Link
                to={ROUTES.products}
                className="group mx-auto flex w-full max-w-sm items-center justify-between gap-4 rounded-xl border border-[#D4AF6A]/20 bg-[#1C1A17] py-2.5 pl-5 pr-2.5 text-sm font-medium text-[#F2E3C8] shadow-[0_6px_20px_rgba(28,26,23,0.12)] outline-none transition-all duration-300 hover:bg-[#30291F] hover:!text-[#F2E3C8] focus-visible:ring-2 focus-visible:ring-[#A8823C]"
              >
                <span>{t.viewAll}</span>

                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#D4AF6A]/25 bg-[#D4AF6A]/10 text-[#D4AF6A] transition-all duration-300 group-hover:bg-[#D4AF6A] group-hover:text-[#1C1A17]">
                  <FiArrowUpRight size={18} />
                </span>
              </Link>
            </div>
          </div>

          {/* ================= BOTTOM DECORATION ================= */}

          <div
            aria-hidden="true"
            className="mt-7 flex items-center justify-center gap-2.5 sm:mt-9"
          >
            <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#D4AF6A]/60 sm:w-24" />

            <span className="h-1 w-1 rotate-45 bg-[#D4AF6A]/50" />

            <span className="h-2 w-2 rotate-45 border border-[#A8823C] bg-[#D4AF6A]/20" />

            <span className="h-1 w-1 rotate-45 bg-[#D4AF6A]/50" />

            <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#D4AF6A]/60 sm:w-24" />
          </div>
        </div>
      </Container>
    </section>
  );
}