// import { Link } from "react-router-dom";
// import { SITE } from "../../config/constants";

// /**
//  * BrandLogo
//  * Inline SVG mark so the brand identity doesn't depend on an external
//  * image asset being present. Swap the <svg> below for a real logo file
//  * (e.g. `/logo.svg` in /public) whenever the client supplies one —
//  * every place that needs the logo imports this single component.
//  */
// export default function BrandLogo({ to = "/", size = "md", light = false }) {
//   const dims = size === "sm" ? "w-10 h-10" : size === "lg" ? "w-16 h-16" : "w-12 h-12";

//   const content = (
//     <div className="flex items-center gap-3 select-none group">
//       <div
//         className={`${dims} rounded-full flex items-center justify-center shrink-0 shadow-soft transition-transform group-hover:scale-105`}
//         style={{
//           background: "linear-gradient(135deg, #a8511f 0%, #8a4019 55%, #5c2c18 100%)",
//         }}
//       >
//         <span className="font-display text-gold-200 text-xl leading-none">ॐ</span>
//       </div>
//       <div>
//         <h2
//           className={`font-display font-bold leading-tight ${
//             size === "lg" ? "text-2xl" : "text-lg"
//           } ${light ? "text-white" : "text-brand-800"}`}
//         >
//           {SITE.shortName}
//         </h2>
//         <p className={`text-[11px] tracking-wide uppercase ${light ? "text-gold-200/80" : "text-gray-500"}`}>
//           {SITE.tagline}
//         </p>
//       </div>
//     </div>
//   );

//   if (!to) return content;
//   return <Link to={to}>{content}</Link>;
// }


// import { Link } from "react-router-dom";
// import { SITE } from "../../config/constants";

// export default function BrandLogo({
//   to = "/",
//   size = "md",
//   light = false,
// }) {
//   const iconSize =
//     size === "sm"
//       ? "w-12 h-12"
//       : size === "lg"
//       ? "w-16 h-16"
//       : "w-14 h-14";

//   const titleSize =
//     size === "sm"
//       ? "text-lg"
//       : size === "lg"
//       ? "text-3xl"
//       : "text-xl";

//   const content = (
//     <div className="group flex items-center gap-3 cursor-pointer select-none">
//       {/* Logo */}
//       <div className="relative">
//         {/* Glow */}
//         <div className="absolute inset-0 rounded-full bg-orange-500/30 blur-xl group-hover:blur-2xl transition-all duration-500" />

//         {/* Ring */}
//         <div
//           className={`${iconSize} relative rounded-full p-[2px] bg-[#c29c54] shadow-xl transition-all duration-500 group-hover:scale-110 group-hover:rotate-6`}
//         >
//           {/* Inner Circle */}
//           <div className="flex h-full w-full items-center justify-center rounded-full bg-slate-950">
//             <span className="text-2xl text-orange-300 drop-shadow-md">
//               ॐ
//             </span>
//              {/* <img
//     src="/namdev-logo.png"
//     alt="Namdev Narmadeshwar Shivling Art"
//     className="h-full w-full object-contain"
//   /> */}
//           </div>
//         </div>
//       </div>

//       {/* Text */}
//       <div className="min-w-0 leading-tight">
//         <h2
//           className={`whitespace-nowrap text-sm sm:text-lg lg:text-xl font-extrabold tracking-wide transition-colors ${
//             light ? "text-white" : "text-slate-900"
//           }`}
//         >
//           <span className="bg-[#c29c54] bg-clip-text text-transparent">
//             {SITE.shortName}
//           </span>
//         </h2>

//         <p
//           className={`whitespace-nowrap text-[8px] sm:text-[10px] lg:text-xs uppercase tracking-[0.35em] ${
//             light ? "text-gray-300" : "text-gray-500"
//           }`}
//         >
//           {SITE.title}
//         </p>
//       </div>
//     </div>
//   );

//   return to ? <Link to={to}>{content}</Link> : content;
// }


// import { Link } from "react-router-dom";
// import { SITE } from "../../config/constants";

// /* ================= SIZE CONFIGURATION ================= */

// const SIZE_CONFIG = {
//   sm: {
//     icon: "h-10 w-10 sm:h-11 sm:w-11",
//     om: "text-xl sm:text-2xl",
//     title: "text-sm sm:text-base",
//     subtitle: "text-[7px] sm:text-[8px]",
//     gap: "gap-2",
//   },

//   md: {
//     icon: "h-11 w-11 sm:h-14 sm:w-14",
//     om: "text-2xl sm:text-3xl",
//     title: "text-base sm:text-xl lg:text-2xl",
//     subtitle: "text-[8px] sm:text-[10px]",
//     gap: "gap-2.5 sm:gap-3",
//   },

