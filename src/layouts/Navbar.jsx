// import { useState } from "react";
// import { NavLink } from "react-router-dom";
// import { Button } from "antd";
// import {
//   MenuOutlined,
//   PhoneOutlined,
//   WhatsAppOutlined,
// } from "@ant-design/icons";

// import MobileDrawer from "./MobileDrawer";
// import BrandLogo from "../components/common/BrandLogo";
// import CartWishlistIcons from "../components/common/CartWishlistIcons";
// import { SITE } from "../config/constants";
// import { ROUTES } from "../config/routes";
// import LanguageSwitcher from "../components/common/LanguageSwitcher";
// import AccountButton from "../components/common/AccountButton";

// const navItems = [
//   { label: "Home", path: ROUTES.home },
//   { label: "About", path: ROUTES.about },
//   { label: "Products", path: ROUTES.products },
//   { label: "Gallery", path: ROUTES.gallery },
//   { label: "Contact", path: ROUTES.contact },
// ];

// export default function Navbar() {
//   const [open, setOpen] = useState(false);

//   return (
//     <>
//       <nav aria-label="Primary navigation">
//         <div className="mx-auto flex h-[68px] items-center justify-between gap-2 border border-[#1C1A17]/[0.08] bg-[#FBF7EF]/85 px-4 backdrop-blur-xl shadow-[0_8px_30px_rgba(28,26,23,0.08)] sm:px-5 lg:px-6">
//           <div className="flex min-w-0 flex-1 items-center overflow-hidden pr-1 sm:flex-none sm:pr-4">
//             <BrandLogo />
//           </div>

//           {/* Desktop Menu */}
//           <div className="hidden items-center gap-0.5 rounded-full p-1 lg:flex">
//             {navItems.map((item) => (
//               <NavLink
//                 key={item.path}
//                 to={item.path}
//                 end={item.path === ROUTES.home}
//               >
//                 {({ isActive }) => (
//                   <span
//                     className={`relative block px-4 py-2.5 text-[15px] font-medium tracking-[-0.01em] transition-all duration-300 ${
//                       isActive
//                         ? "text-[#A8823C]"
//                         : "text-[#4A453D] hover:text-[#A8823C]"
//                     }`}
//                   >
//                     {item.label}

//                     <span
//                       className={`absolute bottom-0 left-1/2 h-[2px] -translate-x-1/2 rounded-full bg-[#A8823C] transition-all duration-300 ${
//                         isActive ? "w-10 opacity-100" : "w-0 opacity-0"
//                       }`}
//                     />
//                   </span>
//                 )}
//               </NavLink>
//             ))}
//           </div>

//           {/* Desktop Buttons */}
//           <div className="hidden items-center gap-2.5 lg:flex">
//             <LanguageSwitcher />
//             <CartWishlistIcons />

//             <span
//               className="mx-1 h-6 w-px bg-[#1C1A17]/10"
//               aria-hidden="true"
//             />

//             <Button
//               icon={<PhoneOutlined className="text-[15px]" />}
//               href={`tel:${SITE.phoneRaw}`}
//               className="!flex !h-10 !items-center !gap-1.5 !rounded-full !border-[#1C1A17]/15 !bg-transparent !px-4 !font-medium !text-[#1C1A17] !shadow-none transition-all duration-200 hover:!border-[#A8823C]/60 hover:!text-[#A8823C]"
//             >
//               Call
//             </Button>

//             <Button
//               type="default"
//               icon={<WhatsAppOutlined className="text-[15px]" />}
//               href={SITE.social.whatsapp}
//               target="_blank"
//               rel="noopener noreferrer"
//               className="!flex !h-10 !items-center !gap-1.5 !rounded-full !border-none !bg-[#123524] !px-4 !font-medium !text-[#F2E3C8] !shadow-none transition-all duration-200 hover:!bg-[#1A4A33]"
//             >
//               WhatsApp
//             </Button>

//             <AccountButton />
//           </div>

//           {/* Mobile: language/wishlist + menu */}
//           <div className="flex items-center gap-1.5 lg:hidden">
//             <LanguageSwitcher variant="compact" />
//             <CartWishlistIcons />
//             <button
//               type="button"
//               onClick={() => setOpen(true)}
//               aria-label="Open menu"
//               className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#1C1A17] text-[#F2E3C8] shadow-md transition-all duration-200 hover:bg-[#2A2620] hover:ring-1 hover:ring-[#A8823C]/40 active:scale-95"
//             >
//               <MenuOutlined className="text-lg" />
//             </button>
//           </div>
//         </div>
//       </nav>
//       <MobileDrawer
//         open={open}
//         onClose={() => setOpen(false)}
//         navItems={navItems}
//       />
//     </>
//   );
// }

import { useState } from "react";
import { NavLink } from "react-router-dom";
import { Button, Tooltip } from "antd";
import { motion, useReducedMotion } from "framer-motion";

import {
  PhoneOutlined,
  WhatsAppOutlined,
} from "@ant-design/icons";

