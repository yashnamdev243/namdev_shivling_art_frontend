// import { useEffect, useMemo, useState } from "react";
// import { useParams, useSearchParams } from "react-router-dom";
// import { Pagination } from "antd";

// import Seo from "../../components/common/Seo";
// import ProductSearch from "../../components/cards/ProductSearch";
// import ProductFilter from "../../components/cards/ProductFilter";
// import ProductGrid from "../../components/cards/ProductGrid";

// import { useProducts } from "../../hooks/useProducts";
// import { useCategories } from "../../hooks/useCategories";
// import { useDebounce } from "../../hooks/useDebounce";

// import { PAGE_SIZE } from "../../config/constants";
// import {
//   PRODUCTS_PAGE_CONTENT,
//   SEO_CONTENT,
// } from "../../config/content";

// import { useContent } from "../../context/LanguageContext";
// import { slugify } from "../../utils/seo";
// import { extractList } from "../../utils/fileUrl";

// export default function Products() {
//   const { slug } = useParams();
//   const [searchParams, setSearchParams] =
//     useSearchParams();

//   const [search, setSearch] = useState(
//     searchParams.get("q") || ""
//   );

//   const [category, setCategory] = useState(
//     searchParams.get("category") || ""
//   );

//   const [sort, setSort] = useState(
//     searchParams.get("sort") || "-createdAt"
//   );

//   const [page, setPage] = useState(
//     Number(searchParams.get("page")) || 1
//   );

//   const t = useContent(PRODUCTS_PAGE_CONTENT);
//   const seo = useContent(SEO_CONTENT.products);

//   const debouncedSearch = useDebounce(search, 400);

//   useEffect(() => {
//     const next = new URLSearchParams();

//     if (debouncedSearch) {
//       next.set("q", debouncedSearch);
//     }

//     if (category) {
//       next.set("category", category);
//     }

//     if (sort && sort !== "-createdAt") {
//       next.set("sort", sort);
//     }

//     if (page > 1) {
//       next.set("page", String(page));
//     }

//     if (next.toString() !== searchParams.toString()) {
//       setSearchParams(next, {
//         replace: true,
//       });
//     }
//   }, [
//     debouncedSearch,
//     category,
//     sort,
//     page,
//     searchParams,
//     setSearchParams,
//   ]);

//   const filters = useMemo(
//     () => ({
//       page,
//       limit: PAGE_SIZE,
//       search:
//         debouncedSearch || undefined,
//       category:
//         category || undefined,
//       sort,
//     }),
//     [
//       page,
//       debouncedSearch,
//       category,
//       sort,
//     ]
//   );

//   const {
//     data,
//     isLoading,
//     isError,
//     error,
//     refetch,
//   } = useProducts(filters);

//   const {
//     data: categoryData,
//   } = useCategories();

//   const products = extractList(data, ["products"]);

//   const total =
//     data?.total ??
//     products.length;

//   const categories = extractList(categoryData, ["categories"]);

//   useEffect(() => {
//     if (!slug || !categories.length) return;
//     const matched = categories.find((item) => {
//       const value = item.slug || item.name || item;
//       return slugify(value) === slug;
//     });
//     if (matched) {
//       setCategory(matched.name || matched);
//       setPage(1);
//     }
//   }, [slug, categories]);

//   function handleCategoryChange(value) {
//     setCategory(value);
//     setPage(1);
//   }

//   const seoNode = (
//     <Seo
//       title={seo.title}
//       description={seo.description}
//       keywords={seo.keywords}
//       path={slug ? `/categories/${slug}` : "/products"}
//       schema={{
//         "@context": "https://schema.org",
//         "@type": "CollectionPage",
//         name: slug ? category : seo.title,
//         description: seo.description,
//       }}
//     />
//   );

//   return (
//     <>
//       {seoNode}

//       <section className="relative overflow-hidden bg-gradient-to-b from-[#FBF7EF] via-white to-white px-4 py-12 sm:px-6 sm:py-16 md:py-24 lg:px-8 lg:py-28 mt-8 sm:mt-0">
//         {/* Background Glow */}
//         <div className="pointer-events-none absolute left-0 top-0 h-56 w-56 rounded-full bg-[#D4AF6A]/[0.07] blur-[100px] sm:h-80 sm:w-80 sm:blur-[130px]" />
//         <div className="pointer-events-none absolute bottom-0 right-0 h-56 w-56 rounded-full bg-[#C9A227]/[0.06] blur-[100px] sm:h-80 sm:w-80 sm:blur-[130px]" />

//         <div className="container mx-auto max-w-7xl px-0 sm:px-5">

