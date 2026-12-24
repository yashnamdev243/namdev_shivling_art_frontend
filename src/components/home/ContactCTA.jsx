// import { Button } from "antd";
// import { motion } from "framer-motion";
// import {
//   PhoneOutlined,
//   WhatsAppOutlined,
//   MailOutlined,
// } from "@ant-design/icons";

// import Container from "./Container";
// import SectionTitle from "./SectionTitle";
// import { SITE } from "../../config/constants";
// import { CONTACT_CTA_CONTENT } from "../../config/content";
// import { useContent } from "../../context/LanguageContext";

// export default function ContactCTA() {
//   const t = useContent(CONTACT_CTA_CONTENT);

//   const contactCards = [
//     {
//       key: "phone",
//       icon: <PhoneOutlined aria-hidden="true" />,
//       title: t.cards.phone.title,
//       hint: t.cards.phone.hint,
//       value: SITE.phone,
//       href: SITE.phoneRaw ? `tel:${SITE.phoneRaw}` : undefined,
//       color: "orange",
//     },
//     {
//       key: "whatsapp",
//       icon: <WhatsAppOutlined aria-hidden="true" />,
//       title: t.cards.whatsapp.title,
//       hint: t.cards.whatsapp.hint,
//       value: t.cards.whatsapp.value,
//       href: SITE.social?.whatsapp,
//       external: true,
//       color: "green",
//     },
//     {
//       key: "email",
//       icon: <MailOutlined aria-hidden="true" />,
//       title: t.cards.email.title,
//       hint: t.cards.email.hint,
//       value: SITE.email,
//       href: SITE.email ? `mailto:${SITE.email}` : undefined,
//       color: "blue",
//     },
//   ].filter((card) => card.href);

//   // Unified neutral/gold system — WhatsApp is the only card that keeps a
//   // semantic brand color, since it's instantly recognizable to visitors.
//   const colorClasses = {
//     orange: {
//       border: "border-[#D4AF6A]/20",
//       chip: "bg-[#A8823C]/[0.08] text-[#A8823C]",
//       text: "text-[#A8823C]",
//     },
//     green: {
//       border: "border-emerald-400/20",
//       chip: "bg-emerald-400/[0.08] text-emerald-300",
//       text: "text-emerald-300",
//     },
//     blue: {
//       border: "border-[#D4AF6A]/20",
//       chip: "bg-[#A8823C]/[0.08] text-[#A8823C]",
//       text: "text-[#A8823C]",
//     },
//   };

//   return (
//     <section className="relative overflow-hidden py-6">
//       <Container>
//         <SectionTitle subtitle={t.subtitle} title={t.title} />
//         <motion.div
//           initial={{ opacity: 0, y: 40 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.6, ease: "easeOut" }}
//           className="relative overflow-hidden rounded-[8px] bg-[#15130F] sm:rounded-[6px]"
//         >
//           {/* Ambient gold glow + vignette */}
//           <div
//             aria-hidden="true"
//             className="pointer-events-none absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-[#D4AF6A]/[0.08] blur-[130px]"
//           />
//           <div
//             aria-hidden="true"
//             className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent"
//           />
//           <div className="pointer-events-none absolute inset-0 rounded-[28px] border border-[#D4AF6A]/[0.10] sm:rounded-[36px]" />

//           <div className="relative px-4 py-8 sm:px-4 sm:py-6 lg:px-20">

//             <p className="mx-auto mt-4 max-w-3xl text-center text-base leading-7 text-[#C9C2B4] sm:mt-6 sm:text-lg sm:leading-8">
//               {t.description}
//             </p>

