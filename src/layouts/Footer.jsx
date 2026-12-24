// import { NavLink } from "react-router-dom";
// import {
//   FacebookOutlined,
//   InstagramOutlined,
//   WhatsAppOutlined,
//   YoutubeOutlined,
//   PhoneOutlined,
//   MailOutlined,
//   EnvironmentOutlined,
//   ArrowRightOutlined,
// } from "@ant-design/icons";

// import BrandLogo from "../components/common/BrandLogo";
// import { SITE, FALLBACK_CATEGORIES } from "../config/constants";
// import { ROUTES } from "../config/routes";

// const quickLinks = [
//   { name: "Home", path: ROUTES.home },
//   { name: "About", path: ROUTES.about },
//   { name: "Products", path: ROUTES.products },
//   { name: "Gallery", path: ROUTES.gallery },
//   { name: "Contact", path: ROUTES.contact },
// ];

// function FooterHeading({ children }) {
//   return (
//     <h3 className="mb-6 flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.14em] text-[#D4AF6A]">
//       {children}
//       <span className="h-px w-6 bg-[#D4AF6A]/40" aria-hidden="true" />
//     </h3>
//   );
// }

// function FooterLink({ to, children }) {
//   return (
//     <NavLink
//       to={to}
//       className="group flex items-center gap-1.5 text-[15px] text-[#C9C2B4] transition-colors duration-200 hover:text-[#F2E3C8]"
//     >
//       <span className="transition-transform duration-200 group-hover:translate-x-0.5">
//         {children}
//       </span>
//       <ArrowRightOutlined className="text-[11px] text-[#D4AF6A] opacity-0 transition-all duration-200 -translate-x-1 group-hover:translate-x-0 group-hover:opacity-100" />
//     </NavLink>
//   );
// }

// const socialLinks = [
//   { href: SITE.social.facebook, label: "Facebook", icon: FacebookOutlined },
//   { href: SITE.social.instagram, label: "Instagram", icon: InstagramOutlined },
//   {
//     href: SITE.social.whatsapp,
//     label: "WhatsApp",
//     icon: WhatsAppOutlined,
//     external: true,
//   },
//   { href: SITE.social.youtube, label: "YouTube", icon: YoutubeOutlined },
// ];

// export default function Footer() {
//   return (
//     <footer className="relative overflow-hidden bg-[#15130F] text-[#C9C2B4]">
//       {/* subtle top hairline */}
//       <div className="h-px w-full bg-gradient-to-r from-transparent via-[#D4AF6A]/30 to-transparent" />

//       {/* subtle brand glow, single moment of boldness */}
//       <div
//         aria-hidden="true"
//         className="pointer-events-none absolute -left-24 top-0 h-72 w-72 rounded-full bg-[#D4AF6A]/[0.06] blur-3xl"
//       />

//       {/* Top Section */}
//       <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 py-16 sm:py-20 md:grid-cols-2 lg:grid-cols-4 lg:gap-10">
//         {/* Company */}
//         <div>
//           <div className="mb-6">
//             <BrandLogo light />
//           </div>

//           <p className="max-w-xs text-[15px] leading-7 text-[#8A8377]">
//             {SITE.description}
//           </p>

//           <div className="mt-6 h-px w-12 bg-[#D4AF6A]/30" aria-hidden="true" />

//           <p className="mt-4 text-[13px] italic tracking-tight text-[#8A8377]">
//             Crafted with devotion &middot; Delivered with care
//           </p>
//         </div>

//         {/* Quick Links */}
//         <div>
//           <FooterHeading>Explore</FooterHeading>
//           <ul className="space-y-4">
//             {quickLinks.map((item) => (
//               <li key={item.path}>
//                 <FooterLink to={item.path}>{item.name}</FooterLink>
//               </li>
//             ))}
//           </ul>
//         </div>

//         {/* Categories */}
//         <div>
//           <FooterHeading>Categories</FooterHeading>
//           <ul className="space-y-4">
//             {FALLBACK_CATEGORIES.map((item) => (
//               <li key={item}>
//                 <FooterLink
//                   to={`${ROUTES.products}?category=${encodeURIComponent(item)}`}
//                 >
//                   {item}
//                 </FooterLink>
//               </li>
//             ))}
//           </ul>
//         </div>