//   lg: {
//     icon: "h-14 w-14 sm:h-[68px] sm:w-[68px]",
//     om: "text-3xl sm:text-4xl",
//     title: "text-xl sm:text-2xl lg:text-3xl",
//     subtitle: "text-[9px] sm:text-[11px]",
//     gap: "gap-3 sm:gap-4",
//   },
// };

// /* ================= BRAND LOGO ================= */

// export default function BrandLogo({
//   to = "/",
//   size = "md",
//   light = false,
// }) {
//   const config = SIZE_CONFIG[size] || SIZE_CONFIG.md;

//   const content = (
//     <div
//       className={`group/brand inline-flex max-w-full select-none items-center ${config.gap}`}
//     >
//       {/* ================= BRAND ICON ================= */}

//       <div className="relative isolate shrink-0">

//         {/* Soft Golden Glow */}
//         <div
//           aria-hidden="true"
//           className={`pointer-events-none absolute -inset-1.5 -z-10 rounded-full blur-xl transition-all duration-500 ${
//             light
//               ? "bg-[#D4AF6A]/15"
//               : "bg-[#C29C54]/20"
//           } group-hover/brand:bg-[#D4AF6A]/30 group-hover/brand:blur-2xl`}
//         />

//         {/* Outer Golden Ring */}
//         <div
//           className={`relative flex items-center justify-center rounded-full bg-gradient-to-br from-[#F2DEAE] via-[#C29C54] to-[#8B642B] p-[2px] shadow-[0_4px_14px_rgba(168,130,60,0.22)] transition-transform duration-500 motion-safe:group-hover/brand:scale-105 ${config.icon}`}
//         >

//           {/* Dark Inner Circle */}
//           <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-[#30291F] via-[#1C1A17] to-[#100E0B]">

//             {/* Inner Decorative Ring */}
//             <div
//               aria-hidden="true"
//               className="pointer-events-none absolute inset-[3px] rounded-full border border-[#D4AF6A]/30"
//             />

//             {/* Inner Glow */}
//             <div
//               aria-hidden="true"
//               className="pointer-events-none absolute left-1/2 top-0 h-8 w-8 -translate-x-1/2 rounded-full bg-[#D4AF6A]/20 blur-lg"
//             />

//             {/* Om Symbol */}
//             <span
//               aria-hidden="true"
//               className={`relative flex items-center justify-center font-medium leading-none text-[#E6CA91] drop-shadow-[0_2px_6px_rgba(212,175,106,0.35)] transition-transform duration-500 motion-safe:group-hover/brand:scale-110 ${config.om}`}
//             >
//               ॐ
//             </span>
//           </div>

//           {/* Decorative Gold Diamond */}
//           <span
//             aria-hidden="true"
//             className="absolute -bottom-0.5 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rotate-45 rounded-[1px] bg-[#D4AF6A] shadow-sm"
//           />
//         </div>
//       </div>

//       {/* ================= BRAND TYPOGRAPHY ================= */}

//       <div className="min-w-0 flex-1">

//         {/* Brand Name */}
//         <span
//           className={`block whitespace-nowrap font-extrabold leading-tight tracking-[0.06em] transition-colors duration-300 ${config.title} ${
//             light
//               ? "text-[#E6CA91]"
//               : "text-[#A8823C]"
//           }`}
//         >
//           {SITE.shortName}
//         </span>

//         {/* Decorative Brand Divider */}
//         <div
//           aria-hidden="true"
//           className="my-1 flex max-w-[180px] items-center gap-1"
//         >
//           <span
//             className={`h-px flex-1 bg-gradient-to-r ${
//               light
//                 ? "from-[#D4AF6A]/70"
//                 : "from-[#A8823C]/60"
//             } to-transparent`}
//           />

//           <span className="h-[3px] w-[3px] shrink-0 rotate-45 bg-[#C29C54]" />

//           <span
//             className={`h-px w-4 bg-gradient-to-l ${
//               light
//                 ? "from-[#D4AF6A]/50"
//                 : "from-[#A8823C]/40"
//             } to-transparent`}
//           />
//         </div>

//         {/* Brand Subtitle */}
//         <span
//           className={`block break-words font-semibold uppercase leading-relaxed tracking-[0.12em] sm:tracking-[0.20em] ${config.subtitle} ${
//             light
//               ? "text-[#D1C3AB]"
//               : "text-[#6B6459]"
//           }`}
//         >
//           {SITE.title}
//         </span>
//       </div>
//     </div>
//   );

//   return to ? (
//     <Link
//       to={to}
//       aria-label={SITE.name}
//       className="inline-flex max-w-full min-w-0 rounded-lg no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF6A] focus-visible:ring-offset-4"
//     >
//       {content}
//     </Link>
//   ) : (
//     content
//   );
// }



