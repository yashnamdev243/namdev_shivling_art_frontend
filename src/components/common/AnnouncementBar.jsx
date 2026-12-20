import {
  FaTruck,
  FaGift,
  FaOm,
  FaRulerVertical,
  FaRulerCombined
} from "react-icons/fa";

import { GiStonePile } from "react-icons/gi";

import { ANNOUNCEMENT_CONTENT } from "../../config/content";
import { useContent } from "../../context/LanguageContext";
import { SITE } from "../../config/constants";

export default function AnnouncementBar() {
  const t = useContent(ANNOUNCEMENT_CONTENT);

  const icons = [
    FaTruck,
    FaGift,
    FaOm,
    FaRulerVertical,  
    FaRulerCombined, 
    GiStonePile,
  ];

  // Safety check
  const announcements = Array.isArray(t) ? t : [];

  if (!announcements.length) {
    return null;
  }

  return (
    <div className="h-10 overflow-hidden border-b border-[#D4AF6A]/[0.12] bg-[#1C1A17] text-[#F2E3C8]">
      <div className="animate-marquee flex h-full items-center whitespace-nowrap">
        {[...announcements, ...announcements].map((item, index) => {
          const originalIndex = index % announcements.length;
          const Icon = icons[originalIndex % icons.length];
          const text = item === "CONTACT_PHONE" ? SITE.phone : item;

          return (
            <div
              key={`${item}-${index}`}
              className="flex items-center gap-2 px-4 text-[13px] font-medium tracking-tight sm:px-6 sm:text-sm"
            >
              <Icon className="text-[13px] text-[#D4AF6A] sm:text-sm" aria-hidden="true" />
              <span>{text}</span>
              <span className="ml-4 select-none text-[#D4AF6A]/40 sm:ml-6" aria-hidden="true">
                ✦
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}