//             {/* Buttons */}
//             <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:mt-10 sm:flex-row sm:flex-wrap sm:gap-5">
//               {SITE.social?.whatsapp && (
//                 <a
//                   href={SITE.social.whatsapp}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="flex w-full justify-center sm:w-auto"
//                 >
//                   <Button
//                     size="large"
//                     icon={<WhatsAppOutlined />}
//                     className="!flex !h-10 sm:!h-14 !w-[75%] sm:!w-auto !items-center !justify-center !gap-2 sm:!rounded-2xl !border-none !bg-gradient-to-br !from-[#123524] !to-[#1A4A33] !px-8 !font-medium !text-[#F2E3C8] !shadow-none transition-all duration-200 hover:!-translate-y-0.5"
//                   >
//                     {t.whatsapp}
//                   </Button>
//                 </a>
//               )}

//               {SITE.phoneRaw && (
//                 <a href={`tel:${SITE.phoneRaw}`} className="flex w-full justify-center sm:w-auto">
//                   <Button
//                     size="large"
//                     icon={<PhoneOutlined />}
//                     className="!flex !h-10 sm:!h-14 !w-[75%] sm:!w-auto !items-center !justify-center !gap-2 sm:!rounded-2xl !border !border-[#D4AF6A]/25 !bg-white/[0.03] !px-8 !font-medium !text-[#F2E3C8] !shadow-none backdrop-blur-md transition-all duration-200 hover:!-translate-y-0.5 hover:!border-[#D4AF6A]/50"
//                   >
//                     {t.call}
//                   </Button>
//                 </a>
//               )}

//               {SITE.email && (
//                 <a href={`mailto:${SITE.email}`} className="flex w-full justify-center sm:w-auto">
//                   <Button
//                     size="large"
//                     icon={<MailOutlined />}
//                     className="!flex !h-10 sm:!h-14 !w-[75%] sm:!w-auto !items-center !justify-center !gap-2 sm:!rounded-2xl !border !border-[#D4AF6A]/25 !bg-white/[0.03] !px-8 !font-medium !text-[#F2E3C8] !shadow-none backdrop-blur-md transition-all duration-200 hover:!-translate-y-0.5 hover:!border-[#D4AF6A]/50"
//                   >
//                     {t.email}
//                   </Button>
//                 </a>
//               )}
//             </div>

//             {/* Contact Cards */}
//             {contactCards.length > 0 && (
//               <div className="mt-12 grid gap-5 sm:mt-15 sm:gap-6 md:grid-cols-3">
//                 {contactCards.map((card) => {
//                   const c = colorClasses[card.color];
//                   return (
//                     <motion.a
//                       key={card.key}
//                       href={card.href}
//                       target={card.external ? "_blank" : undefined}
//                       rel={card.external ? "noopener noreferrer" : undefined}
//                       whileHover={{ y: -6 }}
//                       className={`block rounded-2xl border ${c.border} bg-white/[0.03] p-6 text-center backdrop-blur-md transition-all duration-200 hover:bg-white/[0.05] sm:p-7`}
//                     >
//                       <div
//                         className={`mx-auto flex h-12 w-12 items-center justify-center rounded-xl text-xl sm:h-14 sm:w-14 sm:text-2xl ${c.chip}`}
//                       >
//                         {card.icon}
//                       </div>
//                       <h3 className="mt-4 text-base font-semibold text-[#F8F4EA] sm:mt-5 sm:text-lg">
//                         {card.title}
//                       </h3>
//                       <p className="mt-1.5 text-xs text-[#8A8377] sm:text-sm">
//                         {card.hint}
//                       </p>
//                       <p
//                         className={`mt-3 text-sm font-medium sm:text-base ${c.text}`}
//                       >
//                         {card.value}
//                       </p>
//                     </motion.a>
//                   );
//                 })}
//               </div>
//             )}
//           </div>
//         </motion.div>
//       </Container>
//     </section>
//   );
// }


import { motion } from "framer-motion";
import {
  PhoneOutlined,
  WhatsAppOutlined,
  MailOutlined,
  SafetyCertificateOutlined,
} from "@ant-design/icons";
import { FaOm, FaTruck } from "react-icons/fa";

import Container from "./Container";
import SectionTitle from "./SectionTitle";
import { SITE } from "../../config/constants";
import { CONTACT_CTA_CONTENT } from "../../config/content";
import { useContent } from "../../context/LanguageContext";
import { FiArrowUpRight } from "react-icons/fi";