//           {/* Heading */}
//           <div className="mb-12 text-center sm:mb-14">
//             <span className="inline-flex items-center gap-2 rounded-full border border-[#D4AF6A]/25 bg-[#A8823C]/[0.05] px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#A8823C] sm:px-5 sm:text-sm">
//               {t.badge}
//             </span>

//             <h1 className="mt-5 text-3xl font-bold text-[#1C1A17] sm:mt-6 sm:text-4xl md:text-6xl">
//               {t.title}
//             </h1>
//           </div>

//           {/* Search + Filter — Luxury Collection Toolbar */}
//           <div className="flex flex-col gap-5 rounded-sm border border-[#1C1A17]/[0.06] bg-white p-4 shadow-[0_4px_20px_rgba(28,26,23,0.05)] sm:gap-6 sm:rounded-md sm:p-6 lg:flex-row lg:items-center lg:justify-between">

//             <div className="flex-1">
//               <ProductSearch
//                 value={search}
//                 onChange={(value) => {
//                   setSearch(value);
//                   setPage(1);
//                 }}
//               />
//             </div>

//             <div className="w-full lg:w-[320px]">
//               <ProductFilter
//                 categories={categories}
//                 category={category}
//                 onCategoryChange={
//                   handleCategoryChange
//                 }
//                 sort={sort}
//                 onSortChange={(value) => {
//                   setSort(value);
//                   setPage(1);
//                 }}
//               />
//             </div>

//           </div>

//           {/* Products */}
//           <div className="mt-8 sm:mt-10">
//             <ProductGrid
//               products={products}
//               isLoading={isLoading}
//               isError={isError}
//               error={error}
//               onRetry={refetch}
//             />
//           </div>

//           {/* Pagination */}
//           {!isLoading &&
//             total > PAGE_SIZE && (
//               <div className="mt-10 flex justify-center sm:mt-12 [&_.ant-pagination-item-active]:!border-[#1C1A17] [&_.ant-pagination-item-active]:!bg-[#1C1A17] [&_.ant-pagination-item-active_a]:!text-[#F2E3C8] [&_.ant-pagination-item:hover]:!border-[#A8823C]/50">
//                 <Pagination
//                   current={page}
//                   pageSize={PAGE_SIZE}
//                   total={total}
//                   onChange={(p) => {
//                     setPage(p);

//                     window.scrollTo({
//                       top: 0,
//                       behavior: "smooth",
//                     });
//                   }}
//                   showSizeChanger={false}
//                 />
//               </div>
//             )}

//         </div>
//       </section>
//     </>
//   );
// }


import { useEffect, useMemo, useState } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import { Pagination } from "antd";
import { motion } from "framer-motion";

import {
  FiGrid,
  FiSearch,
  FiSliders,
  FiX,
  FiRefreshCw,
  FiLayers,
} from "react-icons/fi";

import { FaOm } from "react-icons/fa";

import Seo from "../../components/common/Seo";
import ProductSearch from "../../components/cards/ProductSearch";
import ProductFilter from "../../components/cards/ProductFilter";
import ProductGrid from "../../components/cards/ProductGrid";

import { useProducts } from "../../hooks/useProducts";
import { useCategories } from "../../hooks/useCategories";
import { useDebounce } from "../../hooks/useDebounce";

import { PAGE_SIZE } from "../../config/constants";

import {
  PRODUCTS_PAGE_CONTENT,
  SEO_CONTENT,
} from "../../config/content";

import { useContent } from "../../context/LanguageContext";
import { slugify } from "../../utils/seo";
import { extractList } from "../../utils/fileUrl";

/* ================= ANIMATIONS ================= */

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      ease: "easeOut",
    },
  },
};

/* ================= FILTER CHIP ================= */

