// import { useEffect, useState } from "react";
// import { AnimatePresence, motion } from "framer-motion";
// import {
//   WhatsAppOutlined,
//   ArrowUpOutlined,
//   CalendarOutlined,
// } from "@ant-design/icons";
// import { Link } from "react-router-dom";
// import { SITE } from "../../config/constants";
// import { FLOATING_WIDGET_CONTENT } from "../../config/content";
// import { useContent } from "../../context/LanguageContext";

// export default function FloatingContactWidget({ showAfter = 480 }) {
//   const [visible, setVisible] = useState(false);
//   const [expanded, setExpanded] = useState(false);
//   const [reduceMotion, setReduceMotion] = useState(false);
//   const t = useContent(FLOATING_WIDGET_CONTENT);

//   useEffect(() => {
//     const onScroll = () => setVisible(window.scrollY > showAfter);
//     onScroll();
//     window.addEventListener("scroll", onScroll, { passive: true });
//     return () => window.removeEventListener("scroll", onScroll);
//   }, [showAfter]);

//   useEffect(() => {
//     const query = window.matchMedia("(prefers-reduced-motion: reduce)");
//     setReduceMotion(query.matches);
//     const handler = (e) => setReduceMotion(e.matches);
//     query.addEventListener?.("change", handler);
//     return () => query.removeEventListener?.("change", handler);
//   }, []);

//   const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

//   if (!SITE.social?.whatsapp) return null;

//   return (
//     <AnimatePresence>
//       {visible && (
//         <motion.div
//           initial={{ opacity: 0, y: 30 }}
//           animate={{ opacity: 1, y: 0 }}
//           exit={{ opacity: 0, y: 30 }}
//           transition={{ duration: 0.3 }}
//           className="fixed bottom-5 right-4 z-50 flex flex-col items-end gap-3 sm:bottom-8 sm:right-6"
//         >
//           {/* Back to top */}
//           <AnimatePresence>
//             <motion.button
//               key="to-top"
//               initial={{ opacity: 0, scale: 0.7 }}
//               animate={{ opacity: 1, scale: 1 }}
//               exit={{ opacity: 0, scale: 0.7 }}
//               whileHover={{ y: -3 }}
//               onClick={scrollToTop}
//               aria-label={t.scrollTop}
//               className="flex h-10 w-10 items-center justify-center rounded-full border border-[#1C1A17]/10 bg-[#FBF7EF]/90 text-[#1C1A17] shadow-[0_8px_20px_rgba(28,26,23,0.12)] backdrop-blur-md transition-colors duration-200 hover:border-[#A8823C]/50 hover:text-[#A8823C] sm:h-11 sm:w-11"
//             >
//               <ArrowUpOutlined aria-hidden="true" />
//             </motion.button>
//           </AnimatePresence>

//           {/* Book a consultation bubble */}
//           <AnimatePresence>
//             {expanded && (
//               <motion.div
//                 initial={{ opacity: 0, x: 20, scale: 0.9 }}
//                 animate={{ opacity: 1, x: 0, scale: 1 }}
//                 exit={{ opacity: 0, x: 20, scale: 0.9 }}
//                 transition={{ duration: 0.2 }}
//               >
//                 <Link
//                   to="/contact"
//                   className="flex items-center gap-2 rounded-full border border-[#1C1A17]/10 bg-[#FBF7EF]/95 px-4 py-2.5 text-sm font-medium text-[#1C1A17] shadow-[0_8px_24px_rgba(28,26,23,0.14)] backdrop-blur-md transition-all duration-200 hover:border-[#A8823C]/40 hover:shadow-[0_10px_28px_rgba(28,26,23,0.18)]"
//                 >
//                   <CalendarOutlined className="text-[#A8823C]" aria-hidden="true" />
//                   {t.bookConsultation}
//                 </Link>
//               </motion.div>
//             )}
//           </AnimatePresence>