import {
  FiMenu,
  FiArrowUpRight,
} from "react-icons/fi";

import MobileDrawer from "./MobileDrawer";
import BrandLogo from "../components/common/BrandLogo";
import CartWishlistIcons from "../components/common/CartWishlistIcons";
import LanguageSwitcher from "../components/common/LanguageSwitcher";
import AccountButton from "../components/common/AccountButton";

import { SITE } from "../config/constants";
import { ROUTES } from "../config/routes";

/* ================= NAVIGATION ITEMS ================= */

const navItems = [
  { label: "Home", path: ROUTES.home },
  { label: "About", path: ROUTES.about },
  { label: "Products", path: ROUTES.products },
  { label: "Gallery", path: ROUTES.gallery },
  { label: "Contact", path: ROUTES.contact },
];

/* ================= NAVIGATION LINK ================= */

function DesktopNavLink({ item, reduceMotion }) {
  return (
    <NavLink
      to={item.path}
      end={item.path === ROUTES.home}
      className="rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF6A]"
    >
      {({ isActive }) => (
        <span
          className={`group/nav relative isolate flex items-center justify-center whitespace-nowrap rounded-lg px-3 py-3 text-[13px] font-semibold transition-colors duration-300 2xl:px-4 2xl:text-[14px] ${
            isActive
              ? "text-[#A8823C]"
              : "text-[#4A453D] hover:text-[#A8823C]"
          }`}
        >
          {/* Active Background */}
          {isActive && (
            <motion.span
              layoutId={
                reduceMotion
                  ? undefined
                  : "active-navigation-background"
              }
              initial={false}
              transition={{
                type: "spring",
                stiffness: 400,
                damping: 35,
              }}
              className="absolute inset-0 -z-10 rounded-lg border border-[#D4AF6A]/15 bg-gradient-to-b from-[#D4AF6A]/10 to-[#D4AF6A]/[0.04]"
            />
          )}

          {/* Navigation Text */}
          <span className="relative">
            {item.label}
          </span>

          {/* Golden Bottom Indicator */}
          <span
            aria-hidden="true"
            className={`absolute bottom-0 left-1/2 h-[2px] -translate-x-1/2 rounded-full bg-gradient-to-r from-[#A8823C] via-[#D4AF6A] to-[#A8823C] transition-all duration-300 ${
              isActive
                ? "w-7 opacity-100"
                : "w-0 opacity-0 group-hover/nav:w-5 group-hover/nav:opacity-70"
            }`}
          />

          {/* Active Diamond */}
          {isActive && (
            <span
              aria-hidden="true"
              className="absolute -bottom-[2px] left-1/2 h-1.5 w-1.5 -translate-x-1/2 rotate-45 rounded-[1px] bg-[#C29C54]"
            />
          )}
        </span>
      )}
    </NavLink>
  );
}

/* ================= VERTICAL DIVIDER ================= */

function NavDivider() {
  return (
    <span
      aria-hidden="true"
      className="mx-0.5 h-7 w-px shrink-0 bg-gradient-to-b from-transparent via-[#D4AF6A]/40 to-transparent"
    />
  );
}

/* ================= NAVBAR ================= */