export default function ContactCTA() {
  const t = useContent(CONTACT_CTA_CONTENT);

  const contactCards = [
    {
      key: "phone",
      icon: <PhoneOutlined aria-hidden="true" />,
      title: t.cards.phone.title,
      hint: t.cards.phone.hint,
      value: SITE.phone,
      action: t.call,
      href: SITE.phoneRaw
        ? `tel:${SITE.phoneRaw}`
        : undefined,
      color: "gold",
    },
    {
      key: "whatsapp",
      icon: <WhatsAppOutlined aria-hidden="true" />,
      title: t.cards.whatsapp.title,
      hint: t.cards.whatsapp.hint,
      value: t.cards.whatsapp.value,
      action: t.whatsapp,
      href: SITE.social?.whatsapp,
      external: true,
      color: "green",
    },
    {
      key: "email",
      icon: <MailOutlined aria-hidden="true" />,
      title: t.cards.email.title,
      hint: t.cards.email.hint,
      value: SITE.email,
      action: t.email,
      href: SITE.email
        ? `mailto:${SITE.email}`
        : undefined,
      color: "gold",
    },
  ].filter((card) => card.href);

  const colorClasses = {
    gold: {
      card: "border-[#C29C54]/15 bg-[#C29C54]/[0.045] hover:border-[#C29C54]/50 hover:bg-[#C29C54]/[0.08]",
      icon: "border-[#C29C54]/20 bg-[#C29C54]/10 text-[#C29C54]",
      text: "text-[#D4AF6A]",
      arrow: "border-[#C29C54]/20 text-[#C29C54] group-hover:bg-[#C29C54] group-hover:text-[#15130F]",
      divider: "border-[#C29C54]/15",
    },
    green: {
      card: "border-emerald-400/20 bg-emerald-400/[0.06] hover:border-emerald-400/40 hover:bg-emerald-400/10",
      icon: "border-emerald-400/20 bg-emerald-400/10 text-emerald-300",
      text: "text-emerald-300",
      arrow: "border-emerald-400/20 text-emerald-300 group-hover:bg-emerald-400 group-hover:text-[#123524]",
      divider: "border-emerald-400/15",
    },
  };

  if (!contactCards.length) return null;

  return (
    <section className="relative overflow-hidden py-8 sm:py-12">

      {/* Ambient Section Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-[#C29C54]/10 blur-[120px]"
      />

      <Container>
        <SectionTitle
          subtitle={t.subtitle}
          title={t.title}
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{
            duration: 0.55,
            ease: "easeOut",
          }}
          className="relative mx-auto mt-8 overflow-hidden rounded-2xl border border-[#C29C54]/20 bg-[#15130F] shadow-[0_15px_45px_rgba(28,26,23,0.12)] sm:mt-10 sm:rounded-[24px]"
        >
          {/* Background Gradient */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(194,156,84,0.13),transparent_65%)]"
          />

          {/* Decorative Circles */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full border border-[#C29C54]/10"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-16 -top-16 h-56 w-56 rounded-full border border-[#C29C54]/10"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-28 -right-20 h-80 w-80 rounded-full border border-[#C29C54]/10"
          />

          {/* Decorative Om */}
          <FaOm
            aria-hidden="true"
            className="pointer-events-none absolute -right-5 top-5 rotate-[-12deg] text-[150px] text-[#C29C54]/[0.035] sm:right-8 sm:text-[220px]"
          />

          <div className="relative px-4 py-6 sm:px-8 sm:py-8 lg:px-12 lg:py-10">

            {/* Header */}
            <div className="mx-auto max-w-3xl text-center">

              {/* Om Icon */}
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#C29C54]/25 bg-[#C29C54]/10 text-[#C29C54] sm:h-14 sm:w-14">
                <FaOm className="text-xl sm:text-2xl" />
              </div>

              {/* Description */}
              <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#C9C2B4] sm:mt-5 sm:text-base sm:leading-8">
                {t.description}
              </p>

              {/* Decorative Separator */}
              <div className="mx-auto mt-5 flex w-28 items-center gap-2">
                <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#C29C54]/50" />

                <span className="rotate-45 text-[8px] text-[#C29C54]">
                  ◆
                </span>

                <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#C29C54]/50" />
              </div>
            </div>

            {/* Contact Cards */}
            <div
              className={`mx-auto mt-7 grid gap-3 sm:mt-9 sm:gap-5 ${
                contactCards.length === 1
                  ? "max-w-md grid-cols-1"
                  : contactCards.length === 2
                    ? "max-w-3xl grid-cols-1 sm:grid-cols-2"
                    : "grid-cols-1 md:grid-cols-3"
              }`}
            >
              {contactCards.map((card, index) => {
                const c = colorClasses[card.color];

                return (
                  <motion.a
                    key={card.key}
                    href={card.href}
                    target={
                      card.external ? "_blank" : undefined
                    }
                    rel={
                      card.external
                        ? "noopener noreferrer"
                        : undefined
                    }
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.35,
                      delay: index * 0.1,
                    }}
                    whileHover={{ y: -4 }}
                    whileTap={{ scale: 0.98 }}
                    className={`group relative flex min-w-0 flex-col overflow-hidden rounded-xl border p-4 outline-none transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-[#C29C54] sm:rounded-2xl sm:p-6 ${c.card}`}
                  >
                    {/* Icon & Contact Details */}
                    <div className="flex items-start gap-3 md:flex-col md:gap-4">

                      <div
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border text-xl transition-transform duration-300 group-hover:scale-105 sm:h-13 sm:w-13 sm:text-2xl ${c.icon}`}
                      >
                        {card.icon}
                      </div>

                      <div className="min-w-0 flex-1">
                        <h3 className="text-base font-semibold text-[#F8F4EA] sm:text-lg">
                          {card.title}
                        </h3>

                        <p className="mt-1 text-xs leading-relaxed text-[#A9A194] sm:text-sm">
                          {card.hint}
                        </p>

                        {card.value && (
                          <p
                            className={`mt-2 break-all text-sm font-medium sm:mt-3 sm:text-[15px] ${c.text}`}
                          >
                            {card.value}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Action Footer */}
                    <div className="mt-auto pt-4 sm:pt-5">
                      <div
                        className={`flex items-center justify-between gap-3 border-t pt-3.5 ${c.divider}`}
                      >
                        <span
                          className={`text-xs font-semibold sm:text-sm ${c.text}`}
                        >
                          {card.action}
                        </span>

                        <span
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 sm:h-9 sm:w-9 ${c.arrow}`}
                        >
                          <FiArrowUpRight className="text-xs transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        </span>
                      </div>
                    </div>
                  </motion.a>
                );
              })}
            </div>

            {/* Trust Footer */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-3 border-t border-[#C29C54]/10 pt-5 sm:mt-8">

              <div className="flex items-center gap-2">
                <SafetyCertificateOutlined className="text-sm text-[#C29C54]" />

                <span className="text-[11px] font-medium text-[#B5AC9D] sm:text-xs">
                  Authentic Craftsmanship
                </span>
              </div>

              <span className="hidden h-1 w-1 rounded-full bg-[#C29C54]/50 sm:block" />

              <div className="flex items-center gap-2">
                <FaTruck className="text-sm text-[#C29C54]" />

                <span className="text-[11px] font-medium text-[#B5AC9D] sm:text-xs">
                  Pan India Delivery
                </span>
              </div>

              <span className="hidden h-1 w-1 rounded-full bg-[#C29C54]/50 sm:block" />

              <div className="flex items-center gap-2">
                <FaOm className="text-sm text-[#C29C54]" />

                <span className="text-[11px] font-medium text-[#B5AC9D] sm:text-xs">
                  Custom Orders Accepted
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