function FilterChip({ children, Icon, onRemove }) {
  return (
    <div className="inline-flex max-w-full items-center gap-2 rounded-lg border border-[#D4AF6A]/30 bg-[#D4AF6A]/10 py-1.5 pl-3 pr-1.5 text-xs font-medium text-[#8B642B] sm:text-sm">
      {Icon && (
        <Icon
          className="shrink-0 text-sm"
          aria-hidden="true"
        />
      )}

      <span className="min-w-0 break-all">
        {children}
      </span>

      {onRemove && (
        <button
          type="button"
          onClick={onRemove}
          aria-label={`Remove filter: ${children}`}
          className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md transition-colors hover:bg-[#A8823C] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A8823C]"
        >
          <FiX size={14} />
        </button>
      )}
    </div>
  );
}

/* ================= PRODUCTS PAGE ================= */

export default function Products() {
  const { slug } = useParams();

  const [searchParams, setSearchParams] =
    useSearchParams();

  const [search, setSearch] = useState(
    searchParams.get("q") || ""
  );

  const [category, setCategory] = useState(
    searchParams.get("category") || ""
  );

  const [sort, setSort] = useState(
    searchParams.get("sort") || "-createdAt"
  );

  const [page, setPage] = useState(
    Number(searchParams.get("page")) || 1
  );

  const t = useContent(PRODUCTS_PAGE_CONTENT);
  const seo = useContent(SEO_CONTENT.products);

  const debouncedSearch = useDebounce(search, 400);

  /* ================= URL PARAMETERS ================= */

  useEffect(() => {
    const next = new URLSearchParams();

    if (debouncedSearch) {
      next.set("q", debouncedSearch);
    }

    if (category) {
      next.set("category", category);
    }

    if (sort && sort !== "-createdAt") {
      next.set("sort", sort);
    }

    if (page > 1) {
      next.set("page", String(page));
    }

    if (next.toString() !== searchParams.toString()) {
      setSearchParams(next, {
        replace: true,
      });
    }
  }, [
    debouncedSearch,
    category,
    sort,
    page,
    searchParams,
    setSearchParams,
  ]);

  /* ================= API FILTERS ================= */

  const filters = useMemo(
    () => ({
      page,
      limit: PAGE_SIZE,
      search: debouncedSearch || undefined,
      category: category || undefined,
      sort,
    }),
    [page, debouncedSearch, category, sort]
  );

  /* ================= EXISTING API ================= */

  const {
    data,
    isLoading,
    isError,
    error,
    refetch,
  } = useProducts(filters);

  const { data: categoryData } = useCategories();

  const products = useMemo(
    () => extractList(data, ["products"]),
    [data]
  );

  const categories = useMemo(
    () => extractList(categoryData, ["categories"]),
    [categoryData]
  );

  const total = data?.total ?? products.length;

  /* ================= CATEGORY ROUTING ================= */

  useEffect(() => {
    if (!slug || !categories.length) return;

    const matched = categories.find((item) => {
      const value = item.slug || item.name || item;

      return slugify(value) === slug;
    });

    if (matched) {
      setCategory(matched.name || matched);
      setPage(1);
    }
  }, [slug, categories]);

  /* ================= EVENT HANDLERS ================= */

  function handleCategoryChange(value) {
    setCategory(value);
    setPage(1);
  }

  function handleSearchChange(value) {
    setSearch(value);
    setPage(1);
  }

  function handleSortChange(value) {
    setSort(value);
    setPage(1);
  }

  function handlePageChange(nextPage) {
    setPage(nextPage);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  function handleClearFilters() {
    setSearch("");

    // Preserve the selected category on category-specific routes.
    if (!slug) {
      setCategory("");
    }

    setSort("-createdAt");
    setPage(1);
  }

  /* ================= DERIVED VALUES ================= */

  const hasActiveFilters = Boolean(
    search ||
      (!slug && category) ||
      sort !== "-createdAt"
  );

  const totalPages = Math.max(
    1,
    Math.ceil(total / PAGE_SIZE)
  );

  const firstProduct =
    total > 0 ? (page - 1) * PAGE_SIZE + 1 : 0;

  const lastProduct = Math.min(
    page * PAGE_SIZE,
    total
  );

  /* ================= SEO ================= */

  const seoNode = (
    <Seo
      title={seo.title}
      description={seo.description}
      keywords={seo.keywords}
      path={slug ? `/categories/${slug}` : "/products"}
      schema={{
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: slug ? category : seo.title,
        description: seo.description,
      }}
    />
  );

  return (
    <>
      {seoNode}

      <section className="relative isolate min-h-screen overflow-hidden bg-gradient-to-b from-[#FBF7EF] via-[#FFFCF7] to-[#F5EDDF] px-3 py-6 sm:px-6 sm:py-10 lg:px-8 lg:py-14">

        {/* ================= AMBIENT BACKGROUND ================= */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
        >
          <div className="absolute -left-40 top-0 h-96 w-96 rounded-full bg-[#D4AF6A]/10 blur-[130px]" />

          <div className="absolute -right-40 top-1/3 h-96 w-96 rounded-full bg-[#A8823C]/[0.07] blur-[140px]" />

          <div className="absolute -left-40 bottom-0 h-96 w-96 rounded-full bg-[#D4AF6A]/10 blur-[130px]" />
        </div>

        <div className="relative mx-auto max-w-7xl">

          {/* ================= COLLECTION HERO ================= */}

          <motion.header
            initial="hidden"
            animate="show"
            variants={fadeUp}
            className="relative isolate overflow-hidden rounded-2xl border border-[#D4AF6A]/25 bg-gradient-to-br from-white/80 via-[#FBF7EF] to-[#EDE1CA]/70 px-5 py-9 text-center sm:rounded-[28px] sm:px-10 sm:py-12 lg:py-14"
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

            {/* Collection Badge */}
            <span className="inline-flex items-center gap-2 rounded-full border border-[#D4AF6A]/30 bg-[#D4AF6A]/10 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#A8823C] sm:px-5 sm:text-xs">
              <FaOm
                className="text-sm"
                aria-hidden="true"
              />

              {t.badge}
            </span>

            {/* Page Title */}
            <h1 className="mx-auto mt-5 max-w-5xl break-words text-3xl font-bold leading-tight tracking-tight text-[#1C1A17] sm:mt-6 sm:text-5xl lg:text-6xl">
              {t.title}
            </h1>

            {/* Category Name */}
            {category && (
              <p className="mt-3 break-words text-sm font-medium text-[#A8823C] sm:text-lg">
                {category}
              </p>
            )}

            {/* Gold Divider */}
            <div
              aria-hidden="true"
              className="mt-5 flex items-center justify-center gap-2.5 sm:mt-6"
            >
              <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#D4AF6A]" />

              <span className="h-2 w-2 rotate-45 border border-[#A8823C] bg-[#D4AF6A]/20" />

              <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#D4AF6A]" />
            </div>

            {/* Total Products */}
            {!isLoading && !isError && (
              <div className="mt-5 inline-flex items-center gap-2.5 rounded-xl border border-[#D4AF6A]/25 bg-white/70 px-4 py-2.5 shadow-sm backdrop-blur-sm">
                <FiLayers className="text-lg text-[#A8823C]" />

                <span className="text-base font-bold text-[#1C1A17]">
                  {total}
                </span>

                <span className="text-xs font-medium text-[#6B6459] sm:text-sm">
                  Products
                </span>
              </div>
            )}
          </motion.header>

          {/* ================= SEARCH & FILTER WORKSPACE ================= */}

          <motion.div
            initial="hidden"
            animate="show"
            variants={fadeUp}
            className="mt-5 min-w-0 overflow-hidden rounded-2xl border border-[#D4AF6A]/25 bg-white/85 shadow-[0_8px_30px_rgba(28,26,23,0.05)] sm:mt-7 sm:rounded-[24px]"
          >
            {/* Toolbar Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#D4AF6A]/15 bg-gradient-to-r from-[#FBF7EF] to-[#F5EDDF]/60 px-4 py-3.5 sm:px-6 sm:py-4">

              <div className="flex min-w-0 items-center gap-3">

                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#D4AF6A]/25 bg-[#D4AF6A]/10 text-lg text-[#A8823C]">
                  <FiSliders aria-hidden="true" />
                </div>

                <div className="min-w-0">
                  <h2 className="text-sm font-semibold text-[#1C1A17] sm:text-base">
                    Explore Collection
                  </h2>

                  <p className="mt-0.5 text-[11px] text-[#8A8377] sm:text-xs">
                    Find your perfect Shivling
                  </p>
                </div>
              </div>

              {/* Clear Filters */}
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={handleClearFilters}
                  className="group inline-flex items-center gap-2 rounded-lg border border-[#D4AF6A]/25 bg-white/80 px-3 py-2 text-xs font-medium text-[#A8823C] transition-all duration-300 hover:border-[#A8823C] hover:bg-[#FBF7EF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A8823C]"
                >
                  <FiRefreshCw className="transition-transform duration-500 group-hover:-rotate-180" />

                  Clear Filters
                </button>
              )}
            </div>

            {/* Search & Filters */}
            <div className="grid min-w-0 grid-cols-1 gap-4 p-4 sm:p-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,380px)] lg:items-center">

              {/* Product Search */}
              <div className="min-w-0 [&_.ant-input-affix-wrapper]:!min-h-[46px] [&_.ant-input-affix-wrapper]:!rounded-xl [&_.ant-input-affix-wrapper]:!border-[#D4AF6A]/30 [&_.ant-input-affix-wrapper]:!bg-[#FBF7EF]/70 [&_.ant-input-affix-wrapper]:!shadow-none [&_.ant-input]:!bg-transparent">
                <ProductSearch
                  value={search}
                  onChange={handleSearchChange}
                />
              </div>

              {/* Product Filter */}
              <div className="min-w-0 [&_.ant-select]:!max-w-full [&_.ant-select-selector]:!rounded-xl [&_.ant-select-selector]:!border-[#D4AF6A]/30 [&_.ant-select-selector]:!bg-[#FBF7EF]/70 [&_.ant-select-selector]:!shadow-none">
                <ProductFilter
                  categories={categories}
                  category={category}
                  onCategoryChange={handleCategoryChange}
                  sort={sort}
                  onSortChange={handleSortChange}
                />
              </div>
            </div>

            {/* ================= ACTIVE FILTERS ================= */}

            {(search || category || sort !== "-createdAt") && (
              <div className="flex flex-wrap items-center gap-2.5 border-t border-[#D4AF6A]/15 bg-[#FBF7EF]/50 px-4 py-3 sm:px-6 sm:py-4">

                <span className="mr-1 text-xs font-semibold text-[#6B6459]">
                  Active Filters:
                </span>

                {/* Search Filter */}
                {search && (
                  <FilterChip
                    Icon={FiSearch}
                    onRemove={() => handleSearchChange("")}
                  >
                    {search}
                  </FilterChip>
                )}

                {/* Category Filter */}
                {category && (
                  <FilterChip
                    Icon={FiLayers}
                    onRemove={
                      slug
                        ? undefined
                        : () => handleCategoryChange("")
                    }
                  >
                    {category}
                  </FilterChip>
                )}

                {/* Sorting Filter */}
                {sort !== "-createdAt" && (
                  <FilterChip
                    Icon={FiSliders}
                    onRemove={() =>
                      handleSortChange("-createdAt")
                    }
                  >
                    Custom Sort
                  </FilterChip>
                )}
              </div>
            )}
          </motion.div>

          {/* ================= COLLECTION INFORMATION ================= */}

          <div className="mb-4 mt-7 flex flex-wrap items-center justify-between gap-3 border-b border-[#D4AF6A]/25 pb-4 sm:mb-6 sm:mt-9">

            <div className="flex min-w-0 items-center gap-3">

              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#D4AF6A]/25 bg-[#D4AF6A]/10 text-lg text-[#A8823C] sm:h-12 sm:w-12 sm:text-xl">
                <FiGrid aria-hidden="true" />
              </div>

              <div className="min-w-0">
                <h2 className="break-words text-sm font-semibold text-[#1C1A17] sm:text-lg">
                  {category || t.title}
                </h2>

                {!isLoading && !isError && (
                  <p className="mt-0.5 text-[11px] text-[#8A8377] sm:text-xs">
                    Showing {firstProduct}–{lastProduct} of{" "}
                    {total} products
                  </p>
                )}
              </div>
            </div>

            {/* Current Page */}
            {!isLoading && !isError && total > 0 && (
              <div className="flex items-center gap-2 rounded-lg border border-[#D4AF6A]/20 bg-white/60 px-3 py-2 text-xs font-medium text-[#6B6459]">
                Page

                <span className="font-bold text-[#A8823C]">
                  {String(page).padStart(2, "0")}
                </span>

                <span className="text-[#D4AF6A]">
                  /
                </span>

                <span>
                  {String(totalPages).padStart(2, "0")}
                </span>
              </div>
            )}
          </div>

          {/* ================= PRODUCT COLLECTION ================= */}

          <motion.div
            initial="hidden"
            animate="show"
            variants={fadeUp}
            className="min-w-0 rounded-2xl border border-[#D4AF6A]/15 bg-white/45 p-2 shadow-[0_4px_20px_rgba(28,26,23,0.025)] sm:p-4 lg:rounded-[24px] lg:p-5"
          >
            <ProductGrid
              products={products}
              isLoading={isLoading}
              isError={isError}
              error={error}
              onRetry={refetch}
            />
          </motion.div>

          {/* ================= PAGINATION ================= */}

          {!isLoading &&
            !isError &&
            total > PAGE_SIZE && (
              <div className="mt-6 rounded-2xl border border-[#D4AF6A]/20 bg-white/70 px-3 py-5 shadow-[0_4px_20px_rgba(28,26,23,0.03)] sm:mt-8 sm:px-6 sm:py-6">

                <div className="flex flex-col items-center justify-between gap-4 md:flex-row">

                  {/* Pagination Summary */}
                  <p className="text-xs font-medium text-[#6B6459] sm:text-sm">
                    Showing{" "}

                    <span className="font-semibold text-[#1C1A17]">
                      {firstProduct}–{lastProduct}
                    </span>{" "}

                    of{" "}

                    <span className="font-semibold text-[#A8823C]">
                      {total}
                    </span>{" "}

                    products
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
                      current={page}
                      pageSize={PAGE_SIZE}
                      total={total}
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
        </div>
      </section>
    </>
  );
}