//         {/* Contact */}
//         <div>
//           <FooterHeading>Connect</FooterHeading>

//           <div className="space-y-5">
//             <div className="flex items-start gap-3">
//               <span className="mt-0.5 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full border border-[#D4AF6A]/20 bg-white/[0.03] text-[#D4AF6A]">
//                 <EnvironmentOutlined className="text-[14px]" />
//               </span>
//               <p className="pt-1.5 text-[15px] leading-6 text-[#C9C2B4]">
//                 {SITE.address}
//               </p>
//             </div>

//             <a
//               href={`tel:${SITE.phoneRaw}`}
//               className="group flex items-center gap-3 text-[15px] text-[#C9C2B4] transition-colors duration-200 hover:text-[#F2E3C8]"
//             >
//               <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full border border-[#D4AF6A]/20 bg-white/[0.03] text-[#D4AF6A] transition-colors duration-200 group-hover:border-[#D4AF6A]/40">
//                 <PhoneOutlined className="text-[14px]" />
//               </span>
//               {SITE.phone}
//             </a>

//             <a
//               href={`mailto:${SITE.email}`}
//               className="group flex items-center gap-3 text-[15px] text-[#C9C2B4] transition-colors duration-200 hover:text-[#F2E3C8]"
//             >
//               <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full border border-[#D4AF6A]/20 bg-white/[0.03] text-[#D4AF6A] transition-colors duration-200 group-hover:border-[#D4AF6A]/40">
//                 <MailOutlined className="text-[14px]" />
//               </span>
//               {SITE.email}
//             </a>

//             <a
//               href={SITE.social.whatsapp}
//               target="_blank"
//               rel="noreferrer"
//               className="group flex items-center gap-3 text-[15px] text-[#C9C2B4] transition-colors duration-200 hover:text-emerald-300"
//             >
//               <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full border border-[#D4AF6A]/20 bg-white/[0.03] text-[#D4AF6A] transition-colors duration-200 group-hover:border-emerald-400/40 group-hover:text-emerald-300">
//                 <WhatsAppOutlined className="text-[14px]" />
//               </span>
//               WhatsApp Chat
//             </a>
//           </div>
//         </div>
//       </div>

//       {/* Bottom Bar */}
//       <div className="relative border-t border-white/[0.06]">
//         <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 py-8 md:flex-row">
//           <p className="text-center text-[13px] leading-6 text-[#8A8377] md:text-left">
//             &copy; {new Date().getFullYear()} {SITE.name}. All Rights Reserved.
//           </p>

//           <div className="flex items-center gap-3">
//             {socialLinks.map(({ href, label, icon: Icon, external }) => (
//               <a
//                 key={label}
//                 href={href}
//                 aria-label={label}
//                 {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
//                 className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-[15px] text-[#C9C2B4] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D4AF6A]/40 hover:text-[#D4AF6A] hover:shadow-[0_6px_18px_rgba(212,175,106,0.15)]"
//               >
//                 <Icon aria-hidden="true" />
//               </a>
//             ))}
//           </div>
//         </div>
//       </div>
//     </footer>
//   );
// }


import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";

import {
  FacebookOutlined,
  InstagramOutlined,
  WhatsAppOutlined,
  YoutubeOutlined,
  PhoneOutlined,
  MailOutlined,
  EnvironmentOutlined,
} from "@ant-design/icons";

import {
  FiArrowUpRight,
  FiArrowUp,
  FiChevronRight,
  FiCompass,
  FiLayers,
  FiHeadphones,
  FiHeart,
} from "react-icons/fi";

import { FaOm } from "react-icons/fa";

import BrandLogo from "../components/common/BrandLogo";
import { SITE, FALLBACK_CATEGORIES } from "../config/constants";
import { ROUTES } from "../config/routes";

/* ================= QUICK LINKS ================= */

