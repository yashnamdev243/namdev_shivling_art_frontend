// import {
//   FaTruck,
//   FaGift,
//   FaOm,
//   FaRulerVertical,
//   FaRulerCombined
// } from "react-icons/fa";

// import { GiStonePile } from "react-icons/gi";

// import { ANNOUNCEMENT_CONTENT } from "../../config/content";
// import { useContent } from "../../context/LanguageContext";
// import { SITE } from "../../config/constants";

// export default function AnnouncementBar() {
//   const t = useContent(ANNOUNCEMENT_CONTENT);

//   const icons = [
//     FaTruck,
//     FaGift,
//     FaOm,
//     FaRulerVertical,  
//     FaRulerCombined, 
//     GiStonePile,
//   ];

//   // Safety check
//   const announcements = Array.isArray(t) ? t : [];

//   if (!announcements.length) {
//     return null;
//   }

//   return (
//     <div className="h-10 overflow-hidden border-b border-[#D4AF6A]/[0.12] bg-[#1C1A17] text-[#F2E3C8]">
//       <div className="animate-marquee flex h-full items-center whitespace-nowrap">
//         {[...announcements, ...announcements].map((item, index) => {
//           const originalIndex = index % announcements.length;
//           const Icon = icons[originalIndex % icons.length];
//           const text = item === "CONTACT_PHONE" ? SITE.phone : item;

//           return (
//             <div
//               key={`${item}-${index}`}
//               className="flex items-center gap-2 px-4 text-[13px] font-medium tracking-tight sm:px-6 sm:text-sm"
//             >
//               <Icon className="text-[13px] text-[#D4AF6A] sm:text-sm" aria-hidden="true" />
//               <span>{text}</span>
//               <span className="ml-4 select-none text-[#D4AF6A]/40 sm:ml-6" aria-hidden="true">
//                 ✦
//               </span>
//             </div>
//           );
//         })}
//       </div>
//     </div>
//   );
// }



import {
  FaTruck,
  FaGift,
  FaOm,
  FaRulerVertical,
  FaRulerCombined,
} from "react-icons/fa";

import { GiStonePile } from "react-icons/gi";

import { ANNOUNCEMENT_CONTENT } from "../../config/content";
import { useContent } from "../../context/LanguageContext";
import { SITE } from "../../config/constants";

/* ================= ANNOUNCEMENT ICONS ================= */

const ANNOUNCEMENT_ICONS = [
  FaTruck,
  FaGift,
  FaOm,
  FaRulerVertical,
  FaRulerCombined,
  GiStonePile,
];

/* ================= ANNOUNCEMENT ITEM ================= */

function AnnouncementItem({ text, Icon }) {
  return (
    <div className="group/item flex shrink-0 items-center gap-2.5 px-4 sm:gap-3 sm:px-6 lg:px-8">

      {/* Golden Icon */}
      <span className="relative flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#D4AF6A]/20 bg-gradient-to-br from-[#D4AF6A]/15 to-[#D4AF6A]/5 text-[#E6CA91] transition-colors duration-300 group-hover/item:border-[#D4AF6A]/50 group-hover/item:bg-[#D4AF6A]/20">

        <Icon
          aria-hidden="true"
          className="text-[11px] transition-transform duration-300 motion-safe:group-hover/item:scale-110 sm:text-xs"
        />
      </span>

      {/* Announcement Text */}
      <span className="whitespace-nowrap text-[11px] font-medium tracking-[0.025em] text-[#F2E3C8] transition-colors duration-300 group-hover/item:text-[#E6CA91] sm:text-xs lg:text-[13px]">
        {text}
      </span>

      {/* Decorative Separator */}
      <span
        aria-hidden="true"
        className="ml-3 flex shrink-0 select-none items-center gap-1.5 sm:ml-5 lg:ml-7"
      >
        <span className="h-px w-2 bg-[#D4AF6A]/25" />

        <span className="h-1.5 w-1.5 rotate-45 rounded-[1px] bg-gradient-to-br from-[#E6CA91] to-[#A8823C]" />

        <span className="h-px w-2 bg-[#D4AF6A]/25" />
      </span>
    </div>
  );
}

/* ================= ANNOUNCEMENT BAR ================= */

export default function AnnouncementBar() {
  const t = useContent(ANNOUNCEMENT_CONTENT);

  const announcements = Array.isArray(t) ? t : [];

  if (!announcements.length) {
    return null;
  }

  return (
    <div className="group/announcement relative isolate h-10 w-full overflow-hidden border-b border-[#D4AF6A]/25 bg-gradient-to-r from-[#100E0B] via-[#242018] to-[#100E0B] text-[#F2E3C8]">

      {/* ================= BACKGROUND DECORATION ================= */}

      {/* Subtle Golden Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 -z-10 h-full w-1/2 -translate-x-1/2 bg-[#D4AF6A]/[0.05] blur-2xl"
      />

      {/* Subtle Decorative Pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.035]"
        style={{
          backgroundImage:
            "radial-gradient(circle, #D4AF6A 1px, transparent 1px)",
          backgroundSize: "12px 12px",
        }}
      />

      {/* Top Golden Highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-20 h-px bg-gradient-to-r from-transparent via-[#D4AF6A]/50 to-transparent"
      />

      {/* ================= MARQUEE CONTENT ================= */}

      <div className="flex h-full w-full items-center overflow-hidden motion-reduce:overflow-x-auto">

        <div className="animate-marquee flex h-full w-max shrink-0 items-center whitespace-nowrap group-hover/announcement:[animation-play-state:paused] motion-reduce:animate-none">

          {[0, 1].map((copy) => (
            <div
              key={copy}
              aria-hidden={copy === 1 ? true : undefined}
              className={`flex h-full shrink-0 items-center ${
                copy === 1 ? "motion-reduce:hidden" : ""
              }`}
            >
              {announcements.map((item, index) => {
                const Icon =
                  ANNOUNCEMENT_ICONS[
                    index % ANNOUNCEMENT_ICONS.length
                  ];

                const text =
                  item === "CONTACT_PHONE"
                    ? SITE.phone
                    : item;

                return (
                  <AnnouncementItem
                    key={`${copy}-${item}-${index}`}
                    text={text}
                    Icon={Icon}
                  />
                );
              })}
            </div>
          ))}
        </div>
      </div>

      {/* ================= EDGE FADE EFFECT ================= */}

      {/* Left Fade */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-5 bg-gradient-to-r from-[#100E0B] to-transparent motion-reduce:hidden sm:w-10 lg:w-16"
      />

      {/* Right Fade */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-5 bg-gradient-to-l from-[#100E0B] to-transparent motion-reduce:hidden sm:w-10 lg:w-16"
      />

      {/* Bottom Golden Highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-px bg-gradient-to-r from-transparent via-[#C29C54]/60 to-transparent"
      />
    </div>
  );
}