//           {/* WhatsApp bubble */}
//           <div className="relative">
//             {!reduceMotion && (
//               <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-emerald-500/25" />
//             )}
//             <motion.a
//               href={SITE.social.whatsapp}
//               target="_blank"
//               rel="noopener noreferrer"
//               aria-label={t.whatsapp}
//               whileHover={{ scale: 1.08 }}
//               whileTap={{ scale: 0.95 }}
//               onMouseEnter={() => setExpanded(true)}
//               onMouseLeave={() => setExpanded(false)}
//               onFocus={() => setExpanded(true)}
//               onBlur={() => setExpanded(false)}
//               onClick={() => setExpanded(false)}
//               className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#123524] to-[#1A4A33] text-2xl !text-[#F2E3C8] shadow-[0_15px_35px_rgba(18,53,36,0.45)] sm:h-16 sm:w-16"
//             >
//               <WhatsAppOutlined aria-hidden="true" />
//             </motion.a>
//           </div>
//         </motion.div>
//       )}
//     </AnimatePresence>
//   );
// }

import { useEffect, useRef, useState, useId } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

import {
  WhatsAppOutlined,
  ArrowUpOutlined,
  CalendarOutlined,
} from "@ant-design/icons";

import {
  FiHeadphones,
  FiMessageSquare,
  FiArrowUpRight,
  FiX,
} from "react-icons/fi";

import { Link } from "react-router-dom";
import { SITE } from "../../config/constants";
import { FLOATING_WIDGET_CONTENT } from "../../config/content";
import { useContent, useLanguage } from "../../context/LanguageContext";

/* ================= FLOATING CONTACT WIDGET ================= */

