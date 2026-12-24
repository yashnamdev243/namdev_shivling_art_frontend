// import { motion } from "framer-motion";
// import {
//   SafetyCertificateOutlined,
//   CustomerServiceOutlined,
//   TrophyOutlined,
//   ThunderboltOutlined,
// } from "@ant-design/icons";

// import Container from "./Container";
// import SectionTitle from "./SectionTitle";
// import { WHY_CHOOSE_US_CONTENT } from "../../config/content";
// import { useContent } from "../../context/LanguageContext";

// // Icons stay fixed — only the text underneath is bilingual. Order here
// // must match the order of `features` in WHY_CHOOSE_US_CONTENT.
// const ICONS = [SafetyCertificateOutlined, CustomerServiceOutlined, TrophyOutlined, ThunderboltOutlined];

// const gridVariants = {
//   hidden: {},
//   show: { transition: { staggerChildren: 0.1 } },
// };

// const cardVariants = {
//   hidden: { opacity: 0, y: 24 },
//   show: { opacity: 1, y: 0, transition: { duration: 0.45 } },
// };

// export default function WhyChooseUs() {
//   const t = useContent(WHY_CHOOSE_US_CONTENT);

//   return (
//     <section className="relative overflow-hidden py-6">
//       <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-[#D4AF6A]/[0.06] blur-[130px]" />

//       <Container>
//         <SectionTitle subtitle={t.subtitle} title={t.title} />

//         <motion.div
//           initial="hidden"
//           whileInView="show"
//           viewport={{ once: true, amount: 0.2 }}
//           variants={gridVariants}
//           className="mt-10 grid gap-5 sm:mt-16 sm:gap-6 md:grid-cols-2 lg:grid-cols-4"
//         >
//           {t.features.map((item, i) => {
//             const Icon = ICONS[i];

//             return (
//               <motion.div
//                 key={item.title}
//                 variants={cardVariants}
//                 whileHover={{ y: -6 }}
//                 transition={{ duration: 0.25 }}
//                 className="group relative rounded-[22px] border border-[#1C1A17]/[0.08] bg-[#FBF7EF] p-6 shadow-[0_4px_20px_rgba(28,26,23,0.04)] transition-all duration-300 hover:border-[#D4AF6A]/40 hover:shadow-[0_14px_36px_rgba(28,26,23,0.08)] sm:p-7"
//               >
//                 {/* Icon */}
//                 <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#D4AF6A]/25 bg-[#A8823C]/[0.08] text-xl text-[#A8823C] transition-transform duration-300 group-hover:scale-110">
//                   <Icon aria-hidden="true" />
//                 </div>

//                 {/* Title */}
//                 <h3 className="mt-5 text-lg font-semibold text-[#1C1A17] sm:text-xl">
//                   {item.title}
//                 </h3>

//                 {/* Divider */}
//                 <div className="mt-2.5 h-px w-8 bg-[#D4AF6A]/40 transition-all duration-300 group-hover:w-14" />

//                 {/* Description */}
//                 <p className="mt-4 text-sm leading-6 text-[#6B6459] sm:text-[15px] sm:leading-7">
//                   {item.description}
//                 </p>

//                 {/* Badge */}
//                 <span className="mt-5 inline-block rounded-full bg-[#1C1A17]/[0.04] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#A8823C]">
//                   {t.badge}
//                 </span>
//               </motion.div>
//             );
//           })}
//         </motion.div>
//       </Container>
//     </section>
//   );
// }


import { motion } from "framer-motion";
import {
  SafetyCertificateOutlined,
  CustomerServiceOutlined,
  TrophyOutlined,
  ThunderboltOutlined,
} from "@ant-design/icons";

import Container from "./Container";
import SectionTitle from "./SectionTitle";
import { WHY_CHOOSE_US_CONTENT } from "../../config/content";
import { useContent } from "../../context/LanguageContext";

const ICONS = [
  SafetyCertificateOutlined,
  CustomerServiceOutlined,
  TrophyOutlined,
  ThunderboltOutlined,
];

const gridVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 25,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: "easeOut",
    },
  },
};