import { Link } from "react-router-dom";
import { SITE } from "../../config/constants";

const SIZE_CONFIG = {
  sm: {
    icon: "h-9 w-9 sm:h-11 sm:w-11",
    om: "text-xl sm:text-2xl",
    title: "text-[11px] sm:text-sm",
    subtitle: "text-[7px] sm:text-[9px]",
    gap: "gap-2",
  },

  md: {
    icon: "h-10 w-10 sm:h-12 sm:w-12 xl:h-14 xl:w-14",
    om: "text-xl sm:text-2xl xl:text-3xl",
    title: "text-sm sm:text-base xl:text-xl",
    subtitle: "text-[8px] sm:text-[10px]",
    gap: "gap-2 sm:gap-3",
  },

  lg: {
    icon: "h-12 w-12 sm:h-14 sm:w-14 lg:h-16 lg:w-16",
    om: "text-2xl sm:text-3xl",
    title: "text-base sm:text-lg lg:text-2xl",
    subtitle: "text-[9px] sm:text-[11px]",
    gap: "gap-2.5 sm:gap-3",
  },
};

export default function BrandLogo({
  to = "/",
  size = "md",
  light = false,
  className = "",
}) {
  const config = SIZE_CONFIG[size] || SIZE_CONFIG.md;

  const content = (
    <div
      className={`group/brand flex w-full min-w-0 max-w-full select-none items-center ${config.gap}`}
    >
      {/* ================= LOGO ICON ================= */}

      <div className="relative isolate shrink-0">

        {/* Golden Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-1.5 -z-10 rounded-full bg-[#D4AF6A]/15 blur-xl transition-all duration-500 group-hover/brand:bg-[#D4AF6A]/25"
        />

        {/* Outer Golden Ring */}
        <div
          className={`relative flex shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#F2DEAE] via-[#C29C54] to-[#8B642B] p-[2px] shadow-[0_4px_14px_rgba(168,130,60,0.22)] transition-transform duration-500 motion-safe:group-hover/brand:scale-105 ${config.icon}`}
        >
          {/* Inner Circle */}
          <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-[#30291F] via-[#1C1A17] to-[#100E0B]">

            {/* Decorative Ring */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-[3px] rounded-full border border-[#D4AF6A]/30"
            />

            {/* Inner Glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-0 h-8 w-8 -translate-x-1/2 rounded-full bg-[#D4AF6A]/20 blur-lg"
            />

            {/* Om Symbol */}
            <span
              aria-hidden="true"
              className={`relative flex items-center justify-center font-medium leading-none text-[#E6CA91] drop-shadow-[0_2px_6px_rgba(212,175,106,0.35)] ${config.om}`}
            >
              ॐ
            </span>
          </div>

          {/* Bottom Diamond */}
          <span
            aria-hidden="true"
            className="absolute -bottom-0.5 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rotate-45 rounded-[1px] bg-[#D4AF6A]"
          />
        </div>
      </div>

      {/* ================= BRAND TEXT ================= */}

      <div className="min-w-0 flex-1">

        {/* Brand Name */}
        <span
          className={`block max-w-full whitespace-normal break-words font-extrabold leading-[1.2] tracking-[0.025em] [overflow-wrap:anywhere] ${config.title} ${
            light
              ? "text-[#E6CA91]"
              : "text-[#A8823C]"
          }`}
        >
          {SITE.shortName}
        </span>

        {/* Decorative Divider */}
        <div
          aria-hidden="true"
          className="my-1 flex w-full max-w-[160px] items-center gap-1"
        >
          <span
            className={`h-px min-w-0 flex-1 bg-gradient-to-r ${
              light
                ? "from-[#D4AF6A]/70"
                : "from-[#A8823C]/60"
            } to-transparent`}
          />

          <span className="h-[3px] w-[3px] shrink-0 rotate-45 bg-[#C29C54]" />

          <span className="h-px w-4 shrink-0 bg-gradient-to-l from-[#D4AF6A]/40 to-transparent" />
        </div>

        {/* Brand Subtitle */}
        <span
          className={`block max-w-full whitespace-normal break-words font-semibold uppercase leading-relaxed tracking-[0.12em] [overflow-wrap:anywhere] sm:tracking-[0.18em] ${config.subtitle} ${
            light
              ? "text-[#D1C3AB]"
              : "text-[#6B6459]"
          }`}
        >
          {SITE.title}
        </span>
      </div>
    </div>
  );

  return to ? (
    <Link
      to={to}
      aria-label={SITE.name}
      className={`inline-flex min-w-0 max-w-full rounded-lg no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF6A] ${className}`}
    >
      {content}
    </Link>
  ) : (
    <div className={`min-w-0 max-w-full ${className}`}>
      {content}
    </div>
  );
}