export default function Navbar({ scrolled = false }) {
  const [open, setOpen] = useState(false);

  const reduceMotion = useReducedMotion();

  return (
    <>
      <nav
        aria-label="Primary navigation"
        className="relative isolate w-full"
      >
        {/* ================= NAVBAR BACKGROUND ================= */}

        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 -z-10 backdrop-blur-xl transition-colors duration-500 ${
            scrolled
              ? "bg-[#FBF7EF]/95"
              : "bg-gradient-to-r from-[#FBF7EF]/90 via-white/75 to-[#FBF7EF]/90"
          }`}
        />

        {/* Decorative Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-0 -z-10 h-full w-48 bg-gradient-to-r from-[#D4AF6A]/[0.07] to-transparent"
        />

        {/* ================= NAVBAR CONTAINER ================= */}

        <div
          className={`mx-auto flex w-full max-w-[1800px] items-center justify-between gap-2 px-3 transition-[height] duration-300 sm:gap-3 sm:px-5 lg:px-6 2xl:px-10 ${
            scrolled
              ? "h-[64px] xl:h-[70px]"
              : "h-[68px] xl:h-[76px]"
          }`}
        >

          {/* ================= BRAND LOGO ================= */}

          <div className="flex min-w-0 flex-1 items-center pr-1 xl:flex-none xl:pr-3">

            {/* Mobile and Tablet Logo */}
            <div className="min-w-0 xl:hidden">
              <BrandLogo size="sm" />
            </div>

            {/* Desktop Logo */}
            <div className="hidden min-w-0 xl:block">
              <BrandLogo size="md" />
            </div>
          </div>

          {/* ================= DESKTOP NAVIGATION ================= */}

          <div className="hidden min-w-0 items-center justify-center xl:flex">

            <div className="flex items-center gap-0.5 rounded-xl border border-[#D4AF6A]/15 bg-white/50 p-1 2xl:gap-1">
              {navItems.map((item) => (
                <DesktopNavLink
                  key={item.path}
                  item={item}
                  reduceMotion={reduceMotion}
                />
              ))}
            </div>
          </div>

          {/* ================= DESKTOP ACTIONS ================= */}

          <div className="hidden shrink-0 items-center gap-2 xl:flex 2xl:gap-3">

            {/* Language Switcher */}
            <div className="shrink-0">
              <LanguageSwitcher />
            </div>

            {/* Wishlist and Cart */}
            <div className="shrink-0">
              <CartWishlistIcons />
            </div>

            <NavDivider />

            {/* ================= CALL BUTTON ================= */}

            {SITE.phoneRaw && (
              <Tooltip title="Call us">
                <Button
                  href={`tel:${SITE.phoneRaw}`}
                  aria-label="Call us"
                  icon={
                    <PhoneOutlined className="text-[15px]" />
                  }
                  className="!inline-flex !h-10 !min-w-10 !items-center !justify-center !gap-1.5 !rounded-xl !border-[#D4AF6A]/30 !bg-white/60 !px-3 !text-[13px] !font-semibold !text-[#A8823C] !shadow-none transition-all duration-300 hover:!border-[#A8823C] hover:!bg-[#D4AF6A]/10 hover:!text-[#1C1A17] 2xl:!px-4"
                >
                  <span className="hidden 2xl:inline">
                    Call
                  </span>
                </Button>
              </Tooltip>
            )}

            {/* ================= WHATSAPP BUTTON ================= */}

            {SITE.social?.whatsapp && (
              <Tooltip title="Connect on WhatsApp">
                <Button
                  href={SITE.social.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Connect on WhatsApp"
                  className="group/whatsapp !inline-flex !h-10 !min-w-10 !items-center !justify-center !gap-2 !rounded-xl !border-emerald-800/20 !bg-gradient-to-r !from-[#123524] !to-[#1A4A33] !px-3 !text-[13px] !font-semibold !text-[#F2E3C8] !shadow-[0_4px_12px_rgba(18,53,36,0.12)] transition-all duration-300 hover:!from-[#1A4A33] hover:!to-[#216B49] 2xl:!px-4"
                >
                  <WhatsAppOutlined
                    aria-hidden="true"
                    className="text-base"
                  />

                  <span className="hidden 2xl:inline">
                    WhatsApp
                  </span>

                  <FiArrowUpRight
                    aria-hidden="true"
                    className="hidden text-emerald-300 transition-transform duration-300 group-hover/whatsapp:-translate-y-0.5 group-hover/whatsapp:translate-x-0.5 2xl:block"
                  />
                </Button>
              </Tooltip>
            )}

            <NavDivider />

            {/* ================= ACCOUNT ================= */}

            <div className="shrink-0">
              <AccountButton />
            </div>
          </div>

          {/* ================= MOBILE AND TABLET ACTIONS ================= */}

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5 xl:hidden">

            {/* Language Switcher */}
            <div className="shrink-0">
              <LanguageSwitcher variant="compact" />
            </div>

            {/* Wishlist and Cart */}
            <div className="shrink-0">
              <CartWishlistIcons />
            </div>

            {/* Tablet Call Button */}
            {SITE.phoneRaw && (
              <a
                href={`tel:${SITE.phoneRaw}`}
                aria-label="Call us"
                className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#D4AF6A]/30 bg-white/70 text-[#A8823C] transition-colors hover:border-[#A8823C] hover:bg-[#D4AF6A]/10 md:flex"
              >
                <PhoneOutlined aria-hidden="true" />
              </a>
            )}

            {/* ================= MOBILE MENU BUTTON ================= */}

            <motion.button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              whileHover={
                reduceMotion
                  ? undefined
                  : { y: -1 }
              }
              whileTap={
                reduceMotion
                  ? undefined
                  : { scale: 0.95 }
              }
              className="group/menu relative isolate flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#D4AF6A]/30 bg-gradient-to-br from-[#30271B] to-[#15130F] text-[#E6CA91] shadow-[0_4px_15px_rgba(28,26,23,0.15)] transition-colors duration-300 hover:border-[#D4AF6A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF6A] sm:h-11 sm:w-11"
            >
              {/* Hover Glow */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-10 bg-[#D4AF6A]/10 opacity-0 transition-opacity duration-300 group-hover/menu:opacity-100"
              />

              {/* Inner Border */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-[3px] rounded-[9px] border border-[#D4AF6A]/15"
              />

              <FiMenu
                aria-hidden="true"
                className="text-xl sm:text-[23px]"
              />
            </motion.button>
          </div>
        </div>
      </nav>

      {/* ================= MOBILE DRAWER ================= */}

      <MobileDrawer
        open={open}
        onClose={() => setOpen(false)}
        navItems={navItems}
      />
    </>
  );
}

