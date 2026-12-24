// import { motion } from "framer-motion";
// import ProductCard from "./ProductCard";
// import ProductSkeleton from "./ProductSkeleton";
// import EmptyState from "../common/EmptyState";
// import ErrorState from "../common/ErrorState";

// export default function ProductGrid({
//   products,
//   isLoading,
//   isError,
//   error,
//   onRetry,
// }) {
//   if (isLoading) {
//     return <ProductSkeleton count={6} />;
//   }

//   if (isError) {
//     return (
//       <div className="flex min-h-[50vh] items-center justify-center px-4">
//         <ErrorState message={error?.message} onRetry={onRetry} />
//       </div>
//     );
//   }

//   if (!products?.length) {
//     return (
//       <div className="flex min-h-[50vh] items-center justify-center px-4 sm:min-h-[80vh]">
//         <EmptyState
//           title="No Products Found"
//           description="We're adding more handcrafted Shivlings soon."
//         />
//       </div>
//     );
//   }

//   return (
//     <motion.div
//       initial={false}
//       whileInView="show"
//       viewport={{ once: true, amount: "some" }}
//       variants={{
//         hidden: {},
//         show: { transition: { staggerChildren: 0.05 } },
//       }}
//       className="grid grid-cols-1 gap-x-4 gap-y-8 sm:grid-cols-2 sm:gap-x-4 sm:gap-y-10 lg:grid-cols-3 xl:grid-cols-3"
//     >
//       {products.map((product) => (
//         <motion.div
//           key={product._id || product.id}
//           variants={{
//             hidden: { opacity: 0, y: 26 },
//             show: { opacity: 1, y: 0 },
//           }}
//           transition={{ duration: 0.45, ease: "easeOut" }}
//         >
//           <ProductCard product={product} />
//         </motion.div>
//       ))}
//     </motion.div>
//   );
// }

import { motion, useReducedMotion } from "framer-motion";
import { FiPackage, FiAlertCircle } from "react-icons/fi";
import { FaOm } from "react-icons/fa";

import ProductCard from "./ProductCard";
import ProductSkeleton from "./ProductSkeleton";
import EmptyState from "../common/EmptyState";
import ErrorState from "../common/ErrorState";

/* ================= GRID STYLES ================= */

const GRID_CLASS = `
  grid
  grid-cols-1
  items-stretch
  gap-4
  min-[480px]:grid-cols-2
  sm:gap-5
  lg:grid-cols-3
  lg:gap-6
`;

/* ================= STATE CONTAINER ================= */

function GridState({ children, Icon, isError = false }) {
  return (
    <div className="relative isolate flex min-h-[320px] w-full flex-col items-center justify-center overflow-hidden rounded-2xl border border-dashed border-[#D4AF6A]/30 bg-gradient-to-br from-white/80 via-[#FBF7EF] to-[#F5EDDF]/60 px-4 py-10 sm:min-h-[380px] sm:rounded-[24px] sm:px-6">

      {/* Background Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-20 -top-20 -z-10 h-64 w-64 rounded-full bg-[#D4AF6A]/10 blur-[100px]"
      />

      {/* Decorative Om */}
      <FaOm
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-12 -right-12 -z-10 rotate-[-12deg] text-[200px] text-[#A8823C]/[0.04]"
      />

      {/* State Icon */}
      <div
        className={`mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border text-3xl sm:h-20 sm:w-20 ${
          isError
            ? "border-red-200 bg-red-50 text-red-500"
            : "border-[#D4AF6A]/30 bg-[#D4AF6A]/10 text-[#A8823C]"
        }`}
      >
        <Icon aria-hidden="true" />
      </div>

      {/* Existing State Component */}
      <div className="relative w-full max-w-lg">
        {children}
      </div>

      {/* Decorative Divider */}
      <div
        aria-hidden="true"
        className="mt-6 flex items-center justify-center gap-2"
      >
        <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#D4AF6A]/60" />

        <span className="h-1.5 w-1.5 rotate-45 bg-[#D4AF6A]/70" />

        <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#D4AF6A]/60" />
      </div>
    </div>
  );
}

/* ================= PRODUCT GRID ================= */

export default function ProductGrid({
  products,
  isLoading,
  isError,
  error,
  onRetry,
}) {
  const reduceMotion = useReducedMotion();

  /* ================= ANIMATIONS ================= */

  const gridVariants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: reduceMotion ? 0 : 0.07,
      },
    },
  };

  const cardVariants = {
    hidden: {
      opacity: reduceMotion ? 1 : 0,
      y: reduceMotion ? 0 : 20,
      scale: reduceMotion ? 1 : 0.98,
    },
    show: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: reduceMotion ? 0 : 0.45,
        ease: "easeOut",
      },
    },
  };

  /* ================= LOADING ================= */

  if (isLoading) {
    return (
      <div
        className="w-full"
        aria-busy="true"
        aria-label="Loading products"
      >
        <ProductSkeleton count={6} />
      </div>
    );
  }

  /* ================= ERROR ================= */

  if (isError) {
    return (
      <GridState Icon={FiAlertCircle} isError>
        <ErrorState
          message={error?.message}
          onRetry={onRetry}
        />
      </GridState>
    );
  }

  /* ================= EMPTY STATE ================= */

  if (!products?.length) {
    return (
      <GridState Icon={FiPackage}>
        <EmptyState
          title="No Products Found"
          description="We're adding more handcrafted Shivlings soon."
        />
      </GridState>
    );
  }

  /* ================= PRODUCTS ================= */

  return (
    <motion.div
      initial="hidden"
      animate="show"
      variants={gridVariants}
      className={GRID_CLASS}
    >
      {products.map((product) => (
        <motion.div
          key={product._id || product.id}
          variants={cardVariants}
          whileHover={
            reduceMotion
              ? undefined
              : { y: -4 }
          }
          className="group/grid-card relative isolate flex h-full min-w-0 flex-col"
        >
          {/* Premium Card Frame */}
          <div className="relative isolate flex h-full min-w-0 flex-col rounded-2xl border border-[#D4AF6A]/20 bg-gradient-to-br from-white via-[#FFFCF7] to-[#F5EDDF]/70 p-1.5 shadow-[0_4px_20px_rgba(28,26,23,0.045)] transition-[border-color,box-shadow] duration-300 group-hover/grid-card:border-[#D4AF6A]/50 group-hover/grid-card:shadow-[0_14px_35px_rgba(28,26,23,0.10)] sm:rounded-[20px] sm:p-2">

            {/* Animated Gold Top Border */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-6 top-0 h-[2px] origin-center scale-x-0 rounded-full bg-gradient-to-r from-transparent via-[#D4AF6A] to-transparent transition-transform duration-500 group-hover/grid-card:scale-x-100"
            />

            {/* Subtle Hover Glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-5 -top-5 -z-10 h-28 w-28 rounded-full bg-[#D4AF6A]/15 opacity-0 blur-[45px] transition-opacity duration-500 group-hover/grid-card:opacity-100"
            />

            {/* Existing Product Card */}
            <div className="flex h-full min-w-0 flex-1 flex-col rounded-xl sm:rounded-2xl [&>*]:h-full [&>*]:w-full">
              <ProductCard product={product} />
            </div>
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
}