export default function FloatingContactWidget({ showAfter = 480 }) {
  const [visible, setVisible] = useState(false);
  const [expanded, setExpanded] = useState(false);

  const widgetRef = useRef(null);
  const toggleRef = useRef(null);
  const panelId = useId();

  const reduceMotion = useReducedMotion();

  const t = useContent(FLOATING_WIDGET_CONTENT);
  const { language } = useLanguage();

  const isHindi = language === "hi";

  const labels = {
    heading: isHindi ? "सहायता चाहिए?" : "Need Assistance?",

    subtitle: isHindi ? "हमसे संपर्क करें" : "Connect with us",

    open: isHindi ? "संपर्क विकल्प खोलें" : "Open contact options",

    close: isHindi ? "संपर्क विकल्प बंद करें" : "Close contact options",
  };

  /* ================= SCROLL VISIBILITY ================= */

  useEffect(() => {
    const onScroll = () => {
      const shouldShow = window.scrollY > showAfter;

      setVisible(shouldShow);

      if (!shouldShow) {
        setExpanded(false);
      }
    };

    onScroll();

    window.addEventListener("scroll", onScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, [showAfter]);

  /* ================= OUTSIDE CLICK + ESCAPE ================= */

  useEffect(() => {
    if (!expanded) return;

    const handleOutsideClick = (event) => {
      if (widgetRef.current && !widgetRef.current.contains(event.target)) {
        setExpanded(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setExpanded(false);
        toggleRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", handleOutsideClick);

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("pointerdown", handleOutsideClick);

      document.removeEventListener("keydown", handleEscape);
    };
  }, [expanded]);

  /* ================= HANDLERS ================= */

  const scrollToTop = () => {
    setExpanded(false);

    window.scrollTo({
      top: 0,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  };

  const closePanel = () => {
    setExpanded(false);
    toggleRef.current?.focus();
  };

  if (!SITE.social?.whatsapp) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          ref={widgetRef}
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          exit={{
            opacity: 0,
            y: reduceMotion ? 0 : 24,
          }}
          transition={{
            duration: reduceMotion ? 0 : 0.3,
            ease: "easeOut",
          }}
          className="pointer-events-none fixed right-3 z-50 flex max-w-[calc(100vw_-_24px)] flex-col items-end gap-2.5 sm:right-6 sm:gap-3 lg:right-7"
          style={{
            bottom: "calc(16px + env(safe-area-inset-bottom, 0px))",
          }}
        >
          {/* ================= CONTACT PANEL ================= */}

          <AnimatePresence>
            {expanded && (
              <motion.div
                id={panelId}
                initial={
                  reduceMotion
                    ? false
                    : {
                        opacity: 0,
                        y: 12,
                        scale: 0.95,
                      }
                }
                animate={{
                  opacity: 1,
                  y: 0,
                  scale: 1,
                }}
                exit={{
                  opacity: 0,
                  y: reduceMotion ? 0 : 10,
                  scale: reduceMotion ? 1 : 0.95,
                }}
                transition={{
                  duration: reduceMotion ? 0 : 0.22,
                  ease: "easeOut",
                }}
                className="pointer-events-auto relative isolate w-[290px] max-w-full origin-bottom-right overflow-hidden rounded-2xl border border-[#D4AF6A]/40 bg-gradient-to-br from-[#242018] via-[#1C1A17] to-[#15130F] p-3 shadow-[0_15px_50px_rgba(28,26,23,0.28)] sm:w-[320px] sm:rounded-[22px] sm:p-4"
              >
                {/* Background Glow */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-10 -top-10 -z-10 h-36 w-36 rounded-full bg-[#D4AF6A]/10 blur-[60px]"
                />

                {/* Golden Top Border */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[#D4AF6A] to-transparent"
                />

                {/* ================= PANEL HEADER ================= */}

                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#D4AF6A]/25 bg-gradient-to-br from-[#D4AF6A]/15 to-[#D4AF6A]/5 text-xl text-[#E6CA91] sm:h-12 sm:w-12">
                    <FiHeadphones aria-hidden="true" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="text-sm font-semibold leading-tight text-[#F2E3C8] sm:text-base">
                      {labels.heading}
                    </h3>

                    <p className="mt-1 text-[11px] text-[#B8AD9A] sm:text-xs">
                      {labels.subtitle}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={closePanel}
                    aria-label={labels.close}
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-[#D4AF6A] transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF6A]"
                  >
                    <FiX size={16} aria-hidden="true" />
                  </button>
                </div>

                {/* ================= DIVIDER ================= */}

                <div
                  aria-hidden="true"
                  className="my-4 flex items-center gap-2"
                >
                  <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#D4AF6A]/30" />

                  <span className="h-1 w-1 rotate-45 bg-[#D4AF6A]/70" />

                  <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#D4AF6A]/30" />
                </div>

                {/* ================= CONTACT OPTIONS ================= */}

                <div className="flex flex-col gap-2.5">
                  {/* WhatsApp */}
                  <a
                    href={SITE.social.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setExpanded(false)}
                    className="group/wa flex min-w-0 items-center gap-3 rounded-xl border border-emerald-500/20 bg-gradient-to-r from-[#123524] to-[#1A4A33] p-2.5 !text-[#F2E3C8] transition-all duration-300 hover:border-emerald-400/50 hover:shadow-[0_5px_20px_rgba(16,185,129,0.12)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-emerald-400/20 bg-emerald-400/10 text-lg text-emerald-300">
                      <WhatsAppOutlined aria-hidden="true" />
                    </span>

                    <span className="min-w-0 flex-1 break-words text-sm font-medium">
                      {t.whatsapp}
                    </span>

                    <FiArrowUpRight
                      aria-hidden="true"
                      className="shrink-0 text-emerald-300 transition-transform duration-300 motion-safe:group-hover/wa:-translate-y-0.5 motion-safe:group-hover/wa:translate-x-0.5"
                    />
                  </a>

                  {/* Consultation */}
                  <Link
                    to="/contact"
                    onClick={() => setExpanded(false)}
                    className="group/consultation flex min-w-0 items-center gap-3 rounded-xl border border-[#D4AF6A]/20 bg-[#D4AF6A]/[0.06] p-2.5 !text-[#F2E3C8] transition-all duration-300 hover:border-[#D4AF6A]/50 hover:bg-[#D4AF6A]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF6A]"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#D4AF6A]/20 bg-[#D4AF6A]/10 text-lg text-[#D4AF6A]">
                      <CalendarOutlined aria-hidden="true" />
                    </span>

                    <span className="min-w-0 flex-1 break-words text-sm font-medium">
                      {t.bookConsultation}
                    </span>

                    <FiArrowUpRight
                      aria-hidden="true"
                      className="shrink-0 text-[#D4AF6A] transition-transform duration-300 motion-safe:group-hover/consultation:-translate-y-0.5 motion-safe:group-hover/consultation:translate-x-0.5"
                    />
                  </Link>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* ================= BACK TO TOP ================= */}

          <motion.button
            type="button"
            onClick={scrollToTop}
            aria-label={t.scrollTop}
            title={t.scrollTop}
            whileHover={reduceMotion ? undefined : { y: -3 }}
            whileTap={reduceMotion ? undefined : { scale: 0.94 }}
            className="pointer-events-auto group/top flex h-10 w-10 items-center justify-center rounded-full border border-[#D4AF6A]/35 bg-gradient-to-br from-white to-[#F5EDDF] text-[#A8823C] shadow-[0_5px_20px_rgba(28,26,23,0.10)] backdrop-blur-xl transition-colors duration-300 hover:border-[#A8823C] hover:bg-[#FBF7EF] hover:text-[#1C1A17] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF6A] sm:h-11 sm:w-11"
          >
            <ArrowUpOutlined
              aria-hidden="true"
              className="text-sm transition-transform duration-300 motion-safe:group-hover/top:-translate-y-0.5 sm:text-base"
            />
          </motion.button>

          {/* ================= CONTACT MENU TOGGLE ================= */}

          <motion.button
            ref={toggleRef}
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            aria-label={expanded ? labels.close : labels.open}
            aria-expanded={expanded}
            aria-controls={expanded ? panelId : undefined}
            title={expanded ? labels.close : labels.open}
            whileHover={reduceMotion ? undefined : { y: -3 }}
            whileTap={reduceMotion ? undefined : { scale: 0.94 }}
            className={`pointer-events-auto flex h-10 w-10 items-center justify-center rounded-full border bg-gradient-to-br from-[#30271B] to-[#15130F] text-[#E6CA91] shadow-[0_6px_22px_rgba(28,26,23,0.20)] transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF6A] sm:h-11 sm:w-11 ${
              expanded
                ? "border-[#D4AF6A]"
                : "border-[#D4AF6A]/40 hover:border-[#D4AF6A]"
            }`}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={expanded ? "close" : "open"}
                initial={
                  reduceMotion
                    ? false
                    : {
                        opacity: 0,
                        rotate: -45,
                        scale: 0.8,
                      }
                }
                animate={{
                  opacity: 1,
                  rotate: 0,
                  scale: 1,
                }}
                exit={{
                  opacity: 0,
                  rotate: reduceMotion ? 0 : 45,
                }}
                transition={{
                  duration: reduceMotion ? 0 : 0.15,
                }}
                className="flex items-center justify-center"
              >
                {expanded ? (
                  <FiX size={19} aria-hidden="true" />
                ) : (
                  <FiMessageSquare size={18} aria-hidden="true" />
                )}
              </motion.span>
            </AnimatePresence>
          </motion.button>

          {/* ================= DIRECT WHATSAPP BUTTON ================= */}

          <div className="pointer-events-auto relative isolate">
            {/* Soft Green Glow */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -inset-1 -z-10 rounded-full bg-emerald-500/20 blur-lg"
            />

            {/* Animated Outer Ring */}
            {!reduceMotion && !expanded && (
              <motion.span
                aria-hidden="true"
                animate={{
                  scale: [1, 1.22, 1.22],
                  opacity: [0.4, 0, 0],
                }}
                transition={{
                  duration: 2.6,
                  repeat: Infinity,
                  ease: "easeOut",
                }}
                className="pointer-events-none absolute inset-0 -z-10 rounded-full border border-emerald-400/60 bg-emerald-500/10"
              />
            )}

            {/* Golden Outer Frame */}
            <motion.a
              href={SITE.social.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.whatsapp}
              title={t.whatsapp}
              onClick={() => setExpanded(false)}
              whileHover={reduceMotion ? undefined : { scale: 1.06, y: -2 }}
              whileTap={reduceMotion ? undefined : { scale: 0.94 }}
              className="group/whatsapp relative flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#216B49] via-[#025d4f] to-[#216B49] p-[1.5px] shadow-[0_10px_30px_rgba(18,53,36,0.30)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#025d4f] focus-visible:ring-offset-2 sm:h-16 sm:w-16"
            >
              {/* Inner Green Circle */}
              <span className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-[#216B49] via-[#1A4A33] to-[#123524]">
                {/* Inner Border */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-[3px] rounded-full border border-white/15"
                />

                {/* Hover Glow */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-full bg-emerald-400/15 opacity-0 transition-opacity duration-300 group-hover/whatsapp:opacity-100"
                />

                <WhatsAppOutlined
                  aria-hidden="true"
                  className="relative text-[27px] !text-[#F2E3C8] transition-transform duration-300 motion-safe:group-hover/whatsapp:scale-110 sm:text-[31px]"
                />
              </span>
            </motion.a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