const quickLinks = [
  { name: "Home", path: ROUTES.home },
  { name: "About", path: ROUTES.about },
  { name: "Products", path: ROUTES.products },
  { name: "Gallery", path: ROUTES.gallery },
  { name: "Contact", path: ROUTES.contact },
];

/* ================= SOCIAL LINKS ================= */

const socialLinks = [
  {
    href: SITE.social?.facebook,
    label: "Facebook",
    icon: FacebookOutlined,
    hover:
      "hover:!border-[#1877F2]/60 hover:!bg-[#1877F2] hover:!text-white",
  },
  {
    href: SITE.social?.instagram,
    label: "Instagram",
    icon: InstagramOutlined,
    hover:
      "hover:!border-[#E1306C]/60 hover:!bg-[#E1306C] hover:!text-white",
  },
  {
    href: SITE.social?.whatsapp,
    label: "WhatsApp",
    icon: WhatsAppOutlined,
    external: true,
    hover:
      "hover:!border-[#25D366]/60 hover:!bg-[#25D366] hover:!text-white",
  },
  {
    href: SITE.social?.youtube,
    label: "YouTube",
    icon: YoutubeOutlined,
    hover:
      "hover:!border-[#FF0000]/60 hover:!bg-[#FF0000] hover:!text-white",
  },
];

/* ================= ANIMATIONS ================= */

const footerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const columnVariants = {
  hidden: {
    opacity: 0,
    y: 15,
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

/* ================= FOOTER HEADING ================= */

function FooterHeading({ children, Icon }) {
  return (
    <div className="mb-5 sm:mb-6">
      <h3 className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#D4AF6A] sm:text-[13px]">
        {Icon && (
          <Icon
            className="shrink-0 text-base"
            aria-hidden="true"
          />
        )}

        {children}
      </h3>

      <div
        aria-hidden="true"
        className="mt-3 flex items-center gap-1.5"
      >
        <span className="h-px w-7 bg-[#D4AF6A]/60" />

        <span className="h-1 w-1 rotate-45 bg-[#D4AF6A]/70" />

        <span className="h-px w-12 bg-gradient-to-r from-[#D4AF6A]/30 to-transparent" />
      </div>
    </div>
  );
}

/* ================= FOOTER LINK ================= */

function FooterLink({
  to,
  children,
  showActive = true,
}) {
  return (
    <NavLink
      to={to}
      end
      className={({ isActive }) =>
        `group flex min-w-0 items-center gap-2.5 rounded-md py-1 text-[13px] leading-6 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF6A] sm:text-sm ${
          isActive && showActive
            ? "!text-[#D4AF6A]"
            : "!text-[#B8B0A1] hover:!text-[#F2E3C8]"
        }`
      }
    >
      <FiChevronRight
        aria-hidden="true"
        className="shrink-0 text-xs text-[#D4AF6A]/60 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-[#D4AF6A]"
      />

      <span className="min-w-0 break-words transition-transform duration-300 group-hover:translate-x-0.5">
        {children}
      </span>
    </NavLink>
  );
}

/* ================= CONTACT ITEM ================= */

function ContactItem({
  Icon,
  label,
  value,
  href,
  external = false,
  whatsapp = false,
}) {
  if (!value) return null;

  const content = (
    <>
      {/* Icon */}
      <span
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border text-base transition-all duration-300 ${
          whatsapp
            ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-400 group-hover:border-emerald-400/50"
            : "border-[#D4AF6A]/15 bg-[#D4AF6A]/[0.06] text-[#D4AF6A] group-hover:border-[#D4AF6A]/40 group-hover:bg-[#D4AF6A]/10"
        }`}
      >
        <Icon aria-hidden="true" />
      </span>

      {/* Contact Details */}
      <div className="min-w-0 flex-1">
        <p
          className={`text-[10px] font-medium uppercase tracking-wider ${
            whatsapp
              ? "text-emerald-400"
              : "text-[#D4AF6A]/80"
          }`}
        >
          {label}
        </p>

        <p
          className={`mt-1 break-words text-[13px] leading-6 transition-colors duration-300 sm:text-sm ${
            whatsapp
              ? "text-[#C9C2B4] group-hover:text-emerald-300"
              : "text-[#C9C2B4] group-hover:text-[#F2E3C8]"
          }`}
        >
          {value}
        </p>
      </div>

      {href && (
        <FiArrowUpRight
          aria-hidden="true"
          className="mt-1 shrink-0 text-sm text-[#D4AF6A]/60 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        />
      )}
    </>
  );

  const className =
    "group flex min-w-0 items-start gap-3 rounded-xl border border-transparent p-1.5 transition-all duration-300 hover:border-[#D4AF6A]/10 hover:bg-white/[0.025] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF6A]";

  if (!href) {
    return (
      <div className={className}>
        {content}
      </div>
    );
  }

  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={className}
    >
      {content}
    </a>
  );
}

/* ================= SOCIAL ICON ================= */

function SocialIcon({
  href,
  label,
  icon: Icon,
  external,
  hover,
}) {
  if (!href) return null;

  return (
    <motion.a
      href={href}
      aria-label={label}
      title={label}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      whileHover={{ y: -3 }}
      whileTap={{ scale: 0.94 }}
      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#D4AF6A]/15 bg-white/[0.035] !text-[#D4AF6A] transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF6A] sm:h-11 sm:w-11 ${hover}`}
    >
      <Icon
        className="text-lg"
        aria-hidden="true"
      />
    </motion.a>
  );
}

/* ================= FOOTER ================= */

export default function Footer() {
  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="relative isolate overflow-hidden bg-[#15130F] text-[#C9C2B4]">

      {/* ================= BACKGROUND ================= */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        {/* Gold Glow */}
        <div className="absolute -left-40 -top-40 h-[420px] w-[420px] rounded-full bg-[#D4AF6A]/[0.07] blur-[130px]" />

        <div className="absolute -bottom-40 -right-40 h-[450px] w-[450px] rounded-full bg-[#A8823C]/[0.07] blur-[150px]" />

        {/* Decorative Om */}
        <FaOm className="absolute -bottom-20 -right-12 rotate-[-12deg] text-[300px] text-[#D4AF6A]/[0.025] sm:text-[420px]" />

        {/* Subtle Grid */}
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage:
              "linear-gradient(#D4AF6A 1px, transparent 1px), linear-gradient(90deg, #D4AF6A 1px, transparent 1px)",
            backgroundSize: "65px 65px",
          }}
        />
      </div>

      {/* ================= TOP GOLD BORDER ================= */}

      <div
        aria-hidden="true"
        className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#D4AF6A]/70 to-transparent"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* ================= TOP CONTACT STRIP ================= */}

        <div className="relative mt-5 overflow-hidden rounded-2xl border border-[#D4AF6A]/20 bg-gradient-to-r from-[#242018] via-[#201C16] to-[#1B1915] p-4 sm:mt-7 sm:rounded-[24px] sm:p-6 lg:p-7">

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-[#D4AF6A]/10 blur-[80px]"
          />

          <div className="relative flex flex-col items-start justify-between gap-5 lg:flex-row lg:items-center">

            {/* Contact Strip Content */}
            <div className="flex min-w-0 items-center gap-3 sm:gap-4">

              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#D4AF6A]/30 bg-gradient-to-br from-[#E6CA91] to-[#C29C54] text-xl text-[#15130F] shadow-[0_6px_20px_rgba(212,175,106,0.12)] sm:h-14 sm:w-14 sm:text-2xl">
                <FiHeadphones aria-hidden="true" />
              </div>

              <div className="min-w-0">
                <span className="text-[10px] font-medium uppercase tracking-[0.16em] text-[#D4AF6A] sm:text-xs">
                  We're here to help
                </span>

                <h2 className="mt-1 text-lg font-semibold leading-snug text-[#F8F4EA] sm:text-xl lg:text-2xl">
                  Have a question about our Shivlings?
                </h2>

                <p className="mt-1 text-xs leading-6 text-[#A9A092] sm:text-sm">
                  Connect with us for products and custom orders.
                </p>
              </div>
            </div>

            {/* Contact Actions */}
            <div className="grid w-full grid-cols-1 gap-2.5 min-[400px]:grid-cols-2 lg:flex lg:w-auto lg:shrink-0">

              {SITE.phoneRaw && (
                <a
                  href={`tel:${SITE.phoneRaw}`}
                  className="group inline-flex min-h-[46px] items-center justify-center gap-2.5 rounded-xl border border-[#D4AF6A]/30 bg-[#D4AF6A]/[0.07] px-5 py-3 text-sm font-semibold !text-[#D4AF6A] transition-all duration-300 hover:border-[#D4AF6A] hover:bg-[#D4AF6A] hover:!text-[#15130F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF6A]"
                >
                  <PhoneOutlined className="text-base" />

                  Call Us

                  <FiArrowUpRight className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              )}

              {SITE.social?.whatsapp && (
                <a
                  href={SITE.social.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-[46px] items-center justify-center gap-2.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-5 py-3 text-sm font-semibold !text-emerald-400 transition-all duration-300 hover:border-emerald-500 hover:bg-emerald-600 hover:!text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                >
                  <WhatsAppOutlined className="text-lg" />

                  WhatsApp

                  <FiArrowUpRight className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              )}
            </div>
          </div>
        </div>

        {/* ================= MAIN FOOTER GRID ================= */}

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{
            once: true,
            amount: 0.1,
          }}
          variants={footerVariants}
          className="grid grid-cols-2 gap-x-5 gap-y-8 py-9 sm:gap-x-8 sm:gap-y-10 sm:py-12 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.75fr)_minmax(0,1fr)_minmax(0,1.2fr)] lg:gap-8 lg:py-14"
        >

          {/* ================= COMPANY ================= */}

          <motion.div
            variants={columnVariants}
            className="col-span-2 min-w-0 lg:col-span-1"
          >
            {/* Brand Logo */}
            {/* <div className="inline-flex max-w-full">
              <BrandLogo light />
            </div> */}
            {/* Brand Logo */}
            <div className="flex w-full min-w-0 max-w-full">
              <BrandLogo
                light
                size="md"
                className="w-full"
              />
            </div>

            {/* Brand Divider */}
            <div
              aria-hidden="true"
              className="my-5 flex items-center gap-2"
            >
              <span className="h-px w-10 bg-[#D4AF6A]/60" />

              <FaOm className="text-sm text-[#D4AF6A]/70" />

              <span className="h-px w-10 bg-gradient-to-r from-[#D4AF6A]/30 to-transparent" />
            </div>

            {/* Company Description */}
            <p className="max-w-md break-words text-[13px] leading-7 text-[#B8B0A1] sm:text-sm">
              {SITE.description}
            </p>

            {/* Brand Message */}
            <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-[#D4AF6A]/10 bg-[#D4AF6A]/[0.035] p-3">

              <FiHeart
                className="mt-1 shrink-0 text-base text-[#D4AF6A]"
                aria-hidden="true"
              />

              <p className="text-xs italic leading-6 text-[#D1C3AB] sm:text-[13px]">
                Crafted with devotion.
                <br />
                Delivered with care.
              </p>
            </div>

            {/* Social Media */}
            <div className="mt-6">
              <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#D4AF6A]/80 sm:text-xs">
                Follow Us
              </p>

              <div className="flex flex-wrap items-center gap-2.5">
                {socialLinks.map((item) => (
                  <SocialIcon
                    key={item.label}
                    {...item}
                  />
                ))}
              </div>
            </div>
          </motion.div>

          {/* ================= QUICK LINKS ================= */}

          <motion.div
            variants={columnVariants}
            className="min-w-0"
          >
            <FooterHeading Icon={FiCompass}>
              Explore
            </FooterHeading>

            <nav aria-label="Footer navigation">
              <ul className="space-y-2.5 sm:space-y-3">
                {quickLinks.map((item) => (
                  <li key={item.path}>
                    <FooterLink to={item.path}>
                      {item.name}
                    </FooterLink>
                  </li>
                ))}
              </ul>
            </nav>
          </motion.div>

          {/* ================= CATEGORIES ================= */}

          <motion.div
            variants={columnVariants}
            className="min-w-0"
          >
            <FooterHeading Icon={FiLayers}>
              Categories
            </FooterHeading>

            <nav aria-label="Product categories">
              <ul className="space-y-2.5 sm:space-y-3">
                {FALLBACK_CATEGORIES.map((item) => (
                  <li key={item}>
                    <FooterLink
                      to={`${ROUTES.products}?category=${encodeURIComponent(
                        item
                      )}`}
                      showActive={false}
                    >
                      {item}
                    </FooterLink>
                  </li>
                ))}
              </ul>
            </nav>
          </motion.div>

          {/* ================= CONTACT ================= */}

          <motion.div
            variants={columnVariants}
            className="col-span-2 min-w-0 lg:col-span-1"
          >
            <FooterHeading Icon={FiHeadphones}>
              Connect With Us
            </FooterHeading>

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1">

              {/* Address */}
              <ContactItem
                Icon={EnvironmentOutlined}
                label="Our Location"
                value={SITE.address}
              />

              {/* Phone */}
              {SITE.phoneRaw && (
                <ContactItem
                  Icon={PhoneOutlined}
                  label="Call Us"
                  value={SITE.phone}
                  href={`tel:${SITE.phoneRaw}`}
                />
              )}

              {/* Email */}
              {SITE.email && (
                <ContactItem
                  Icon={MailOutlined}
                  label="Email Us"
                  value={SITE.email}
                  href={`mailto:${SITE.email}`}
                />
              )}

              {/* WhatsApp */}
              {SITE.social?.whatsapp && (
                <ContactItem
                  Icon={WhatsAppOutlined}
                  label="WhatsApp"
                  value="Start a conversation"
                  href={SITE.social.whatsapp}
                  external
                  whatsapp
                />
              )}
            </div>
          </motion.div>
        </motion.div>

        {/* ================= DECORATIVE DIVIDER ================= */}

        <div
          aria-hidden="true"
          className="flex items-center gap-4"
        >
          <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#D4AF6A]/20 to-[#D4AF6A]/30" />

          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#D4AF6A]/20 bg-[#D4AF6A]/[0.04] text-lg text-[#D4AF6A]/80">
            <FaOm />
          </div>

          <span className="h-px flex-1 bg-gradient-to-l from-transparent via-[#D4AF6A]/20 to-[#D4AF6A]/30" />
        </div>

        {/* ================= BOTTOM BAR ================= */}

        <div className="flex flex-col items-center justify-between gap-5 py-6 text-center sm:py-7 md:flex-row md:text-left">

          {/* Copyright */}
          <div className="min-w-0">
            <p className="break-words text-xs leading-6 text-[#A9A092] sm:text-[13px]">
              &copy; {new Date().getFullYear()}{" "}

              <span className="font-medium text-[#D1C3AB]">
                {SITE.name}
              </span>

              . All Rights Reserved.
            </p>

            <p className="mt-1 text-[11px] tracking-wide text-[#A9A092]">
              Made with devotion in Madhya Pradesh, India.
            </p>
          </div>

          {/* Back To Top */}
          <button
            type="button"
            onClick={handleScrollToTop}
            aria-label="Scroll back to top"
            className="group inline-flex shrink-0 items-center gap-3 rounded-xl border border-[#D4AF6A]/20 bg-white/[0.025] py-1.5 pl-4 pr-1.5 text-xs font-medium text-[#D4AF6A] transition-all duration-300 hover:border-[#D4AF6A]/50 hover:bg-[#D4AF6A]/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF6A] sm:text-sm"
          >
            Back to Top

            <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#D4AF6A]/15 bg-[#D4AF6A]/10 transition-all duration-300 group-hover:bg-[#D4AF6A] group-hover:text-[#15130F]">
              <FiArrowUp
                size={17}
                className="transition-transform duration-300 group-hover:-translate-y-0.5"
              />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}