export default function WhyChooseUs() {
  const t = useContent(WHY_CHOOSE_US_CONTENT);

  return (
    <section className="relative isolate overflow-hidden py-8 sm:py-12 lg:py-16">
      {/* Ambient Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-0 h-[350px] w-[350px] rounded-full bg-[#D4AF6A]/[0.08] blur-[120px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 bottom-0 h-[350px] w-[350px] rounded-full bg-[#A8823C]/[0.06] blur-[120px]"
      />

      <Container>
        <SectionTitle
          subtitle={t.subtitle}
          title={t.title}
        />

        {/* Feature Container */}
        <div className="relative mt-8 overflow-hidden rounded-2xl border border-[#D4AF6A]/20 bg-[#15130F] p-3 shadow-[0_20px_60px_rgba(28,26,23,0.12)] sm:mt-12 sm:rounded-3xl sm:p-5 lg:p-7">

          {/* Background Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-0 h-80 w-80 -translate-x-1/2 rounded-full bg-[#D4AF6A]/[0.09] blur-[120px]"
          />

          {/* Decorative Pattern */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.035]"
            style={{
              backgroundImage:
                "linear-gradient(#D4AF6A 1px, transparent 1px), linear-gradient(90deg, #D4AF6A 1px, transparent 1px)",
              backgroundSize: "40px 40px",
            }}
          />

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.15 }}
            variants={gridVariants}
            className="relative grid grid-cols-1 gap-3 min-[480px]:grid-cols-2 sm:gap-4 lg:grid-cols-4 lg:gap-5"
          >
            {t.features.map((item, i) => {
              const Icon = ICONS[i] || SafetyCertificateOutlined;

              return (
                <motion.article
                  key={item.title}
                  variants={cardVariants}
                  whileHover={{ y: -5 }}
                  className="group relative isolate flex h-full min-w-0 flex-col overflow-hidden rounded-xl border border-[#D4AF6A]/15 bg-gradient-to-br from-[#242018] to-[#1A1814] p-5 transition-all duration-500 hover:border-[#D4AF6A]/50 hover:shadow-[0_10px_35px_rgba(0,0,0,0.25)] sm:rounded-2xl sm:p-6 xl:p-7"
                >
                  {/* Hover Glow */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-[#D4AF6A]/[0.05] blur-2xl transition-all duration-700 group-hover:scale-150 group-hover:bg-[#D4AF6A]/[0.12]"
                  />

                  {/* Top Animated Line */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-transparent via-[#D4AF6A] to-transparent transition-transform duration-500 group-hover:scale-x-100"
                  />

                  {/* Icon & Feature Number */}
                  <div className="relative flex items-start justify-between gap-3">
                    <div className="relative">

                      {/* Outer Icon Frame */}
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#D4AF6A]/25 bg-[#D4AF6A]/[0.06] transition-all duration-500 group-hover:rotate-6 group-hover:border-[#D4AF6A]/60 group-hover:bg-[#D4AF6A]/10 sm:h-16 sm:w-16">

                        {/* Inner Icon */}
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#D4AF6A] to-[#98712F] text-[22px] text-[#1C1A17] shadow-[0_5px_15px_rgba(168,130,60,0.18)] transition-transform duration-500 group-hover:-rotate-6 sm:h-12 sm:w-12 sm:text-2xl">
                          <Icon aria-hidden="true" />
                        </div>

                      </div>
                    </div>

                    {/* Number */}
                    <span
                      aria-hidden="true"
                      className="select-none text-3xl font-bold tracking-tighter text-[#D4AF6A]/15 transition-colors duration-500 group-hover:text-[#D4AF6A]/40 sm:text-4xl"
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>

                  {/* Feature Title */}
                  <h3 className="relative mt-6 break-words text-lg font-semibold leading-snug tracking-tight text-[#F8F4EA] transition-colors duration-300 group-hover:text-[#E8CB92] sm:text-xl">
                    {item.title}
                  </h3>

                  {/* Decorative Divider */}
                  <div
                    aria-hidden="true"
                    className="mt-3 flex items-center gap-1.5"
                  >
                    <span className="h-px w-7 bg-[#D4AF6A]/60 transition-all duration-500 group-hover:w-12" />

                    <span className="h-1 w-1 rotate-45 bg-[#D4AF6A]" />

                    <span className="h-px w-3 bg-[#D4AF6A]/25" />
                  </div>

                  {/* Description */}
                  <p className="relative mt-4 flex-1 break-words text-sm leading-[1.85] text-[#B8B0A1] sm:text-[15px]">
                    {item.description}
                  </p>

                  {/* Footer Badge */}
                  <div className="relative mt-6 border-t border-[#D4AF6A]/10 pt-4">
                    <div className="flex items-center gap-2.5">

                      {/* Check Icon */}
                      <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#D4AF6A]/25 bg-[#D4AF6A]/10 text-[#D4AF6A]">
                        <svg
                          width="11"
                          height="11"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="m5 12 4 4L19 6" />
                        </svg>
                      </div>

                      <span className="break-words text-[10px] font-semibold uppercase leading-relaxed tracking-[0.14em] text-[#D4AF6A] sm:text-[11px]">
                        {t.badge}
                      </span>
                    </div>
                  </div>

                  {/* Decorative Bottom Corner */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 70 70"
                    fill="none"
                    className="pointer-events-none absolute -bottom-3 -right-3 h-20 w-20 text-[#D4AF6A] opacity-[0.07] transition-opacity duration-500 group-hover:opacity-[0.16]"
                  >
                    <circle
                      cx="70"
                      cy="70"
                      r="24"
                      stroke="currentColor"
                    />
                    <circle
                      cx="70"
                      cy="70"
                      r="36"
                      stroke="currentColor"
                    />
                    <circle
                      cx="70"
                      cy="70"
                      r="48"
                      stroke="currentColor"
                    />
                    <circle
                      cx="70"
                      cy="70"
                      r="60"
                      stroke="currentColor"
                    />
                  </svg>
                </motion.article>
              );
            })}
          </motion.div>
        </div>
      </Container>
    </section>
  );
}